// lib/pair-title-meta.ts — Matching sign-pair pages ka title/meta
// (78 pairs x 10 locales = 780 title + description).
// Templates: workspace/gita-ai-seo-templates-2026-12-08/matching-templates.md
// (8 Dec 2026) + build_templates.py — SANNI ne "Laga do" kaha (9 Dec 2026).
//
// Design (repo pattern — lib/yearly-faqs.ts jaisa, self-contained, @/ alias nahi):
// - SIGN_NAMES / ELEMENT_NAMES yahan copy hain (lib/seo-index-data.ts se,
//   wahi values) taaki standalone tsc test bina Next ke chale.
// - Title me "| GitaTalk" suffix NAHI hota — app/layout.tsx ka title
//   template "%s | GitaTalk" use ek baar jodta hai. Pehle pairMetaTitle
//   "| GitaTalk" wala title deta tha, isliye live title
//   "… | GitaTalk | GitaTalk" banta tha (diagnosis 9 Dec 2026).
// - Description: class-line ka aakhri "." / "।" sirf non-en locales me
//   hataya jata hai — en template me {CLASS} ke baad koi punctuation nahi
//   hai (class-line ka "." hi sentence khatm karta hai), baaki locale ke
//   templates me {CLASS} ke baad "." / "।" hai. Bina strip ke ".." / "।।"
//   ban jata hai — md ke bhare hue examples me ye bug hai, code me fix hai.
// - Tone calm/hopeful; koi fixed price nahi, koi darr/dosh panic nahi,
//   koi negative disclaimer nahi, koi exact-date promise nahi.

export const PAIR_LOCALES = [
  "en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml",
] as const;
export type PairLocale = (typeof PAIR_LOCALES)[number];

const SIGN_NAMES: Record<string, Record<string, string>> = {
  aries: { en: "Aries", hi: "मेष", hinglish: "Mesh", te: "మేషం", ta: "மேஷம்", kn: "ಮೇಷ", bn: "মেষ", mr: "मेष", gu: "મેષ", ml: "മേടം" },
  taurus: { en: "Taurus", hi: "वृषभ", hinglish: "Vrishabh", te: "వృషభం", ta: "ரிஷபம்", kn: "ವೃಷಭ", bn: "বৃষ", mr: "वृषभ", gu: "વૃષભ", ml: "ഇടവം" },
  gemini: { en: "Gemini", hi: "मिथुन", hinglish: "Mithun", te: "మిథునం", ta: "மிதுனம்", kn: "ಮಿಥುನ", bn: "মিথুন", mr: "मिथुन", gu: "મિથુન", ml: "മിഥുനം" },
  cancer: { en: "Cancer", hi: "कर्क", hinglish: "Kark", te: "కర్కాటకం", ta: "கடகம்", kn: "ಕಟಕ", bn: "কর্কট", mr: "कर्क", gu: "કર્ક", ml: "കർക്കടകം" },
  leo: { en: "Leo", hi: "सिंह", hinglish: "Singh", te: "సింహం", ta: "சிம்மம்", kn: "ಸಿಂಹ", bn: "সিংহ", mr: "सिंह", gu: "સિંહ", ml: "ചിങ്ങം" },
  virgo: { en: "Virgo", hi: "कन्या", hinglish: "Kanya", te: "కన్య", ta: "கன்னி", kn: "ಕನ್ಯಾ", bn: "কন্যা", mr: "कन्या", gu: "કન્યા", ml: "കന്നി" },
  libra: { en: "Libra", hi: "तुला", hinglish: "Tula", te: "తుల", ta: "துலாம்", kn: "ತುಲಾ", bn: "তুলা", mr: "तूळ", gu: "તુલા", ml: "തുലാം" },
  scorpio: { en: "Scorpio", hi: "वृश्चिक", hinglish: "Vrishchik", te: "వృశ్చికం", ta: "விருச்சிகம்", kn: "ವೃಶ್ಚಿಕ", bn: "বৃশ্চিক", mr: "वृश्चिक", gu: "વૃશ્ચિક", ml: "വൃശ്ചികം" },
  sagittarius: { en: "Sagittarius", hi: "धनु", hinglish: "Dhanu", te: "ధనుస్సు", ta: "தனுசு", kn: "ಧನು", bn: "ধনু", mr: "धनु", gu: "ધનુ", ml: "ധനു" },
  capricorn: { en: "Capricorn", hi: "मकर", hinglish: "Makar", te: "మకరం", ta: "மகரம்", kn: "ಮಕರ", bn: "মকর", mr: "मकर", gu: "મકર", ml: "മകരം" },
  aquarius: { en: "Aquarius", hi: "कुंभ", hinglish: "Kumbh", te: "కుంభం", ta: "கும்பம்", kn: "ಕುಂಭ", bn: "কুম্ভ", mr: "कुंभ", gu: "કુંભ", ml: "കുംഭം" },
  pisces: { en: "Pisces", hi: "मीन", hinglish: "Meen", te: "మీనం", ta: "மீனம்", kn: "ಮೀನ", bn: "মীন", mr: "मीन", gu: "મીન", ml: "മീനം" },
};

