// lib/chat-language.ts
//
// Chat reply language: the astrologer replies in the SAME language the user
// wrote in — the user never has to go to Settings to change language.
//
// Rules (SANNI, 2026-12-05):
// - Primary / default language stays English ("en"). Settings language is
//   the fallback and the UI language; changing it in Settings still changes
//   the whole UI + chat default, exactly as before.
// - If the user writes in Hindi, the astrologer replies in Hindi; Marathi
//   in Marathi; Telugu in Telugu; Tamil, Kannada, Bengali, Gujarati,
//   Malayalam likewise. Hinglish (Roman Hindi + English mix) gets a
//   Hinglish reply.
// - Detection is done on the server from the message itself (script +
//   common words), so it works for both chat pages without any client
//   change. No API call is spent on detection — it is pure string matching.

export type ChatReplyLanguage =
  | "en"
  | "hi"
  | "hinglish"
  | "te"
  | "ta"
  | "kn"
  | "bn"
  | "mr"
  | "gu"
  | "ml";

export const CHAT_REPLY_LANGUAGES: ChatReplyLanguage[] = [
  "en",
  "hi",
  "hinglish",
  "te",
  "ta",
  "kn",
  "bn",
  "mr",
  "gu",
  "ml",
];

export function isChatReplyLanguage(
  value: unknown,
): value is ChatReplyLanguage {
  return (
    typeof value === "string" &&
    (CHAT_REPLY_LANGUAGES as string[]).includes(value)
  );
}

function countInRange(text: string, from: number, to: number): number {
  let count = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= from && code <= to) count++;
  }
  return count;
}

function tokenize(text: string): string[] {
  return text
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z\u0900-\u0d7f]+/u)
    .filter((token) => token.length > 0);
}

function countMarkers(tokens: string[], markers: Set<string>): number {
  let count = 0;
  for (const token of tokens) {
    if (markers.has(token)) count++;
  }
  return count;
}

// Devanagari is shared by Hindi and Marathi — these common words tell
// them apart. ("nahi" is spelt the same in both, so it is in neither list.)
const HINDI_DEVANAGARI = new Set([
  "है", "हैं", "मेरा", "मेरी", "मेरे", "मुझे", "तुम्हारा", "तुम्हारी",
  "तुम्हारे", "क्या", "कैसे", "कैसा", "कैसी", "कब", "कहाँ", "कौन",
  "हाँ", "चाहिए", "होगा", "होगी", "होंगे", "था", "थी", "थे", "हुआ",
  "हुई", "बहुत", "और", "लेकिन", "फिर", "तो", "यह", "ये", "वह", "वो",
  "बताओ", "बताइए", "शादी", "कुंडली", "जानना", "मुझे",
]);

const MARATHI_DEVANAGARI = new Set([
  "आहे", "आहेत", "माझा", "माझी", "माझे", "माझं", "तुमचा", "तुमची",
  "तुमचे", "तुम्हाला", "मला", "तुला", "तुझं", "कधी", "कसे", "कसा",
  "कशी", "काय", "कुठे", "कोण", "होय", "नाही", "पाहिजे", "करायचे",
  "झाले", "होता", "होती", "होते", "खूप", "छान", "आणि", "पण", "मग",
  "तर", "ही", "हे", "हा", "कुंडली",
]);

// Roman (Latin-script) Hindi / Hinglish words.
// Strong markers are unmistakably Hindi; weak ones also occur in English
// ("main", "tha") so a single weak word is never enough on its own.
const HINDI_ROMAN_STRONG = new Set([
  "mera", "meri", "mere", "mujhe", "mujh", "tumhara", "tumhari",
  "tumhare", "aap", "aapka", "aapki", "kya", "kaise", "kaisa", "kaisi",
  "kab", "kahan", "kaun", "haan", "chahiye", "hoga", "hogi", "honge",
  "batao", "bataye", "bataiye", "shaadi", "shadi", "kundli", "maa",
  "beta", "kyun", "kyon", "kabhi", "hoon", "hun", "hu", "raha", "rahi",
  "rahe", "nahi", "hai", "hain",
]);

const HINDI_ROMAN_WEAK = new Set([
  "tha", "thi", "hua", "hui", "bahut", "main", "mein",
]);

