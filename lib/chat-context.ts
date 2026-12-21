/**
 * Kundli / Matching / Horoscope / Panchang / Palmistry / Face Reading
 * → Chat handoff. ONE shared helper for all six tools (no one-off hacks).
 *
 * Flow: tool result screen → "Jyotish se baat karein" → the tool's result
 * summary is saved to sessionStorage and the user is sent to /chat/gita
 * (Gita ji, the default astrologer). The chat page reads it on mount and
 * puts it in the input box as an editable draft — NEVER auto-sent. A small
 * removable chip ("Kundli se" / "Matching se" …) shows where it came from.
 * Clearing the chip (or sending the message) drops the stored context.
 * With no stored context the chat behaves exactly as before.
 *
 * Why sessionStorage, not the URL:
 * - The old buttons stuffed the whole summary into `?prefill=…`, which put
 *   birth details (name, DOB, time, place) into a shareable URL — and the
 *   chat pages never even read that param, so the summary was silently
 *   lost. sessionStorage keeps birth details out of the URL, survives a
 *   refresh in the same tab, and works across locale routes
 *   (/en/kundli → /en/chat, /hi/kundli → /hi/chat) because the key is
 *   locale-independent. The `?prefill=` param is still honoured by the
 *   chat page as a legacy fallback for older links (e.g. Remedies), so
 *   those keep working too.
 *
 * Language: full labels in ALL 10 supported languages (hi, hinglish, en,
 * te, ta, kn, bn, mr, gu, ml). SANNI's rule: "jo user choose kiya ho uski
 * hi language me usko dikhe" — the summary is built in the user's chosen
 * language, with NO English fallback for the labels. Planet / sign /
 * nakshatra names arrive already localized (display form, e.g. Hindi
 * "गुरु (Jupiter)") from the tool clients via lib/kundli-i18n.ts, so the
 * prefill follows the active locale strictly. Unknown/empty lang falls
 * back to "en" — the app's own default language; that code cannot come
 * from the UI, which only offers the 10 languages.
 *
 * NEVER invent data: every builder includes ONLY fields that are present
 * and non-empty in the input. A missing lagna, score, degree, dasha or
 * nakshatra is simply omitted — never "N/A", never a guessed value.
 * In particular the Panchang summary carries the REAL computed values
 * from lib/panchang-calc.ts (Tithi name + Paksha, Nakshatra, Yoga,
 * Karan, sunrise) — never the old hardcoded "Shukla Paksha" label.
 * A worry, when the tool page collected one, goes FIRST in every
 * builder — the user's worry is the context, the result comes after.
 *
 * Prices / paywall / first-chat-free are untouched by this module.
 */

export const CHAT_CONTEXT_KEY = "gita-chat-context";
export const CHAT_CONTEXT_VERSION = 1;

/** Gita ji's chat route — the default astrologer for every handoff. */
export const CHAT_GITA_ROUTE = "/chat/gita";

export type ChatToolId =
  | "kundli"
  | "matching"
  | "horoscope"
  | "panchang"
  | "palmistry"
  | "face-reading";

export type ChatContextTool = ChatToolId | "other";

export type ChatPersonaId = "gita" | "kriti" | "devaki" | "gargi";

/** Har tool apne sahi astrologer ko jayega — sab Gita ko nahi (SANNI 2026-12-07).
 *  Mapping persona definitions se: kundli/panchang = Kriti (Vedic),
 *  matching/palmistry = Devaki (KP / deep analysis), face-reading/remedies = Gargi
 *  (spiritual / remedies), daily horoscope = Gita (same as before). */
export const TOOL_PERSONA: Record<ChatToolId, ChatPersonaId> = {
  kundli: "kriti",
  matching: "devaki",
  horoscope: "gita",
  panchang: "kriti",
  palmistry: "devaki",
  "face-reading": "gargi",
};

/** Tool ka chat route, e.g. chatRouteForTool("kundli") === "/chat/kriti". */
export function chatRouteForTool(tool: ChatToolId): string {
  return `/chat/${TOOL_PERSONA[tool]}`;
}

export interface ChatContext {
  version: number;
  tool: ChatContextTool;
  lang: string;
  text: string;
  savedAt: number;
}

/** All 10 supported languages have full label copy — no English fallback. */
export type ChatLang =
  | "hi"
  | "hinglish"
  | "en"
  | "te"
  | "ta"
  | "kn"
  | "bn"
  | "mr"
  | "gu"
  | "ml";

const CHAT_LANGS: ChatLang[] = [
  "hi",
  "hinglish",
  "en",
  "te",
  "ta",
  "kn",
  "bn",
  "mr",
  "gu",
  "ml",
];

export function resolveChatLang(lang: string | null | undefined): ChatLang {
  if (lang && (CHAT_LANGS as string[]).includes(lang)) return lang as ChatLang;
  return "en";
}

// ---------------------------------------------------------------------------
// Per-tool summary inputs — every field optional. Only fields the tool's
// API/client actually returns should be passed in; see the call sites.
// ---------------------------------------------------------------------------

export interface KundliPlanetInput {
  planet: string;
  rashi?: string;
  house?: number | string;
  /** Degrees inside the sign, e.g. 12.34. */
  degree?: number | string;
  retrograde?: boolean;
}

export interface KundliSummaryInput {
  name?: string;
  dob?: string;
  time?: string;
  place?: string;
  /** User's worry picked on the Kundli page, already localised label, e.g. "Shaadi". Goes first in the draft. */
  worry?: string;
  lagna?: string;
  lagnaDegree?: number | string;
  moonSign?: string;
  nakshatra?: string;
  nakshatraPada?: number | string;
  dashaMaha?: string;
  dashaMahaUntil?: string;
  dashaAntar?: string;
  planets?: KundliPlanetInput[];
}

export interface MatchingDetailInput {
  name: string;
  score: number;
  max: number;
}

export interface MatchingSummaryInput {
  boyName?: string;
  girlName?: string;
  boyDob?: string;
  girlDob?: string;
  /** User's worry picked on the Matching page, already localised label, e.g. "Shaadi me deri". */
  worry?: string;
  /** 36-gun score, e.g. 28.5. */
  totalScore?: number;
  label?: string;
  /** Already-localised dosha lines from /api/matching, e.g. "Manglik Dosh: Koi dosh nahi". */
  doshaNotes?: string[];
  details?: MatchingDetailInput[];
  boyRashi?: string;
  boyNakshatra?: string;
  girlRashi?: string;
  girlNakshatra?: string;
}

export interface HoroscopeSummaryInput {
  sign?: string;
  /** User's worry picked on the Daily page, already localised label. Goes first in the draft. */
  worry?: string;
  /** Display date, e.g. "2 December 2026". */
  date?: string;
  focus?: string;
  luckyColour?: string;
  luckyNumber?: number | string;
  affirmation?: string;
}