const ELEMENT_NAMES: Record<string, Record<string, string>> = {
  Fire: { en: "Fire", hi: "अग्नि", hinglish: "Agni", te: "అగ్ని", ta: "நெருப்பு", kn: "ಅಗ್ನಿ", bn: "অগ্নি", mr: "अग्नी", gu: "અગ્નિ", ml: "അഗ്നി" },
  Earth: { en: "Earth", hi: "पृथ्वी", hinglish: "Prithvi", te: "భూమి", ta: "நிலம்", kn: "ಭೂಮಿ", bn: "পৃথিবী", mr: "पृथ्वी", gu: "પૃથ્વી", ml: "ഭൂമി" },
  Air: { en: "Air", hi: "वायु", hinglish: "Vayu", te: "వాయువు", ta: "காற்று", kn: "ವಾಯು", bn: "বায়ু", mr: "वायू", gu: "વાયુ", ml: "വായു" },
  Water: { en: "Water", hi: "जल", hinglish: "Jal", te: "నీరు", ta: "நீர்", kn: "ನೀರು", bn: "জল", mr: "जल", gu: "જળ", ml: "ജലം" },
};

const ELEMENT: Record<string, string> = {
  aries: "Fire", taurus: "Earth", gemini: "Air", cancer: "Water",
  leo: "Fire", virgo: "Earth", libra: "Air", scorpio: "Water",
  sagittarius: "Fire", capricorn: "Earth", aquarius: "Air", pisces: "Water",
};

export type PairClass = "natural" | "complementary" | "steady" | "passionate";

/** Do rashiyon ke elements se pair ki class — templates §2 ke hisaab se. */
export function pairClass(s1: string, s2: string): PairClass {
  const e1 = ELEMENT[s1];
  const e2 = ELEMENT[s2];
  if (!e1 || !e2) return "steady";
  if (e1 === e2) return "natural";
  if ((e1 === "Fire" && e2 === "Air") || (e1 === "Air" && e2 === "Fire")) return "complementary";
  if ((e1 === "Earth" && e2 === "Water") || (e1 === "Water" && e2 === "Earth")) return "complementary";
  if ((e1 === "Fire" && e2 === "Water") || (e1 === "Water" && e2 === "Fire")) return "passionate";
  return "steady";
}

const MATCH_TITLE: Record<string, string> = {
  en: "{S1} & {S2} Kundli Matching Free | GitaTalk",
  hi: "{S1} और {S2} कुंडली मिलान FREE | GitaTalk",
  hinglish: "{S1} aur {S2} Kundli Milan Free | GitaTalk",
  te: "{S1} – {S2} జాతక పొంతన ఉచితం | GitaTalk",
  ta: "{S1} – {S2} ஜாதக பொருத்தம் இலவசம் | GitaTalk",
  kn: "{S1} – {S2} ಜಾತಕ ಹೊಂದಾಣಿಕೆ ಉಚಿತ | GitaTalk",
  bn: "{S1} ও {S2} কুণ্ডলী মিলন ফ্রি | GitaTalk",
  mr: "{S1} आणि {S2} कुंडली मिलन मोफत | GitaTalk",
  gu: "{S1} અને {S2} કુંડળી મેળ મફત | GitaTalk",
  ml: "{S1} – {S2} ജാതക പൊരുത്തം സൗജന്യം | GitaTalk",
};

