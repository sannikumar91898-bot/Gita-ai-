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
// FIX-2 (2026-12-07): PR #146 fixed only 429 / 5xx transient errors.
// Everything outside that path still showed the busy message:
//  - 401 (key missing / wrong / expired) and 413 (request too big) threw
//    at once -> busy. Now they also end in the calm fallback reply
//    (with refund), while the real status stays in the server log.
//  - A long Retry-After (TPD daily-cap 429, e.g. "try again in 6m50s")
//    was capped at 5s and retried 6 useless times. Now Retry-After > 10s
//    fails fast to the calm fallback.
//  - A 45s deadline stops the retry loop before Vercel kills the
//    function, so the calm fallback still reaches the user.
// Pricing / wallet / Premium / astrologer experience are untouched.

export const GROQ_MAX_ATTEMPTS_PER_MODEL = 3;

// Delays between attempts (ms): ~0.8s, then ~1.8s. Short on purpose —
// chat must stay snappy; Groq 429/503s usually clear within a second.
export const GROQ_RETRY_DELAYS_MS = [800, 1800];

// Honour a server Retry-After header when it is small; never wait more
// than this for one retry.
export const GROQ_MAX_RETRY_AFTER_MS = 5000;

// Retry-After longer than this means a daily-cap 429 (TPD) — retrying
// for minutes is useless, fail fast to the calm fallback instead.
export const GROQ_LONG_RETRY_AFTER_SECONDS = 10;

// Wall-clock deadline for the whole retry loop (ms). Stops retries
// before Vercel kills the function, so the calm fallback still returns.
export const GROQ_DEADLINE_MS = 45_000;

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

/** True when Groq cannot serve the request at all for this key / request:
 * 401 (key missing / wrong / expired), 403, 413 (request too big), or a
 * 400 that says the model was decommissioned / not found. These are never
 * retried — but unlike a plain 400 they must end in the calm fallback
 * reply (with refund), never in the "Server is currently busy" error. */
export function isGroqUnavailableError(err: unknown): boolean {
  const status = statusOf(err);
  if (status === 401 || status === 403 || status === 413) return true;
  if (status === 400) {
    const msg = messageOf(err).toLowerCase();
    return msg.includes("decommissioned") || msg.includes("model_not_found");
  }
  return false;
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
 * (429 / 5xx / network) errors — and now also when Groq cannot serve
 * the request at all (401 / 403 / 413 / long Retry-After / deadline).
 * route.ts catches this and answers with the calm fallback reply
 * instead of the "Server is currently busy" error. */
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
  /** Wall-clock deadline for the whole retry loop (ms). Default 45_000. */
  deadlineMs?: number;
  /** Clock source; tests inject a fake clock. Defaults to Date.now. */
  nowFn?: () => number;
};

/**
 * Try each model in order. Per model, retry retryable errors up to
 * `maxAttemptsPerModel` times with backoff; a 404 moves straight to the
 * next model; a plain non-retryable error (400) throws immediately.
 * 401 / 403 / 413 and a Retry-After over 10s end in
 * GroqTransientUnavailableError (calm fallback + refund in route.ts),
 * never in the busy error. A 45s deadline stops the loop before Vercel
 * can kill the function. Returns the first success. Throws
 * GroqTransientUnavailableError when every model failed only on
 * retryable / unavailable errors, otherwise the original (first) error.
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
  const deadlineMs = opts.deadlineMs ?? GROQ_DEADLINE_MS;
  const nowFn = opts.nowFn ?? Date.now;
  const startedAt = nowFn();

  let firstError: unknown = null;
  let lastRetryableError: unknown = null;

  for (const model of models) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (nowFn() - startedAt > deadlineMs) {
        throw new GroqTransientUnavailableError(
          `Groq retry deadline (${deadlineMs}ms) exceeded before attempt`
        );
      }
      try {
        return await attemptFn(model);
      } catch (err) {
        if (firstError === null) firstError = err;
        if (isModelNotFoundError(err)) break; // next model, no retry
        if (isGroqUnavailableError(err)) {
          // 401 / 403 / 413 (or decommissioned 400): the key or the
          // request itself is the problem — no model will succeed, and
          // the user must get the calm fallback + refund, not "busy".
          // The real status was already logged by the caller.
          throw new GroqTransientUnavailableError(
            `Groq unavailable (status ${statusOf(err) ?? "unknown"}): ${messageOf(err) || "no message"}`
          );
        }
        if (!isRetryableGroqError(err)) throw err; // plain 400: never retry
        // Long Retry-After = daily-cap (TPD) 429, e.g. "try again in
        // 6m50s". Retrying for minutes is useless — fail fast so the
        // calm fallback reaches the user at once.
        const retryAfter = retryAfterSecondsOf(err);
        if (
          typeof retryAfter === "number" &&
          retryAfter > GROQ_LONG_RETRY_AFTER_SECONDS
        ) {
          throw new GroqTransientUnavailableError(
            `Groq Retry-After ${retryAfter}s exceeds ${GROQ_LONG_RETRY_AFTER_SECONDS}s — failing fast to calm fallback`
          );
        }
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
  if (firstError !== null && isGroqUnavailableError(firstError)) {
    // Every model reported the same unavailable error (e.g. a
    // decommissioned model, which breaks to the next model above).
    throw new GroqTransientUnavailableError(
      `Groq unavailable (status ${statusOf(firstError) ?? "unknown"}) after all models`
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