export interface PanchangSummaryInput {
  date?: string;
  /** User's worry picked on the Panchang page, already localised label. Goes first in the draft. */
  worry?: string;
  /** The real computed Tithi name, e.g. "Dashami" (never a paksha). */
  tithi?: string;
  /** e.g. "Shukla" / "Krishna". */
  paksha?: string;
  /** Real computed Nakshatra, e.g. "Uttara Phalguni". */
  nakshatra?: string;
  /** Real computed Yoga, e.g. "Priti". */
  yoga?: string;
  /** Real computed Karan, e.g. "Vanija". */
  karan?: string;
  /** e.g. "06:57". */
  sunrise?: string;
  rahuKaal?: string;
  shubhMuhurat?: string;
  sunset?: string;
}

export interface PalmistrySummaryInput {
  hand?: string;
  gender?: string;
  /** User's worry picked on the Palmistry page, already localised label. Goes first in the draft. */
  worry?: string;
  scores?: {
    career?: number | string;
    love?: number | string;
    health?: number | string;
    luck?: number | string;
  };
  lines?: { life?: string; head?: string; heart?: string; fate?: string };
  freeUpay?: string;
}

export interface FaceReadingSummaryInput {
  title?: string;
  insight?: string;
  hook?: string;
  /** User's worry picked on the Face Reading page, already localised label. Goes first in the draft. */
  worry?: string;
}

export type ChatSummaryInput =
  | KundliSummaryInput
  | MatchingSummaryInput
  | HoroscopeSummaryInput
  | PanchangSummaryInput
  | PalmistrySummaryInput
  | FaceReadingSummaryInput;

// ---------------------------------------------------------------------------
// Labels
// ---------------------------------------------------------------------------

type Labels = {
  intro: Record<ChatToolId, string>;
  closing: string;
  name: string;
  dob: string;
  time: string;
  place: string;
  lagna: string;
  moonSign: string;
  nakshatra: string;
  pada: string;
  dasha: string;
  dashaAntar: string;
  planets: string;
  house: string;
  retrograde: string;
  boy: string;
  girl: string;
  worry: string;
  score: string;
  doshas: string;
  guna: string;
  sign: string;
  date: string;
  focus: string;
  luckyColour: string;
  luckyNumber: string;
  affirmation: string;
  tithi: string;
  paksha: string;
  yoga: string;
  karan: string;
  sunrise: string;
  rahuKaal: string;
  shubhMuhurat: string;
  sunset: string;
  hand: string;
  gender: string;
  scores: string;
  lines: string;
  lifeLine: string;
  headLine: string;
  heartLine: string;
  fateLine: string;
  freeUpay: string;
  title: string;
  insight: string;
  hook: string;
  /** Kundli only: ask the astrologer to explain each term in simple words. */
  explain: string;
};