const MATCH_DESC: Record<string, string> = {
  en: "Free {S1} & {S2} kundli matching — {CLASS} Gun milan, strengths & growth areas, calmly. First matching free.",
  hi: "{S1} और {S2} का मुफ्त कुंडली मिलान — {CLASS}। गुण मिलान, खूबियाँ और साथ में क्या बेहतर करना है, शांति से जानें। पहली मिलान फ्री है।",
  hinglish: "{S1} aur {S2} ka free kundli milan — {CLASS}. Gun milan, strengths aur saath me kya behtar karna hai, shaanti se jaanein. Pehli milan free hai.",
  te: "{S1} మరియు {S2} ఉచిత జాతక పొంతన — {CLASS}. గుణ మిలన్, బలాలు, కలిసి ఏం మెరుగుపరచాలో శాంతంగా తెలుసుకోండి. మొదటి పొంతన ఉచితం.",
  ta: "{S1} மற்றும் {S2} இலவச ஜாதக பொருத்தம் — {CLASS}. குண பொருத்தம், பலங்கள், சேர்ந்து எதை மேம்படுத்தலாம் என்பதை அமைதியாக அறியுங்கள். முதல் பொருத்தம் இலவசம்.",
  kn: "{S1} ಮತ್ತು {S2} ಉಚಿತ ಜಾತಕ ಹೊಂದಾಣಿಕೆ — {CLASS}. ಗುಣ ಮಿಲನ, ಸಾಮರ್ಥ್ಯಗಳು, ಒಟ್ಟಿಗೆ ಏನು ಸುಧಾರಿಸಬಹುದು ಎಂಬುದನ್ನು ಶಾಂತವಾಗಿ ತಿಳಿಯಿರಿ. ಮೊದಲ ಹೊಂದಾಣಿಕೆ ಉಚಿತ.",
  bn: "{S1} ও {S2}-এর ফ্রি কুণ্ডলী মিলন — {CLASS}। গুণ মিলন, শক্তি ও একসাথে কী ভালো করা যায়, শান্তভাবে জানুন। প্রথম মিলন ফ্রি।",
  mr: "{S1} आणि {S2} यांचे मोफत कुंडली मिलन — {CLASS}। गुण मिलन, बलस्थाने व एकत्र काय सुधारायचे ते शांतपणे जाणून घ्या. पहिले मिलन मोफत आहे.",
  gu: "{S1} અને {S2}નું મફત કુંડળી મેળ — {CLASS}। ગુણ મિલન, શક્તિઓ અને સાથે શું સુધારવું તે શાંતિથી જાણો. પ્રથમ મેળ મફત છે.",
  ml: "{S1} -ന്റെയും {S2} -ന്റെയും സൗജന്യ ജാതക പൊരുത്തം — {CLASS}. ഗുണമിലനം, ശക്തികൾ, ഒരുമിച്ച് എന്ത് മെച്ചപ്പെടുത്താം എന്ന് ശാന്തമായി അറിയൂ. ആദ്യ പൊരുത്തം സൗജന്യമാണ്.",
};

// Class-line — har class x har locale. {E} = shared element (natural),
// {E1}/{E2} = dono ke elements.
const CLASS_LINE: Record<PairClass, Record<string, string>> = {
  natural: {
    en: "Two {E} signs — easy understanding.",
    hi: "दोनों {E} तत्व — एक-दूसरे को आसानी से समझते हैं।",
    hinglish: "Dono {E} tatva — ek dusre ko aasani se samajhte hain.",
    te: "రెండూ {E} తత్వాలు — ఒకరినొకరు సులభంగా అర్థం చేసుకుంటారు.",
    ta: "இரண்டும் {E} தத்துவம் — ஒருவரை ஒருவர் எளிதாக புரிந்துகொள்கிறீர்கள்.",
    kn: "ಎರಡೂ {E} ತತ್ವಗಳು — ಒಬ್ಬರನ್ನೊಬ್ಬರು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೀರಿ.",
    bn: "দুটোই {E} তত্ত্ব — একে অপরকে সহজে বোঝেন।",
    mr: "दोन्ही {E} तत्व — एकमेकांना सहज समजून घेता.",
    gu: "બંને {E} તત્વ — એકબીજાને સરળતાથી સમજો છો.",
    ml: "രണ്ടും {E} തത്വം — പരസ്പരം എളുപ്പത്തിൽ മനസ്സിലാക്കുന്നു.",
  },
  complementary: {
    en: "{E1} and {E2} balance each other.",
    hi: "{E1} और {E2} एक-दूसरे को संतुलन देते हैं।",
    hinglish: "{E1} aur {E2} ek dusre ko balance dete hain.",
    te: "{E1} మరియు {E2} ఒకరికొకరు సమతుల్యం ఇస్తాయి.",
    ta: "{E1} மற்றும் {E2} ஒருவருக்கொருவர் சமநிலை தருகின்றன.",
    kn: "{E1} ಮತ್ತು {E2} ಒಬ್ಬರಿಗೊಬ್ಬರು ಸಮತೋಲನ ನೀಡುತ್ತವೆ.",
    bn: "{E1} ও {E2} একে অপরকে ভারসাম্য দেয়।",
    mr: "{E1} आणि {E2} एकमेकांना समतोल देतात.",
    gu: "{E1} અને {E2} એકબીજાને સંતુલન આપે છે.",
    ml: "{E1} ഉം {E2} ഉം പരസ്പരം സന്തുലിതമാക്കുന്നു.",
  },
  steady: {
    en: "Different pace — patience makes it strong.",
    hi: "गति अलग, बंधन स्थिर — धैर्य इसे और मज़बूत बनाता है।",
    hinglish: "Gati alag, bandhan steady — dhairya ise aur mazboot banata hai.",
    te: "వేగం వేరు, బంధం స్థిరం — ఓర్పు దీన్ని మరింత బలపరుస్తుంది.",
    ta: "வேகம் வேறு, பிணைப்பு நிலையானது — பொறுமை அதை வலுப்படுத்தும்.",
    kn: "ವೇಗ ಬೇರೆ, ಬಾಂಧವ್ಯ ಸ್ಥಿರ — ತಾಳ್ಮೆ ಅದನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.",
    bn: "গতি আলাদা, বন্ধন স্থির — ধৈর্য একে আরও মজবুত করে।",
    mr: "गती वेगळी, नाते स्थिर — संयम ते अधिक मजबूत करतो.",
    gu: "ગતિ અલગ, બંધન સ્થિર — ધીરજ તેને વધુ મજબૂત બનાવે છે.",
    ml: "വേഗം വ്യത്യസ്തം, ബന്ധം സ്ഥിരം — ക്ഷമ അത് കൂടുതൽ ശക്തമാക്കുന്നു.",
  },
  passionate: {
    en: "Strong feelings — calm talks keep it warm.",
    hi: "दोनों तरफ गहरी भावनाएँ — शांत बातचीत इसे मधुर रखती है।",
    hinglish: "Dono taraf gehri feelings — shaant baatcheet ise madhur rakhti hai.",
    te: "ఇరువైపులా లోతైన భావాలు — ప్రశాంతమైన మాటలు దీన్ని మధురంగా ఉంచుతాయి.",
    ta: "இரு பக்கமும் ஆழமான உணர்வுகள் — அமைதியான பேச்சு அதை இனிமையாக வைக்கும்.",
    kn: "ಎರಡೂ ಕಡೆ ಆಳವಾದ ಭಾವನೆಗಳು — ಶಾಂತ ಮಾತುಗಳು ಅದನ್ನು ಮಧುರವಾಗಿಡುತ್ತವೆ.",
    bn: "দুই পক্ষেই গভীর অনুভূতি — শান্ত কথাবার্তা একে মধুর রাখে।",
    mr: "दोन्ही बाजूंनी खोल भावना — शांत संवाद ते गोड ठेवतो.",
    gu: "બંને તરફ ઊંડી લાગણીઓ — શાંત વાતચીત તેને મધુર રાખે છે.",
    ml: "രണ്ടുവശത്തും ആഴമായ വികാരങ്ങൾ — ശാന്തമായ സംഭാഷണം അത് മധുരമായി നിലനിർത്തുന്നു.",
  },
};