// Roman Marathi words (distinct from Roman Hindi).
const MARATHI_ROMAN = new Set([
  "ahe", "aahe", "ahet", "maza", "majha", "majhi", "majhe", "tumcha",
  "tumchi", "tumche", "tumhala", "mala", "tula", "tujha", "kadhi",
  "kase", "kasa", "kashi", "kay", "kuthe", "kon", "hoy", "pahije",
  "zala", "jhala", "hota", "hoti", "khup", "chhan", "aani", "pan",
  "mag", "tar",
]);

// Short greetings / one-word messages carry no language signal.
const NO_SIGNAL = new Set([
  "hi", "hello", "hey", "hlw", "hlo", "hii", "hiii", "ok", "okay", "yes",
  "no", "bye", "thanks", "thank", "you", "good", "morning", "ram", "ramram",
]);

/**
 * Detect the language of one user chat message.
 *
 * Priority:
 *  1. Non-Latin scripts — Telugu, Tamil, Kannada, Bengali, Gujarati,
 *     Malayalam have their own script, so a few characters are enough.
 *  2. Devanagari — Hindi vs Marathi by common marker words.
 *  3. Roman script — Hinglish / Roman Marathi by common marker words.
 *  4. Anything else (English, "Hi", numbers, emoji, photo-only) falls
 *     back to the site language (default English).
 */
export function detectChatLanguage(
  message: string,
  siteLanguage: ChatReplyLanguage = "en",
): ChatReplyLanguage {
  const fallback: ChatReplyLanguage = isChatReplyLanguage(siteLanguage)
    ? siteLanguage
    : "en";
  const text = (message ?? "").trim();
  if (!text) return fallback;

  // 1. Scripts with their own Unicode block — strongest signal.
  const scriptHits: Array<[ChatReplyLanguage, number]> = [
    ["te", countInRange(text, 0x0c00, 0x0c7f)], // Telugu
    ["ta", countInRange(text, 0x0b80, 0x0bff)], // Tamil
    ["kn", countInRange(text, 0x0c80, 0x0cff)], // Kannada
    ["bn", countInRange(text, 0x0980, 0x09ff)], // Bengali
    ["gu", countInRange(text, 0x0a80, 0x0aff)], // Gujarati
    ["ml", countInRange(text, 0x0d00, 0x0d7f)], // Malayalam
  ];
  let bestScript: ChatReplyLanguage | null = null;
  let bestScriptCount = 0;
  for (const [lang, count] of scriptHits) {
    if (count > bestScriptCount) {
      bestScript = lang;
      bestScriptCount = count;
    }
  }
  // Two or more characters in one of these scripts is a clear signal
  // (a single stray character could be a symbol or a name).
  if (bestScript && bestScriptCount >= 2) return bestScript;

  const tokens = tokenize(text);

  // 2. Devanagari — Hindi vs Marathi.
  const devanagariCount = countInRange(text, 0x0900, 0x097f);
  if (devanagariCount >= 2) {
    const hindiScore = countMarkers(tokens, HINDI_DEVANAGARI);
    const marathiScore = countMarkers(tokens, MARATHI_DEVANAGARI);
    if (marathiScore > hindiScore) return "mr";
    if (hindiScore > marathiScore) return "hi";
    // No marker words: if the site language is Hindi or Marathi, trust it;
    // otherwise Devanagari text is Hindi by default.
    if (fallback === "mr") return "mr";
    return "hi";
  }

  // 3. Roman script — Hinglish / Roman Marathi / English.
  // Strong Hindi words count 2, weak ones 1; a score of 2+ means Hinglish.
  // (One weak word alone — e.g. "main" in "the main problem" — is English.)
  const meaningful = tokens.filter((token) => !NO_SIGNAL.has(token));
  if (meaningful.length === 0) return fallback;
  const hindiRomanScore =
    countMarkers(meaningful, HINDI_ROMAN_STRONG) * 2 +
    countMarkers(meaningful, HINDI_ROMAN_WEAK);
  const marathiRoman = countMarkers(meaningful, MARATHI_ROMAN);
  if (marathiRoman > 0 && marathiRoman >= hindiRomanScore / 2) return "mr";
  if (hindiRomanScore >= 2) return "hinglish";

  // 4. No signal — English (or the site language the user chose).
  return fallback;
}