const LABELS: Record<ChatLang, Labels> = {
  hi: {
    intro: {
      kundli: "नमस्ते, मैंने अपनी कुंडली बनाई है। कृपया इसका विश्लेषण करें:",
      matching:
        "नमस्ते, हमने अपनी कुंडली का मिलान किया है। कृपया इसका विश्लेषण करें:",
      horoscope: "नमस्ते, मैंने आज का अपना राशिफल देखा है।",
      panchang: "नमस्ते, मैंने आज का पंचांग देखा है।",
      palmistry: "नमस्ते, मैंने अपनी हस्तरेखा की रीडिंग करवाई है। कृपया इसका विश्लेषण करें:",
      "face-reading":
        "नमस्ते, मैंने अपना फेस रीडिंग करवाया है। कृपया इसका विश्लेषण करें:",
    },
    closing: "मुझे इस बारे में थोड़ा और विस्तार से मार्गदर्शन चाहिए।",
    name: "नाम", dob: "जन्म तिथि", time: "समय", place: "स्थान",
    lagna: "लग्न", moonSign: "चंद्र राशि", nakshatra: "नक्षत्र", pada: "पद",
    dasha: "वर्तमान दशा", dashaAntar: "अंतरदशा", planets: "ग्रह स्थिति",
    house: "भाव", retrograde: "वक्री",
    boy: "वर", girl: "वधू", worry: "मेरी चिंता", score: "मिलान अंक", doshas: "दोष",
    guna: "गुण मिलान",
    sign: "राशि", date: "तारीख", focus: "आज का मार्गदर्शन",
    luckyColour: "शुभ रंग", luckyNumber: "शुभ अंक", affirmation: "आज का सकारात्मक विचार",
    tithi: "तिथि", rahuKaal: "राहु काल", shubhMuhurat: "शुभ मुहूर्त", sunset: "सूर्यास्त",
    paksha: "पक्ष", yoga: "योग", karan: "करण", sunrise: "सूर्योदय",
    hand: "हाथ", gender: "लिंग", scores: "अंक",
    lines: "मुख्य रेखाएँ", lifeLine: "जीवन रेखा", headLine: "मस्तिष्क रेखा",
    heartLine: "हृदय रेखा", fateLine: "भाग्य रेखा", freeUpay: "उपाय",
    title: "शीर्षक", insight: "विश्लेषण", hook: "मुख्य बात",
    explain: "कृपया हर ग्रह, राशि और दशा का मतलब आसान शब्दों में समझाएं, ताकि मुझे आसानी से समझ आ जाए।",
  },
  hinglish: {
    intro: {
      kundli: "Namaste, maine apni kundli banayi hai. Kripya iska vishleshan karein:",
      matching:
        "Namaste, humne apni kundli ka milan kiya hai. Kripya iska vishleshan karein:",
      horoscope: "Namaste, maine aaj ka apna rashifal dekha hai.",
      panchang: "Namaste, maine aaj ka panchang dekha hai.",
      palmistry: "Namaste, maine apni hastrekha ki reading karwayi hai. Kripya iska vishleshan karein:",
      "face-reading":
        "Namaste, maine apna face reading karwaya hai. Kripya iska vishleshan karein:",
    },
    closing: "Mujhe iske baare mein thoda aur detail mein margdarshan chahiye.",
    name: "Name", dob: "DOB", time: "Time", place: "Place",
    lagna: "Lagna", moonSign: "Chandra Rashi", nakshatra: "Nakshatra", pada: "Pada",
    dasha: "Vartaman Dasha", dashaAntar: "Antardasha", planets: "Grah Sthiti",
    house: "Bhav", retrograde: "Vakri",
    boy: "Boy", girl: "Girl", worry: "Meri chinta", score: "Milan Score", doshas: "Dosha",
    guna: "Guna Milan",
    sign: "Rashi", date: "Date", focus: "Aaj ka Guidance",
    luckyColour: "Lucky Colour", luckyNumber: "Lucky Number", affirmation: "Aaj ka Positive Thought",
    tithi: "Tithi", rahuKaal: "Rahu Kaal", shubhMuhurat: "Shubh Muhurat", sunset: "Sunset",
    paksha: "Paksha", yoga: "Yoga", karan: "Karan", sunrise: "Sunrise",
    hand: "Haath", gender: "Gender", scores: "Scores",
    lines: "Mukhya Rekhaayein", lifeLine: "Life Line", headLine: "Head Line",
    heartLine: "Heart Line", fateLine: "Fate Line", freeUpay: "Upay",
    title: "Title", insight: "Insight", hook: "Hook",
    explain: "Kripya har grah, rashi aur dasha ka matlab aasan shabdon mein samjhayein, taaki mujhe aasani se samajh aa jaye.",
  },
  en: {
    intro: {
      kundli: "Namaste, I have generated my Kundli. Please analyse it:",
      matching: "Namaste, we have matched our Kundlis. Please analyse it:",
      horoscope: "Namaste, I checked today's horoscope for my sign.",
      panchang: "Namaste, I checked today's Panchang.",
      palmistry: "Namaste, I got my palm reading done. Please analyse it:",
      "face-reading": "Namaste, I got my face reading done. Please analyse it:",
    },
    closing: "Please guide me about this in a little more detail.",
    name: "Name", dob: "Date of Birth", time: "Time", place: "Place",
    lagna: "Lagna", moonSign: "Moon Sign", nakshatra: "Nakshatra", pada: "Pada",
    dasha: "Current Dasha", dashaAntar: "Antardasha", planets: "Planetary Positions",
    house: "House", retrograde: "Retrograde",
    boy: "Boy", girl: "Girl", worry: "My worry", score: "Match Score", doshas: "Dosha",
    guna: "Guna Milan",
    sign: "Sign", date: "Date", focus: "Today's Guidance",
    luckyColour: "Lucky Colour", luckyNumber: "Lucky Number", affirmation: "Daily Affirmation",
    tithi: "Tithi", rahuKaal: "Rahu Kaal", shubhMuhurat: "Shubh Muhurat", sunset: "Sunset",
    paksha: "Paksha", yoga: "Yoga", karan: "Karan", sunrise: "Sunrise",
    hand: "Hand", gender: "Gender", scores: "Scores",
    lines: "Main Lines", lifeLine: "Life Line", headLine: "Head Line",
    heartLine: "Heart Line", fateLine: "Fate Line", freeUpay: "Remedy",
    title: "Title", insight: "Insight", hook: "Key Point",
    explain: "Please explain what each planet, sign and dasha means in simple words, so I can understand easily.",
  },
  te: {
    intro: {
      kundli: "నమస్తే, నేను నా జన్మ కుండలి తయారుచేశాను. దయచేసి దీనిని విశ్లేషించండి:",
      matching:
        "నమస్తే, మేము మా కుండలిల మిలనం చేశాము. దయచేసి దీనిని విశ్లేషించండి:",
      horoscope: "నమస్తే, నేను ఈరోజు నా రాశిఫలం చూశాను.",
      panchang: "నమస్తే, నేను ఈరోజు పంచాంగం చూశాను.",
      palmistry: "నమస్తే, నేను నా హస్తరేఖల పఠనం చేయించుకున్నాను. దయచేసి దీనిని విశ్లేషించండి:",
      "face-reading":
        "నమస్తే, నేను నా ముఖ పఠనం చేయించుకున్నాను. దయచేసి దీనిని విశ్లేషించండి:",
    },
    closing: "దయచేసి దీని గురించి నాకు కొంచెం వివరంగా మార్గదర్శకత్వం ఇవ్వండి.",
    name: "పేరు", dob: "పుట్టిన తేదీ", time: "సమయం", place: "స్థలం",
    lagna: "లగ్నం", moonSign: "చంద్ర రాశి", nakshatra: "నక్షత్రం", pada: "పాదం",
    dasha: "ప్రస్తుత దశ", dashaAntar: "అంతర్దశ", planets: "గ్రహ స్థితి",
    house: "భావం", retrograde: "వక్ర",
    boy: "వరుడు", girl: "వధువు", worry: "నా ఆందోళన", score: "మిలనం స్కోరు", doshas: "దోషాలు",
    guna: "గుణ మిలనం",
    sign: "రాశి", date: "తేదీ", focus: "ఈరోజు మార్గదర్శకత్వం",
    luckyColour: "అదృష్ట రంగు", luckyNumber: "అదృష్ట సంఖ్య", affirmation: "ఈరోజు సానుకూల ఆలోచన",
    tithi: "తిథి", rahuKaal: "రాహు కాలం", shubhMuhurat: "శుభ ముహూర్తం", sunset: "సూర్యాస్తమయం",
    paksha: "పక్షం", yoga: "యోగం", karan: "కరణం", sunrise: "సూర్యోదయం",
    hand: "చేయి", gender: "లింగం", scores: "స్కోర్లు",
    lines: "ముఖ్య రేఖలు", lifeLine: "జీవన రేఖ", headLine: "మస్తిష్క రేఖ",
    heartLine: "హృదయ రేఖ", fateLine: "భాగ్య రేఖ", freeUpay: "పరిహారం",
    title: "శీర్షిక", insight: "విశ్లేషణ", hook: "ముఖ్యాంశం",
    explain: "దయచేసి ప్రతి గ్రహం, రాశి, దశ అంటే ఏమిటో సులభమైన పదాల్లో వివరించండి, నాకు సులభంగా అర్థమయ్యేలా.",
  },
  ta: {
    intro: {
      kundli: "வணக்கம், நான் என் ஜன்ம ஜாதகத்தை உருவாக்கினேன். தயவுசெய்து இதை ஆராயுங்கள்:",
      matching:
        "வணக்கம், நாங்கள் எங்கள் ஜாதகப் பொருத்தத்தைப் பார்த்தோம். தயவுசெய்து இதை ஆராயுங்கள்:",
      horoscope: "வணக்கம், இன்றைய என் ராசிபலனைப் பார்த்தேன்.",
      panchang: "வணக்கம், இன்றைய பஞ்சாங்கத்தைப் பார்த்தேன்.",
      palmistry: "வணக்கம், என் கைரேகை பலனைப் பார்த்தேன். தயவுசெய்து இதை ஆராயுங்கள்:",
      "face-reading":
        "வணக்கம், என் முகப் பலனைப் பார்த்தேன். தயவுசெய்து இதை ஆராயுங்கள்:",
    },
    closing: "தயவுசெய்து இதைப் பற்றி இன்னும் கொஞ்சம் விரிவாக வழிகாட்டுங்கள்.",
    name: "பெயர்", dob: "பிறந்த தேதி", time: "நேரம்", place: "இடம்",
    lagna: "லக்னம்", moonSign: "சந்திர ராசி", nakshatra: "நட்சத்திரம்", pada: "பாதம்",
    dasha: "தற்போதைய தசை", dashaAntar: "அந்தர்தசை", planets: "கிரக நிலைகள்",
    house: "பாவம்", retrograde: "வக்ரம்",
    boy: "மணமகன்", girl: "மணமகள்", worry: "என் கவலை", score: "பொருத்த மதிப்பெண்", doshas: "தோஷங்கள்",
    guna: "குணப் பொருத்தம்",
    sign: "ராசி", date: "தேதி", focus: "இன்றைய வழிகாட்டுதல்",
    luckyColour: "அதிர்ஷ்ட நிறம்", luckyNumber: "அதிர்ஷ்ட எண்", affirmation: "இன்றைய நேர்மறை எண்ணம்",
    tithi: "திதி", rahuKaal: "ராகு காலம்", shubhMuhurat: "சுப முகூர்த்தம்", sunset: "சூரிய அஸ்தமனம்",
    paksha: "பட்சம்", yoga: "யோகம்", karan: "கரணம்", sunrise: "சூரிய உதயம்",
    hand: "கை", gender: "பாலினம்", scores: "மதிப்பெண்கள்",
    lines: "முக்கிய ரேகைகள்", lifeLine: "ஆயுள் ரேகை", headLine: "தலை ரேகை",
    heartLine: "இதய ரேகை", fateLine: "விதி ரேகை", freeUpay: "பரிகாரம்",
    title: "தலைப்பு", insight: "பகுப்பாய்வு", hook: "முக்கிய குறிப்பு",
    explain: "தயவுசெய்து ஒவ்வொரு கிரகம், ராசி, தசையின் பொருளையும் எளிய வார்த்தைகளில் விளக்குங்கள், அதனால் எனக்கு எளிதாகப் புரியும்.",
  },
  kn: {
    intro: {
      kundli: "ನಮಸ್ತೆ, ನಾನು ನನ್ನ ಜನ್ಮ ಕುಂಡಲಿಯನ್ನು ರಚಿಸಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಇದನ್ನು ವಿಶ್ಲೇಷಿಸಿ:",
      matching:
        "ನಮಸ್ತೆ, ನಾವು ನಮ್ಮ ಕುಂಡಲಿಗಳ ಹೊಂದಾಣಿಕೆಯನ್ನು ನೋಡಿದ್ದೇವೆ. ದಯವಿಟ್ಟು ಇದನ್ನು ವಿಶ್ಲೇಷಿಸಿ:",
      horoscope: "ನಮಸ್ತೆ, ನಾನು ಇಂದಿನ ನನ್ನ ರಾಶಿಫಲವನ್ನು ನೋಡಿದ್ದೇನೆ.",
      panchang: "ನಮಸ್ತೆ, ನಾನು ಇಂದಿನ ಪಂಚಾಂಗವನ್ನು ನೋಡಿದ್ದೇನೆ.",
      palmistry: "ನಮಸ್ತೆ, ನಾನು ನನ್ನ ಹಸ್ತರೇಖೆ ಓದಿಸಿಕೊಂಡಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಇದನ್ನು ವಿಶ್ಲೇಷಿಸಿ:",
      "face-reading":
        "ನಮಸ್ತೆ, ನಾನು ನನ್ನ ಮುಖ ಓದುವಿಕೆ ಮಾಡಿಸಿಕೊಂಡಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಇದನ್ನು ವಿಶ್ಲೇಷಿಸಿ:",
    },
    closing: "ದಯವಿಟ್ಟು ಇದರ ಬಗ್ಗೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ವಿವರವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡಿ.",
    name: "ಹೆಸರು", dob: "ಜನ್ಮ ದಿನಾಂಕ", time: "ಸಮಯ", place: "ಸ್ಥಳ",
    lagna: "ಲಗ್ನ", moonSign: "ಚಂದ್ರ ರಾಶಿ", nakshatra: "ನಕ್ಷತ್ರ", pada: "ಪಾದ",
    dasha: "ಪ್ರಸ್ತುತ ದಶಾ", dashaAntar: "ಅಂತರ್ದಶಾ", planets: "ಗ್ರಹ ಸ್ಥಿತಿ",
    house: "ಭಾವ", retrograde: "ವಕ್ರಿ",
    boy: "ವರ", girl: "ವಧು", worry: "ನನ್ನ ಚಿಂತೆ", score: "ಹೊಂದಾಣಿಕೆ ಅಂಕ", doshas: "ದೋಷಗಳು",
    guna: "ಗುಣ ಹೊಂದಾಣಿಕೆ",
    sign: "ರಾಶಿ", date: "ದಿನಾಂಕ", focus: "ಇಂದಿನ ಮಾರ್ಗದರ್ಶನ",
    luckyColour: "ಅದೃಷ್ಟದ ಬಣ್ಣ", luckyNumber: "ಅದೃಷ್ಟದ ಸಂಖ್ಯೆ", affirmation: "ಇಂದಿನ ಸಕಾರಾತ್ಮಕ ಚಿಂತನೆ",
    tithi: "ತಿಥಿ", rahuKaal: "ರಾಹು ಕಾಲ", shubhMuhurat: "ಶುಭ ಮುಹೂರ್ತ", sunset: "ಸೂರ್ಯಾಸ್ತ",
    paksha: "ಪಕ್ಷ", yoga: "ಯೋಗ", karan: "ಕರಣ", sunrise: "ಸೂರ್ಯೋದಯ",
    hand: "ಕೈ", gender: "ಲಿಂಗ", scores: "ಅಂಕಗಳು",
    lines: "ಮುಖ್ಯ ರೇಖೆಗಳು", lifeLine: "ಜೀವನ ರೇಖೆ", headLine: "ಮಸ್ತಿಷ್ಕ ರೇಖೆ",
    heartLine: "ಹೃದಯ ರೇಖೆ", fateLine: "ಭಾಗ್ಯ ರೇಖೆ", freeUpay: "ಪರಿಹಾರ",
    title: "ಶೀರ್ಷಿಕೆ", insight: "ವಿಶ್ಲೇಷಣೆ", hook: "ಮುಖ್ಯ ಅಂಶ",
    explain: "ದಯವಿಟ್ಟು ಪ್ರತಿ ಗ್ರಹ, ರಾಶಿ ಮತ್ತು ದಶಾ ಎಂದರೇನು ಎಂದು ಸರಳ ಪದಗಳಲ್ಲಿ ವಿವರಿಸಿ, ನನಗೆ ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವಂತೆ.",
  },
  bn: {
    intro: {
      kundli: "নমস্তে, আমি আমার জন্ম কুণ্ডলী তৈরি করেছি। অনুগ্রহ করে এটি বিশ্লেষণ করুন:",
      matching:
        "নমস্তে, আমরা আমাদের কুণ্ডলীর মিলন দেখেছি। অনুগ্রহ করে এটি বিশ্লেষণ করুন:",
      horoscope: "নমস্তে, আমি আজকের আমার রাশিফল দেখেছি।",
      panchang: "নমস্তে, আমি আজকের পঞ্জিকা দেখেছি।",
      palmistry: "নমস্তে, আমি আমার হস্তরেখা পড়িয়েছি। অনুগ্রহ করে এটি বিশ্লেষণ করুন:",
      "face-reading":
        "নমস্তে, আমি আমার ফেস রিডিং করিয়েছি। অনুগ্রহ করে এটি বিশ্লেষণ করুন:",
    },
    closing: "অনুগ্রহ করে এ বিষয়ে আরেকটু বিস্তারিতভাবে আমাকে পথ দেখান।",
    name: "নাম", dob: "জন্ম তারিখ", time: "সময়", place: "স্থান",
    lagna: "লগ্ন", moonSign: "চন্দ্র রাশি", nakshatra: "নক্ষত্র", pada: "পদ",
    dasha: "বর্তমান দশা", dashaAntar: "অন্তর্দশা", planets: "গ্রহের অবস্থান",
    house: "ভাব", retrograde: "বক্রী",
    boy: "বর", girl: "কনে", worry: "আমার চিন্তা", score: "মিলন নম্বর", doshas: "দোষ",
    guna: "গুণ মিলন",
    sign: "রাশি", date: "তারিখ", focus: "আজকের নির্দেশনা",
    luckyColour: "শুভ রং", luckyNumber: "শুভ সংখ্যা", affirmation: "আজকের ইতিবাচক চিন্তা",
    tithi: "তিথি", rahuKaal: "রাহু কাল", shubhMuhurat: "শুভ মুহূর্ত", sunset: "সূর্যাস্ত",
    paksha: "পক্ষ", yoga: "যোগ", karan: "করণ", sunrise: "সূর্যোদয়",
    hand: "হাত", gender: "লিঙ্গ", scores: "নম্বর",
    lines: "প্রধান রেখা", lifeLine: "জীবন রেখা", headLine: "মস্তিষ্ক রেখা",
    heartLine: "হৃদয় রেখা", fateLine: "ভাগ্য রেখা", freeUpay: "প্রতিকার",
    title: "শিরোনাম", insight: "বিশ্লেষণ", hook: "মূল কথা",
    explain: "দয়া করে প্রতিটি গ্রহ, রাশি ও দশার অর্থ সহজ ভাষায় বুঝিয়ে দিন, যাতে আমি সহজে বুঝতে পারি।",
  },
  mr: {
    intro: {
      kundli: "नमस्ते, मी माझी जन्म कुंडली तयार केली आहे. कृपया याचे विश्लेषण करा:",
      matching:
        "नमस्ते, आम्ही आमच्या कुंडल्यांचे मिलन पाहिले आहे. कृपया याचे विश्लेषण करा:",
      horoscope: "नमस्ते, मी आजचे माझे राशिभविष्य पाहिले आहे.",
      panchang: "नमस्ते, मी आजचे पंचांग पाहिले आहे.",
      palmistry: "नमस्ते, मी माझी हस्तरेखा वाचून घेतली आहे. कृपया याचे विश्लेषण करा:",
      "face-reading":
        "नमस्ते, मी माझे फेस रीडिंग करून घेतले आहे. कृपया याचे विश्लेषण करा:",
    },
    closing: "कृपया याबद्दल थोडे अधिक तपशीलवार मार्गदर्शन करा.",
    name: "नाव", dob: "जन्म तारीख", time: "वेळ", place: "ठिकाण",
    lagna: "लग्न", moonSign: "चंद्र रास", nakshatra: "नक्षत्र", pada: "पद",
    dasha: "सध्याची दशा", dashaAntar: "अंतरदशा", planets: "ग्रह स्थिती",
    house: "भाव", retrograde: "वक्री",
    boy: "वर", girl: "वधू", worry: "माझी चिंता", score: "मिलन गुण", doshas: "दोष",
    guna: "गुण मिलन",
    sign: "रास", date: "तारीख", focus: "आजचे मार्गदर्शन",
    luckyColour: "शुभ रंग", luckyNumber: "शुभ अंक", affirmation: "आजचा सकारात्मक विचार",
    tithi: "तिथी", rahuKaal: "राहू काळ", shubhMuhurat: "शुभ मुहूर्त", sunset: "सूर्यास्त",
    paksha: "पक्ष", yoga: "योग", karan: "करण", sunrise: "सूर्योदय",
    hand: "हात", gender: "लिंग", scores: "गुण",
    lines: "मुख्य रेषा", lifeLine: "जीवन रेषा", headLine: "मेंदू रेषा",
    heartLine: "हृदय रेषा", fateLine: "भाग्य रेषा", freeUpay: "उपाय",
    title: "शीर्षक", insight: "विश्लेषण", hook: "मुख्य मुद्दा",
    explain: "कृपया प्रत्येक ग्रह, रास आणि दशा याचा अर्थ सोप्या शब्दांत समजावून सांगा, जेणेकरून मला सहज समजेल.",
  },
  gu: {
    intro: {
      kundli: "નમસ્તે, મેં મારી જન્મ કુંડળી બનાવી છે. કૃપા કરીને તેનું વિશ્લેષણ કરો:",
      matching:
        "નમસ્તે, અમે અમારી કુંડળીઓનું મિલન જોયું છે. કૃપા કરીને તેનું વિશ્લેષણ કરો:",
      horoscope: "નમસ્તે, મેં આજનું મારું રાશિફળ જોયું છે.",
      panchang: "નમસ્તે, મેં આજનું પંચાંગ જોયું છે.",
      palmistry: "નમસ્તે, મેં મારી હસ્તરેખા વંચાવી છે. કૃપા કરીને તેનું વિશ્લેષણ કરો:",
      "face-reading":
        "નમસ્તે, મેં મારું ફેસ રીડિંગ કરાવ્યું છે. કૃપા કરીને તેનું વિશ્લેષણ કરો:",
    },
    closing: "કૃપા કરીને આ વિશે થોડું વધુ વિગતવાર માર્ગદર્શન આપો.",
    name: "નામ", dob: "જન્મ તારીખ", time: "સમય", place: "સ્થળ",
    lagna: "લગ્ન", moonSign: "ચંદ્ર રાશિ", nakshatra: "નક્ષત્ર", pada: "પદ",
    dasha: "વર્તમાન દશા", dashaAntar: "અંતર્દશા", planets: "ગ્રહ સ્થિતિ",
    house: "ભાવ", retrograde: "વક્રી",
    boy: "વર", girl: "વધૂ", worry: "મારી ચિંતા", score: "મિલન સ્કોર", doshas: "દોષ",
    guna: "ગુણ મિલન",
    sign: "રાશિ", date: "તારીખ", focus: "આજનું માર્ગદર્શન",
    luckyColour: "શુભ રંગ", luckyNumber: "શુભ અંક", affirmation: "આજનો સકારાત્મક વિચાર",
    tithi: "તિથિ", rahuKaal: "રાહુ કાળ", shubhMuhurat: "શુભ મુહૂર્ત", sunset: "સૂર્યાસ્ત",
    paksha: "પક્ષ", yoga: "યોગ", karan: "કરણ", sunrise: "સૂર્યોદય",
    hand: "હાથ", gender: "લિંગ", scores: "સ્કોર",
    lines: "મુખ્ય રેખાઓ", lifeLine: "જીવન રેખા", headLine: "મસ્તિષ્ક રેખા",
    heartLine: "હૃદય રેખા", fateLine: "ભાગ્ય રેખા", freeUpay: "ઉપાય",
    title: "શીર્ષક", insight: "વિશ્લેષણ", hook: "મુખ્ય વાત",
    explain: "કૃપા કરીને દરેક ગ્રહ, રાશિ અને દશાનો અર્થ સરળ શબ્દોમાં સમજાવો, જેથી મને સહેલાઈથી સમજાય.",
  },
  ml: {
    intro: {
      kundli: "നമസ്തേ, ഞാൻ എന്റെ ജന്മ കുണ്ഡലി ഉണ്ടാക്കി. ദയവായി ഇത് വിശകലനം ചെയ്യൂ:",
      matching:
        "നമസ്തേ, ഞങ്ങൾ ഞങ്ങളുടെ കുണ്ഡലികളുടെ പൊരുത്തം നോക്കി. ദയവായി ഇത് വിശകലനം ചെയ്യൂ:",
      horoscope: "നമസ്തേ, ഞാൻ ഇന്നത്തെ എന്റെ രാശിഫലം നോക്കി.",
      panchang: "നമസ്തേ, ഞാൻ ഇന്നത്തെ പഞ്ചാംഗം നോക്കി.",
      palmistry: "നമസ്തേ, ഞാൻ എന്റെ കൈരേഖ വായിപ്പിച്ചു. ദയവായി ഇത് വിശകലനം ചെയ്യൂ:",
      "face-reading":
        "നമസ്തേ, ഞാൻ എന്റെ മുഖം വായിപ്പിച്ചു. ദയവായി ഇത് വിശകലനം ചെയ്യൂ:",
    },
    closing: "ദയവായി ഇതിനെക്കുറിച്ച് കുറച്ചുകൂടി വിശദമായി മാർഗനിർദ്ദേശം തരൂ.",
    name: "പേര്", dob: "ജനന തീയതി", time: "സമയം", place: "സ്ഥലം",
    lagna: "ലഗ്നം", moonSign: "ചന്ദ്ര രാശി", nakshatra: "നക്ഷത്രം", pada: "പാദം",
    dasha: "നിലവിലെ ദശ", dashaAntar: "അന്തർദശ", planets: "ഗ്രഹ സ്ഥിതി",
    house: "ഭാവം", retrograde: "വക്രം",
    boy: "വരൻ", girl: "വധു", worry: "എന്റെ ആശങ്ക", score: "പൊരുത്ത സ്കോർ", doshas: "ദോഷങ്ങൾ",
    guna: "ഗുണ പൊരുത്തം",
    sign: "രാശി", date: "തീയതി", focus: "ഇന്നത്തെ മാർഗനിർദ്ദേശം",
    luckyColour: "ഭാഗ്യ നിറം", luckyNumber: "ഭാഗ്യ സംഖ്യ", affirmation: "ഇന്നത്തെ പോസിറ്റീവ് ചിന്ത",
    tithi: "തിഥി", rahuKaal: "രാഹു കാലം", shubhMuhurat: "ശുഭ മുഹൂർത്തം", sunset: "സൂര്യാസ്തമയം",
    paksha: "പക്ഷം", yoga: "യോഗം", karan: "കരണം", sunrise: "സൂര്യോദയം",
    hand: "കൈ", gender: "ലിംഗം", scores: "സ്കോറുകൾ",
    lines: "പ്രധാന രേഖകൾ", lifeLine: "ജീവിത രേഖ", headLine: "തല രേഖ",
    heartLine: "ഹൃദയ രേഖ", fateLine: "ഭാഗ്യ രേഖ", freeUpay: "പരിഹാരം",
    title: "തലക്കെട്ട്", insight: "വിശകലനം", hook: "പ്രധാന കാര്യം",
    explain: "ദയവായി ഓരോ ഗ്രഹത്തിന്റെയും രാശിയുടെയും ദശയുടെയും അർത്ഥം ലളിതമായ വാക്കുകളിൽ വിശദീകരിക്കൂ, എനിക്ക് എളുപ്പത്തിൽ മനസ്സിലാകാൻ.",
  },
};

