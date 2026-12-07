// lib/groq-retry.ts
//
// Groq chat retries + calm fallback reply.
//
// BUG (2026-12-06, SANNI: "Usko theek karo server nahi aa raha hai"):
// Gita chat sometimes showed "Server is currently busy" even though the
// rest of the site was fine. Cause: app/api/chat/route.ts only fell back
// to another model on a 404 (model not found). A 429 (rate limit), 503
// (overloaded) or a transient network error was thrown straight away and
// the user got the busy message on the very first failure.
//
// FIX: retry retryable errors with exponential backoff, then try the
// secondary model, and only as a last resort answer with a short, calm,
// hopeful reply in the user's language (never the busy message, never a
// fear message, never a negative disclaimer). Pricing / wallet / Premium /
// astrologer experience are untouched by this file.

export const GROQ_MAX_ATTEMPTS_PER_MODEL = 3;

// Delays between attempts (ms): ~0.8s, then ~1.8s. Short on purpose —
// chat must stay snappy; Groq 429/503s usually clear within a second.
export const GROQ_RETRY_DELAYS_MS = [800, 1800];

// Honour a server Retry-After header when it is small; never wait more
// than this for one retry.
export const GROQ_MAX_RETRY_AFTER_MS = 5000;

const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);
const RETRYABLE_CODES = new Set([
  "ECONNRESET",
  "ECONNABORTED",
  "ETIMEDOUT",
  "EAI_AGAIN",
]);

const RETRYABLE_MESSAGE_FRAGMENTS = [
  "rate limit",
  "rate_limit",
  "too many requests",
  "overloaded",
  "temporarily unavailable",
  "service unavailable",
  "bad gateway",
  "gateway timeout",
  "timed out",
  "timeout",
  "socket hang up",
  "network error",
  "fetch failed",
];

function statusOf(err: unknown): number | undefined {
  if (!err || typeof err !== "object") return undefined;
  const status = (err as { status?: unknown }).status;
  return typeof status === "number" ? status : undefined;
}

function codeOf(err: unknown): string | undefined {
  if (!err || typeof err !== "object") return undefined;
  const code = (err as { code?: unknown }).code;
  return typeof code === "string" ? code : undefined;
}

function messageOf(err: unknown): string {
  if (!err) return "";
  if (typeof err === "string") return err;
  if (typeof err === "object") {
    const msg = (err as { message?: unknown }).message;
    if (typeof msg === "string") return msg;
  }
  return "";
}

/** True when the error is a Groq-side transient failure worth retrying:
 * 429 rate limit, 5xx, or a transient network error. 400 / 401 / 403 /
 * 404 are NOT retryable — retrying them can never succeed. */
export function isRetryableGroqError(err: unknown): boolean {
  const status = statusOf(err);
  if (typeof status === "number") {
    if (status >= 500 && status < 600) return true;
    if (RETRYABLE_STATUS.has(status)) return true;
    return false;
  }
  const code = codeOf(err);
  if (code && RETRYABLE_CODES.has(code)) return true;
  const msg = messageOf(err).toLowerCase();
  if (!msg) return false;
  return RETRYABLE_MESSAGE_FRAGMENTS.some((frag) => msg.includes(frag));
}

/** True when Groq says the model does not exist / was retired (404).
 * Kept here so route.ts and this file agree on what "model not found"
 * means. A 404 is never retried — we move to the next model instead. */
export function isModelNotFoundError(err: unknown): boolean {
  if (!err) return false;
  if (statusOf(err) === 404) return true;
  const msg = messageOf(err).toLowerCase();
  return (
    msg.includes("404") ||
    msg.includes("not found") ||
    msg.includes("does not exist") ||
    msg.includes("decommissioned") ||
    msg.includes("model_not_found") ||
    msg.includes("no such model")
  );
}

/** Seconds from a Retry-After header, if the error carries one
 * (OpenAI SDK errors expose `headers`, raw fetch errors `response.headers`). */
export function retryAfterSecondsOf(err: unknown): number | undefined {
  if (!err || typeof err !== "object") return undefined;
  const headers =
    (err as { headers?: unknown }).headers ??
    (err as { response?: { headers?: unknown } }).response?.headers;
  if (!headers || typeof headers !== "object") return undefined;
  const raw =
    (headers as Record<string, unknown>)["retry-after"] ??
    (headers as Record<string, unknown>)["Retry-After"];
  if (typeof raw === "number" && Number.isFinite(raw) && raw >= 0) return raw;
  if (typeof raw === "string") {
    const n = Number(raw.trim());
    if (Number.isFinite(n) && n >= 0) return n;
  }
  return undefined;
}

/** Delay (ms) before attempt `attempt` (0-based: delay before 2nd try is
 * attempt 0). Pure + deterministic so tests can assert on it. */