function safeLoc(lang: string): string {
  return (PAIR_LOCALES as readonly string[]).includes(lang) ? lang : "en";
}

function signName(slug: string, loc: string): string {
  const names = SIGN_NAMES[slug];
  if (names) return names[loc] ?? names.en;
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

function classLine(cls: PairClass, loc: string, s1: string, s2: string): string {
  const e1 = ELEMENT_NAMES[ELEMENT[s1]]?.[loc] ?? ELEMENT[s1] ?? "";
  const e2 = ELEMENT_NAMES[ELEMENT[s2]]?.[loc] ?? ELEMENT[s2] ?? "";
  return CLASS_LINE[cls][loc]
    .replace("{E}", e1)
    .replace("{E1}", e1)
    .replace("{E2}", e2);
}

/** Title ke aakhri "| GitaTalk" / "— GitaTalk" ko hatana — layout template ek baar jodta hai. */
export function withoutBrandSuffix(title: string): string {
  return title.replace(/\s*[|—-]\s*GitaTalk\s*$/, "");
}

/**
 * Ek pair ka title + description — 78 pairs x 10 locales = 780.
 * Title me brand suffix NAHI hota (layout template "%s | GitaTalk" ek baar jodta hai),
 * isliye final rendered title me "| GitaTalk" exactly ek baar aata hai.
 */
export function matchingPairMeta(
  s1: string,
  s2: string,
  lang: string,
): { title: string; description: string } {
  const loc = safeLoc(lang);
  const cls = pairClass(s1, s2);
  const s1n = signName(s1, loc);
  const s2n = signName(s2, loc);
  const title = withoutBrandSuffix(
    (MATCH_TITLE[loc] ?? MATCH_TITLE.en).replace("{S1}", s1n).replace("{S2}", s2n),
  );
  // en: class-line ka "." hi sentence khatm karta hai (template me {CLASS}
  // ke baad punctuation nahi). Baaki locale: template me {CLASS} ke baad
  // "." / "।" hai, isliye class-line ka aakhri punctuation hatao.
  const raw = classLine(cls, loc, s1, s2);
  const clsText = loc === "en" ? raw : raw.replace(/[.!।]+$/, "");
  const description = (MATCH_DESC[loc] ?? MATCH_DESC.en)
    .replace("{S1}", s1n)
    .replace("{S2}", s2n)
    .replace("{CLASS}", clsText);
  return { title, description };
}