const CHIP_LABELS: Record<ChatLang, Record<ChatContextTool, string>> = {
  hi: {
    kundli: "कुंडली से",
    matching: "मिलान से",
    horoscope: "राशिफल से",
    panchang: "पंचांग से",
    palmistry: "हस्तरेखा से",
    "face-reading": "फेस रीडिंग से",
    other: "पिछले पेज से",
  },
  hinglish: {
    kundli: "Kundli se",
    matching: "Matching se",
    horoscope: "Rashifal se",
    panchang: "Panchang se",
    palmistry: "Hastrekha se",
    "face-reading": "Face Reading se",
    other: "Pichhle page se",
  },
  en: {
    kundli: "From Kundli",
    matching: "From Matching",
    horoscope: "From Horoscope",
    panchang: "From Panchang",
    palmistry: "From Palmistry",
    "face-reading": "From Face Reading",
    other: "From previous page",
  },
  te: {
    kundli: "కుండలి నుండి",
    matching: "మిలనం నుండి",
    horoscope: "రాశిఫలం నుండి",
    panchang: "పంచాంగం నుండి",
    palmistry: "హస్తరేఖ నుండి",
    "face-reading": "ముఖ పఠనం నుండి",
    other: "గత పేజీ నుండి",
  },
  ta: {
    kundli: "ஜாதகத்திலிருந்து",
    matching: "பொருத்தத்திலிருந்து",
    horoscope: "ராசிபலனிலிருந்து",
    panchang: "பஞ்சாங்கத்திலிருந்து",
    palmistry: "கைரேகையிலிருந்து",
    "face-reading": "முகப் பலனிலிருந்து",
    other: "முந்தைய பக்கத்திலிருந்து",
  },
  kn: {
    kundli: "ಕುಂಡಲಿಯಿಂದ",
    matching: "ಹೊಂದಾಣಿಕೆಯಿಂದ",
    horoscope: "ರಾಶಿಫಲದಿಂದ",
    panchang: "ಪಂಚಾಂಗದಿಂದ",
    palmistry: "ಹಸ್ತರೇಖೆಯಿಂದ",
    "face-reading": "ಮುಖ ಓದುವಿಕೆಯಿಂದ",
    other: "ಹಿಂದಿನ ಪುಟದಿಂದ",
  },
  bn: {
    kundli: "কুণ্ডলী থেকে",
    matching: "মিলন থেকে",
    horoscope: "রাশিফল থেকে",
    panchang: "পঞ্জিকা থেকে",
    palmistry: "হস্তরেখা থেকে",
    "face-reading": "ফেস রিডিং থেকে",
    other: "আগের পৃষ্ঠা থেকে",
  },
  mr: {
    kundli: "कुंडलीतून",
    matching: "मिलनातून",
    horoscope: "राशिभविष्यातून",
    panchang: "पंचांगातून",
    palmistry: "हस्तरेषेतून",
    "face-reading": "फेस रीडिंगमधून",
    other: "मागील पानावरून",
  },
  gu: {
    kundli: "કુંડળીમાંથી",
    matching: "મિલનમાંથી",
    horoscope: "રાશિફળમાંથી",
    panchang: "પંચાંગમાંથી",
    palmistry: "હસ્તરેખામાંથી",
    "face-reading": "ફેસ રીડિંગમાંથી",
    other: "પાછલા પેજમાંથી",
  },
  ml: {
    kundli: "കുണ്ഡലിയിൽ നിന്ന്",
    matching: "പൊരുത്തത്തിൽ നിന്ന്",
    horoscope: "രാശിഫലത്തിൽ നിന്ന്",
    panchang: "പഞ്ചാംഗത്തിൽ നിന്ന്",
    palmistry: "കൈരേഖയിൽ നിന്ന്",
    "face-reading": "മുഖം വായനയിൽ നിന്ന്",
    other: "മുൻ പേജിൽ നിന്ന്",
  },
};