export function backoffDelayMs(attempt: number, retryAfterSeconds?: number): number {
  if (typeof retryAfterSeconds === "number" && retryAfterSeconds >= 0) {
    return Math.min(
      Math.round(retryAfterSeconds * 1000),
      GROQ_MAX_RETRY_AFTER_MS
    );
  }
  const idx = Math.min(Math.max(attempt, 0), GROQ_RETRY_DELAYS_MS.length - 1);
  return GROQ_RETRY_DELAYS_MS[idx];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Thrown when every model has exhausted its retries on transient
 * (429 / 5xx / network) errors. route.ts catches this and answers with
 * the calm fallback reply instead of the "Server is currently busy" error. */
export class GroqTransientUnavailableError extends Error {
  code = "GROQ_TRANSIENT_UNAVAILABLE";
  constructor(message = "Groq is temporarily unavailable after retries") {
    super(message);
    this.name = "GroqTransientUnavailableError";
  }
}

/** Comma-separated env list, e.g. GROQ_TEXT_FALLBACK_MODELS.
 * Empty env / empty entries fall back to `defaults`. */
export function parseFallbackModels(
  envValue: string | undefined,
  defaults: string[]
): string[] {
  if (!envValue) return [...defaults];
  const parsed = envValue
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : [...defaults];
}

export type GroqRetryOptions = {
  maxAttemptsPerModel?: number;
  /** Delay before the next attempt. Defaults to backoffDelayMs (+ jitter). */
  delayFor?: (attempt: number, err: unknown) => number;
  /** Defaults to a real setTimeout sleep; tests inject an instant one. */
  sleepFn?: (ms: number) => Promise<void>;
};

/**
 * Try each model in order. Per model, retry retryable errors up to
 * `maxAttemptsPerModel` times with backoff; a 404 moves straight to the
 * next model; a non-retryable error (400/401/403) throws immediately.
 * Returns the first success. Throws GroqTransientUnavailableError when
 * every model failed only on retryable errors, otherwise the original
 * (first) error.
 */
export async function callWithGroqRetries<T>(
  models: string[],
  attemptFn: (model: string) => Promise<T>,
  opts: GroqRetryOptions = {}
): Promise<T> {
  const maxAttempts = opts.maxAttemptsPerModel ?? GROQ_MAX_ATTEMPTS_PER_MODEL;
  const delayFor =
    opts.delayFor ??
    ((attempt: number, err: unknown) =>
      backoffDelayMs(attempt, retryAfterSecondsOf(err)) +
      Math.floor(Math.random() * 250));
  const sleepFn = opts.sleepFn ?? sleep;

  let firstError: unknown = null;
  let lastRetryableError: unknown = null;

  for (const model of models) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        return await attemptFn(model);
      } catch (err) {
        if (firstError === null) firstError = err;
        if (isModelNotFoundError(err)) break; // next model, no retry
        if (!isRetryableGroqError(err)) throw err; // 400/401/403: never retry
        lastRetryableError = err;
        if (attempt < maxAttempts - 1) {
          await sleepFn(delayFor(attempt, err));
        }
      }
    }
  }

  if (lastRetryableError !== null) {
    throw new GroqTransientUnavailableError(
      `Groq unavailable after ${models.length} model(s) x ${maxAttempts} attempt(s)`
    );
  }
  throw firstError;
}

/* -------------------------------------------------------------------------- */
/*              Calm fallback reply (last resort, never "busy")               */
/*                                                                            */
/* Used only when Groq stays down after all retries + fallback models.       */
/* Warm, hopeful, human-like — no fear, no negative disclaimer, no exact     */
/* date promise, no "server busy". The user is invited to send the           */
/* question again in a little while; the reply costs them nothing (the       */
/* route refunds the free/wallet deduction on this path).                     */
/* -------------------------------------------------------------------------- */