export function chatContextChipLabel(
  tool: ChatContextTool,
  lang: string | null | undefined,
): string {
  return CHIP_LABELS[resolveChatLang(lang)][tool] ?? CHIP_LABELS.en[tool];
}

// ---------------------------------------------------------------------------
// Helpers — keep only real, non-empty values.
// ---------------------------------------------------------------------------

function text(value: unknown): string | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : null;
  }
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function formatDegree(value: number | string | undefined): string | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? `${value.toFixed(2)}°` : null;
  }
  return text(value);
}

/** Planet / rashi names arrive as plain strings from the APIs; accept a
 *  { name } object too, because KundliClient historically handled both. */
function displayName(value: unknown): string | null {
  if (typeof value === "string") return text(value);
  if (value && typeof value === "object" && "name" in value) {
    return text((value as { name?: unknown }).name);
  }
  return null;
}

// ---------------------------------------------------------------------------
// Summary builders — one per tool, all through buildChatSummary.
// Returns "" when there is nothing real to say; callers must not save or
// navigate with an empty summary.
// ---------------------------------------------------------------------------

function buildKundliSummary(data: KundliSummaryInput, l: Labels): string {
  const lines: string[] = [l.intro.kundli, ""];
  let hasContent = false;
  // Worry pehle — user ki chinta hi chat ka context hai, chart baad me.
  const worry = text(data.worry);
  if (worry) {
    hasContent = true;
    lines.push(`${l.worry}: ${worry}`);
  }
  const birth: string[] = [];
  const name = text(data.name);
  if (name) birth.push(`${l.name}: ${name}`);
  const dob = text(data.dob);
  if (dob) birth.push(`${l.dob}: ${dob}`);
  const time = text(data.time);
  if (time) birth.push(`${l.time}: ${time}`);
  const place = text(data.place);
  if (place) birth.push(`${l.place}: ${place}`);
  if (birth.length > 0) {
    hasContent = true;
    lines.push(birth.join(" | "));
  }

  const lagna = text(data.lagna);
  if (lagna) {
    hasContent = true;
    const degree = formatDegree(data.lagnaDegree);
    lines.push(`${l.lagna}: ${lagna}${degree ? ` (${degree})` : ""}`);
  }
  const moonSign = text(data.moonSign);
  if (moonSign) {
    hasContent = true;
    lines.push(`${l.moonSign}: ${moonSign}`);
  }
  const nakshatra = text(data.nakshatra);
  if (nakshatra) {
    hasContent = true;
    const pada = text(data.nakshatraPada);
    lines.push(`${l.nakshatra}: ${nakshatra}${pada ? `, ${l.pada} ${pada}` : ""}`);
  }
  const dashaMaha = text(data.dashaMaha);
  if (dashaMaha) {
    hasContent = true;
    const until = text(data.dashaMahaUntil);
    lines.push(`${l.dasha}: ${dashaMaha}${until ? ` (${until})` : ""}`);
  }
  const dashaAntar = text(data.dashaAntar);
  if (dashaAntar) {
    hasContent = true;
    lines.push(`${l.dashaAntar}: ${dashaAntar}`);
  }

  const planets = (data.planets ?? [])
    .map((p) => {
      const planet = displayName(p.planet);
      if (!planet) return null;
      const parts: string[] = [];
      const rashi = displayName(p.rashi);
      if (rashi) parts.push(rashi);
      const house = text(p.house);
      if (house) parts.push(`${l.house} ${house}`);
      const degree = formatDegree(p.degree);
      if (degree) parts.push(degree);
      const base = parts.length > 0 ? `${planet} — ${parts.join(", ")}` : planet;
      return p.retrograde ? `${base} (${l.retrograde})` : base;
    })
    .filter((line): line is string => line !== null);
  if (planets.length > 0) {
    hasContent = true;
    lines.push("", `${l.planets}:`);
    lines.push(...planets);
  }

  if (!hasContent) return "";
  lines.push("", l.closing, "", l.explain);
  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}

function buildMatchingSummary(data: MatchingSummaryInput, l: Labels): string {
  const lines: string[] = [l.intro.matching, ""];
  // Worry pehle — user ki chinta hi chat ka context hai, score baad me.
  const worry = text(data.worry);
  if (worry) lines.push(`${l.worry}: ${worry}`);
  const people: string[] = [];
  const boy = text(data.boyName);
  if (boy) {
    const dob = text(data.boyDob);
    const rashi = text(data.boyRashi);
    const nak = text(data.boyNakshatra);
    people.push(
      `${l.boy}: ${boy}${dob ? ` (${dob})` : ""}${rashi ? ` — ${rashi}` : ""}${nak ? `, ${nak}` : ""}`,
    );
  }
  const girl = text(data.girlName);
  if (girl) {
    const dob = text(data.girlDob);
    const rashi = text(data.girlRashi);
    const nak = text(data.girlNakshatra);
    people.push(
      `${l.girl}: ${girl}${dob ? ` (${dob})` : ""}${rashi ? ` — ${rashi}` : ""}${nak ? `, ${nak}` : ""}`,
    );
  }
  lines.push(...people);

  const score = typeof data.totalScore === "number" && Number.isFinite(data.totalScore)
    ? data.totalScore
    : null;
  if (score !== null) {
    const label = text(data.label);
    lines.push(`${l.score}: ${score}/36${label ? ` (${label})` : ""}`);
  }
  const details = (data.details ?? []).filter(
    (d) => d && text(d.name) && Number.isFinite(d.score) && Number.isFinite(d.max),
  );
  if (details.length > 0) {
    lines.push(
      `${l.guna}: ${details.map((d) => `${text(d.name)} ${d.score}/${d.max}`).join(", ")}`,
    );
  }
  const doshaNotes = (data.doshaNotes ?? []).map((n) => text(n)).filter((n): n is string => n !== null);
  if (doshaNotes.length > 0) {
    lines.push(`${l.doshas}:`);
    lines.push(...doshaNotes);
  }

  lines.push("", l.closing);
  const body = lines.slice(2, -2).join("\n").trim();
  return body ? lines.join("\n").replace(/\n{3,}/g, "\n\n") : "";
}