const GROQ_FALLBACK_REPLIES: Record<string, string> = {
  en: "Your message has reached me, and I am listening with care. Take one slow, deep breath — a calm mind always finds the clearest path. Please send your question once more in a little while, and I will look at it with you, step by step, with patience and hope.",
  hi: "आपकी बात मुझ तक पहुँच गई है, मैं उसे ध्यान से सुन रही हूँ। एक गहरी साँस लीजिए — शांत मन को हमेशा सबसे साफ़ रास्ता दिखता है। कृपया अपना सवाल थोड़ी देर में एक बार फिर भेजिए, मैं आपके साथ ध्यान से उसे समझकर आगे का रास्ता बताती हूँ।",
  hinglish:
    "Aapki baat mujh tak pahunch gayi hai, main dhyaan se sun rahi hoon. Ek gehri saans lijiye — shaant mann ko hamesha sabse clear rasta dikhta hai. Apna sawaal thodi der me ek baar phir bhej dijiye, main aapke saath step by step aage ka rasta batati hoon.",
  te: "మీ సందేశం నాకు చేరింది, నేను దానిని శ్రద్ధగా వింటున్నాను. ఒక్కసారి నెమ్మదిగా, లోతుగా శ్వాస తీసుకోండి — ప్రశాంతమైన మనసుకు ఎప్పుడూ స్పష్టమైన మార్గం కనిపిస్తుంది. దయచేసి కొద్దిసేపట్లో మీ ప్రశ్నను మరోసారి పంపండి, నేను మీతో కలిసి ఓపికగా, ఆశతో ముందుకు వెళ్ళే దారిని చెబుతాను.",
  ta: "உங்கள் செய்தி என்னை வந்தடைந்தது, நான் அதை கவனமாகக் கேட்கிறேன். ஒருமுறை மெதுவாக, ஆழமாக மூச்சு விடுங்கள் — அமைதியான மனதுக்கு எப்போதும் தெளிவான வழி தெரியும். தயவுசெய்து சிறிது நேரம் கழித்து உங்கள் கேள்வியை மீண்டும் அனுப்புங்கள், நான் உங்களுடன் சேர்ந்து பொறுமையுடனும் நம்பிக்கையுடனும் முன்னோக்கிய வழியைச் சொல்வேன்.",
  kn: "ನಿಮ್ಮ ಸಂದೇಶ ನನಗೆ ತಲುಪಿದೆ, ನಾನು ಅದನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಕೇಳುತ್ತಿದ್ದೇನೆ. ಒಮ್ಮೆ ನಿಧಾನವಾಗಿ, ಆಳವಾಗಿ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ — ಶಾಂತ ಮನಸ್ಸಿಗೆ ಯಾವಾಗಲೂ ಸ್ಪಷ್ಟವಾದ ದಾರಿ ಕಾಣುತ್ತದೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮತ್ತೊಮ್ಮೆ ಕಳುಹಿಸಿ, ನಾನು ನಿಮ್ಮೊಂದಿಗೆ ತಾಳ್ಮೆಯಿಂದ, ಭರವಸೆಯಿಂದ ಮುಂದಿನ ದಾರಿಯನ್ನು ಹೇಳುತ್ತೇನೆ.",
  bn: "আপনার বার্তা আমার কাছে পৌঁছেছে, আমি মনোযোগ দিয়ে শুনছি। একবার ধীরে, গভীরভাবে শ্বাস নিন — শান্ত মন সবসময় সবচেয়ে পরিষ্কার পথ দেখতে পায়। অনুগ্রহ করে একটু পরে আপনার প্রশ্নটি আবার পাঠান, আমি আপনার সঙ্গে ধৈর্য ও আশা নিয়ে ধাপে ধাপে সামনের পথ বলব।",
  mr: "तुमचा संदेश माझ्यापर्यंत पोहोचला आहे, मी तो लक्षपूर्वक ऐकत आहे. एकदा हळू, खोल श्वास घ्या — शांत मनाला नेहमीच सर्वात स्पष्ट मार्ग दिसतो. कृपया थोड्या वेळाने तुमचा प्रश्न पुन्हा पाठवा, मी तुमच्यासोबत संयमाने आणि आशेने पुढचा मार्ग सांगते.",
  gu: "તમારો સંદેશ મારા સુધી પહોંચ્યો છે, હું તેને ધ્યાનથી સાંભળી રહી છું. એક વાર ધીમે, ઊંડો શ્વાસ લો — શાંત મનને હંમેશા સૌથી સ્પષ્ટ રસ્તો દેખાય છે. કૃપા કરીને થોડી વાર પછી તમારો પ્રશ્ન ફરી મોકલો, હું તમારી સાથે ધીરજ અને આશા સાથે આગળનો રસ્તો બતાવીશ.",
  ml: "നിങ്ങളുടെ സന്ദേശം എനിക്ക് ലഭിച്ചു, ഞാൻ അത് ശ്രദ്ധയോടെ കേൾക്കുകയാണ്. ഒരിക്കൽ സാവധാനം, ആഴത്തിൽ ശ്വാസം എടുക്കൂ — ശാന്തമായ മനസ്സിന് എപ്പോഴും ഏറ്റവും വ്യക്തമായ വഴി കാണാം. ദയവായി കുറച്ച് കഴിഞ്ഞ് നിങ്ങളുടെ ചോദ്യം വീണ്ടും അയയ്ക്കൂ, ഞാൻ നിങ്ങളോടൊപ്പം ക്ഷമയോടും പ്രതീക്ഷയോടും കൂടി മുന്നോട്ടുള്ള വഴി പറഞ്ഞുതരാം.",
};

export function getGroqFallbackReply(lang: string): string {
  return GROQ_FALLBACK_REPLIES[lang] || GROQ_FALLBACK_REPLIES["en"];
}