function buildHoroscopeSummary(data: HoroscopeSummaryInput, l: Labels): string {
  const lines: string[] = [l.intro.horoscope, ""];
  // Worry pehle — user ki chinta hi chat ka context hai.
  const worry = text(data.worry);
  if (worry) lines.push(`${l.worry}: ${worry}`);
  const sign = text(data.sign);
  if (sign) lines.push(`${l.sign}: ${sign}`);
  const date = text(data.date);
  if (date) lines.push(`${l.date}: ${date}`);
  const focus = text(data.focus);
  if (focus) lines.push(`${l.focus}: ${focus}`);
  const colour = text(data.luckyColour);
  if (colour) lines.push(`${l.luckyColour}: ${colour}`);
  const luckyNumber = text(data.luckyNumber);
  if (luckyNumber) lines.push(`${l.luckyNumber}: ${luckyNumber}`);
  const affirmation = text(data.affirmation);
  if (affirmation) lines.push(`${l.affirmation}: ${affirmation}`);

  lines.push("", l.closing);
  const body = lines.slice(2, -2).join("\n").trim();
  return body ? lines.join("\n").replace(/\n{3,}/g, "\n\n") : "";
}

function buildPanchangSummary(data: PanchangSummaryInput, l: Labels): string {
  const lines: string[] = [l.intro.panchang, ""];
  // Worry pehle — user ki chinta hi chat ka context hai.
  const worry = text(data.worry);
  if (worry) lines.push(`${l.worry}: ${worry}`);
  const date = text(data.date);
  if (date) lines.push(`${l.date}: ${date}`);
  const tithi = text(data.tithi);
  if (tithi) {
    const paksha = text(data.paksha);
    lines.push(`${l.tithi}: ${tithi}${paksha ? ` (${paksha})` : ""}`);
  }
  const nakshatra = text(data.nakshatra);
  if (nakshatra) lines.push(`${l.nakshatra}: ${nakshatra}`);
  const yoga = text(data.yoga);
  if (yoga) lines.push(`${l.yoga}: ${yoga}`);
  const karan = text(data.karan);
  if (karan) lines.push(`${l.karan}: ${karan}`);
  const sunrise = text(data.sunrise);
  if (sunrise) lines.push(`${l.sunrise}: ${sunrise}`);
  const rahu = text(data.rahuKaal);
  if (rahu) lines.push(`${l.rahuKaal}: ${rahu}`);
  const shubh = text(data.shubhMuhurat);
  if (shubh) lines.push(`${l.shubhMuhurat}: ${shubh}`);
  const sunset = text(data.sunset);
  if (sunset) lines.push(`${l.sunset}: ${sunset}`);

  lines.push("", l.closing);
  const body = lines.slice(2, -2).join("\n").trim();
  return body ? lines.join("\n").replace(/\n{3,}/g, "\n\n") : "";
}

function buildPalmistrySummary(data: PalmistrySummaryInput, l: Labels): string {
  const lines: string[] = [l.intro.palmistry, ""];
  // Worry pehle — user ki chinta hi chat ka context hai.
  const worry = text(data.worry);
  if (worry) lines.push(`${l.worry}: ${worry}`);
  const hand = text(data.hand);
  if (hand) lines.push(`${l.hand}: ${hand}`);
  const gender = text(data.gender);
  if (gender) lines.push(`${l.gender}: ${gender}`);

  const scores = data.scores ?? {};
  const scoreParts: string[] = [];
  const career = text(scores.career);
  if (career) scoreParts.push(`Career ${career}`);
  const love = text(scores.love);
  if (love) scoreParts.push(`Love ${love}`);
  const health = text(scores.health);
  if (health) scoreParts.push(`Health ${health}`);
  const luck = text(scores.luck);
  if (luck) scoreParts.push(`Luck ${luck}`);
  if (scoreParts.length > 0) lines.push(`${l.scores}: ${scoreParts.join(", ")}`);

  const palmLines = data.lines ?? {};
  const lineRows: Array<[string, string | undefined]> = [
    [l.lifeLine, palmLines.life],
    [l.headLine, palmLines.head],
    [l.heartLine, palmLines.heart],
    [l.fateLine, palmLines.fate],
  ];
  const present = lineRows
    .map(([label, value]) => {
      const v = text(value);
      return v ? `${label}: ${v}` : null;
    })
    .filter((row): row is string => row !== null);
  if (present.length > 0) {
    lines.push(`${l.lines}:`);
    lines.push(...present);
  }

  const upay = text(data.freeUpay);
  if (upay) lines.push(`${l.freeUpay}: ${upay}`);

  lines.push("", l.closing);
  const body = lines.slice(2, -2).join("\n").trim();
  return body ? lines.join("\n").replace(/\n{3,}/g, "\n\n") : "";
}

function buildFaceReadingSummary(data: FaceReadingSummaryInput, l: Labels): string {
  const lines: string[] = [l.intro["face-reading"], ""];
  // Worry pehle — user ki chinta hi chat ka context hai.
  const worry = text(data.worry);
  if (worry) lines.push(`${l.worry}: ${worry}`);
  const title = text(data.title);
  if (title) lines.push(`${l.title}: ${title}`);
  const insight = text(data.insight);
  if (insight) lines.push(`${l.insight}: ${insight}`);
  const hook = text(data.hook);
  if (hook) lines.push(`${l.hook}: ${hook}`);

  lines.push("", l.closing);
  const body = lines.slice(2, -2).join("\n").trim();
  return body ? lines.join("\n").replace(/\n{3,}/g, "\n\n") : "";
}

/**
 * Build the chat prefill text for a tool result. `data` carries only the
 * fields that tool actually returned; missing fields are omitted, never
 * guessed. Returns "" when there is nothing real to prefill.
 */
export function buildChatSummary(
  tool: ChatToolId,
  data: ChatSummaryInput,
  lang: string | null | undefined,
): string {
  const labels = LABELS[resolveChatLang(lang)];
  switch (tool) {
    case "kundli":
      return buildKundliSummary(data as KundliSummaryInput, labels);
    case "matching":
      return buildMatchingSummary(data as MatchingSummaryInput, labels);
    case "horoscope":
      return buildHoroscopeSummary(data as HoroscopeSummaryInput, labels);
    case "panchang":
      return buildPanchangSummary(data as PanchangSummaryInput, labels);
    case "palmistry":
      return buildPalmistrySummary(data as PalmistrySummaryInput, labels);
    case "face-reading":
      return buildFaceReadingSummary(data as FaceReadingSummaryInput, labels);
    default:
      return "";
  }
}

// ---------------------------------------------------------------------------
// sessionStorage handoff — one key, validated on read, never throws.
// ---------------------------------------------------------------------------

function storage(): Storage | null {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return null;
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/** Save a prefill for the chat page. No-op when the text is empty. */
export function saveChatContext(
  tool: ChatToolId,
  summaryText: string,
  lang: string | null | undefined,
): void {
  const textValue = text(summaryText);
  if (!textValue) return;
  const store = storage();
  if (!store) return;
  try {
    const context: ChatContext = {
      version: CHAT_CONTEXT_VERSION,
      tool,
      lang: resolveChatLang(lang),
      text: textValue,
      savedAt: Date.now(),
    };
    store.setItem(CHAT_CONTEXT_KEY, JSON.stringify(context));
  } catch {
    // Storage full / unavailable (private mode): chat still works, the
    // user just types their question. Never crash the tool page for this.
  }
}

/**
 * Read the stored context, or null when there is none / it is malformed /
 * from another version. Does NOT delete it — the chat page keeps it until
 * the user clears the chip or sends the message, so a refresh in the same
 * tab can still prefill it.
 */
export function readChatContext(): ChatContext | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(CHAT_CONTEXT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const candidate = parsed as Partial<ChatContext>;
    const tool = candidate.tool;
    const validTool =
      tool === "kundli" ||
      tool === "matching" ||
      tool === "horoscope" ||
      tool === "panchang" ||
      tool === "palmistry" ||
      tool === "face-reading" ||
      tool === "other";
    if (candidate.version !== CHAT_CONTEXT_VERSION || !validTool) return null;
    const value = text(candidate.text);
    if (!value) return null;
    return {
      version: CHAT_CONTEXT_VERSION,
      tool: tool as ChatContextTool,
      lang: resolveChatLang(candidate.lang),
      text: value,
      savedAt: typeof candidate.savedAt === "number" ? candidate.savedAt : 0,
    };
  } catch {
    return null;
  }
}

export function clearChatContext(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(CHAT_CONTEXT_KEY);
  } catch {
    // Ignore — absence of storage is already handled by readChatContext.
  }
}
