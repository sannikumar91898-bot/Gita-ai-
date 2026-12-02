// lib/kundli-i18n.ts
//
// Kundli terms in all 10 supported languages.
//
// SANNI's rule: "jo user choose kiya ho uski hi language me usko dikhe" —
// whatever language the user chose, EVERYTHING must show in that language.
// There is NO English fallback for planet / sign / nakshatra / dasha labels:
// every term is translated for all 10 locales below. The only English that
// ever appears next to a term is a light, simple aid in parentheses —
// e.g. Hindi "गुरु (Jupiter)", "मिथुन (Gemini)" — because the simple English
// word is what many users already recognise; the chosen language always
// comes first and is never replaced by English.
//
// Order of the English arrays MUST match vedic.ts (RASHIS, NAKSHATRAS) and
// the computed planet names (Sun, Moon, Mars, Mercury, Jupiter, Venus,
// Saturn, Rahu, Ketu). lib/kundli-i18n.test.ts cross-checks this.

export type KundliLang =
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

export const KUNDLI_LANGS: KundliLang[] = [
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

export function isKundliLang(value: unknown): value is KundliLang {
  return (
    typeof value === "string" &&
    (KUNDLI_LANGS as string[]).includes(value)
  );
}

/** Resolve a UI language code to a Kundli language. Codes outside the 10
 *  supported languages cannot come from the UI (Providers only offers the
 *  10); they fall back to the app's own default language, "en". */
export function resolveKundliLang(value: unknown): KundliLang {
  return isKundliLang(value) ? value : "en";
}

/* ------------------------------------------------------------------ */
/*  Rashis — 12, in vedic.ts RASHIS order                            */
/* ------------------------------------------------------------------ */

export const RASHI_EN = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
] as const;

export const RASHI_NAMES: Record<KundliLang, readonly string[]> = {
  en: RASHI_EN,
  hi: [
    "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या",
    "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन",
  ],
  hinglish: [
    "Mesha", "Vrishabha", "Mithun", "Karka", "Simha", "Kanya",
    "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena",
  ],
  te: [
    "మేషం", "వృషభం", "మిథునం", "కర్కాటకం", "సింహం", "కన్య",
    "తుల", "వృశ్చికం", "ధనుస్సు", "మకరం", "కుంభం", "మీనం",
  ],
  ta: [
    "மேஷம்", "ரிஷபம்", "மிதுனம்", "கடகம்", "சிம்மம்", "கன்னி",
    "துலாம்", "விருச்சிகம்", "தனுசு", "மகரம்", "கும்பம்", "மீனம்",
  ],
  kn: [
    "ಮೇಷ", "ವೃಷಭ", "ಮಿಥುನ", "ಕಟಕ", "ಸಿಂಹ", "ಕನ್ಯಾ",
    "ತುಲಾ", "ವೃಶ್ಚಿಕ", "ಧನು", "ಮಕರ", "ಕುಂಭ", "ಮೀನ",
  ],
  bn: [
    "মেষ", "বৃষ", "মিথুন", "কর্কট", "সিংহ", "কন্যা",
    "তুলা", "বৃশ্চিক", "ধনু", "মকর", "কুম্ভ", "মীন",
  ],
  mr: [
    "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या",
    "तूळ", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन",
  ],
  gu: [
    "મેષ", "વૃષભ", "મિથુન", "કર્ક", "સિંહ", "કન્યા",
    "તુલા", "વૃશ્ચિક", "ધનુ", "મકર", "કુંભ", "મીન",
  ],
  ml: [
    "മേടം", "ഇടവം", "മിഥുനം", "കർക്കിടകം", "ചിങ്ങം", "കന്നി",
    "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം", "കുംഭം", "മീനം",
  ],
};

/* ------------------------------------------------------------------ */
/*  Planets — 9                                                      */
/* ------------------------------------------------------------------ */

export const PLANET_EN = [
  "Sun",
  "Moon",
  "Mars",
  "Mercury",
  "Jupiter",
  "Venus",
  "Saturn",
  "Rahu",
  "Ketu",
] as const;

export const PLANET_NAMES: Record<KundliLang, Record<string, string>> = {
  en: {
    Sun: "Sun", Moon: "Moon", Mars: "Mars", Mercury: "Mercury",
    Jupiter: "Jupiter", Venus: "Venus", Saturn: "Saturn",
    Rahu: "Rahu", Ketu: "Ketu",
  },
  hi: {
    Sun: "सूर्य", Moon: "चंद्र", Mars: "मंगल", Mercury: "बुध",
    Jupiter: "गुरु", Venus: "शुक्र", Saturn: "शनि",
    Rahu: "राहु", Ketu: "केतु",
  },
  hinglish: {
    Sun: "Surya", Moon: "Chandra", Mars: "Mangal", Mercury: "Budh",
    Jupiter: "Guru", Venus: "Shukra", Saturn: "Shani",
    Rahu: "Rahu", Ketu: "Ketu",
  },
  te: {
    Sun: "సూర్యుడు", Moon: "చంద్రుడు", Mars: "కుజుడు", Mercury: "బుధుడు",
    Jupiter: "గురువు", Venus: "శుక్రుడు", Saturn: "శని",
    Rahu: "రాహువు", Ketu: "కేతువు",
  },
  ta: {
    Sun: "சூரியன்", Moon: "சந்திரன்", Mars: "செவ்வாய்", Mercury: "புதன்",
    Jupiter: "குரு", Venus: "சுக்கிரன்", Saturn: "சனி",
    Rahu: "ராகு", Ketu: "கேது",
  },
  kn: {
    Sun: "ಸೂರ್ಯ", Moon: "ಚಂದ್ರ", Mars: "ಮಂಗಳ", Mercury: "ಬುಧ",
    Jupiter: "ಗುರು", Venus: "ಶುಕ್ರ", Saturn: "ಶನಿ",
    Rahu: "ರಾಹು", Ketu: "ಕೇತು",
  },
  bn: {
    Sun: "সূর্য", Moon: "চন্দ্র", Mars: "মঙ্গল", Mercury: "বুধ",
    Jupiter: "বৃহস্পতি", Venus: "শুক্র", Saturn: "শনি",
    Rahu: "রাহু", Ketu: "কেতু",
  },
  mr: {
    Sun: "सूर्य", Moon: "चंद्र", Mars: "मंगळ", Mercury: "बुध",
    Jupiter: "गुरु", Venus: "शुक्र", Saturn: "शनि",
    Rahu: "राहु", Ketu: "केतु",
  },
  gu: {
    Sun: "સૂર્ય", Moon: "ચંદ્ર", Mars: "મંગળ", Mercury: "બુધ",
    Jupiter: "ગુરુ", Venus: "શુક્ર", Saturn: "શનિ",
    Rahu: "રાહુ", Ketu: "કેતુ",
  },
  ml: {
    Sun: "സൂര്യൻ", Moon: "ചന്ദ്രൻ", Mars: "ചൊവ്വ", Mercury: "ബുധൻ",
    Jupiter: "വ്യാഴം", Venus: "ശുക്രൻ", Saturn: "ശനി",
    Rahu: "രാഹു", Ketu: "കേതു",
  },
};

/* ------------------------------------------------------------------ */
/*  Nakshatras — 27, in vedic.ts NAKSHATRAS order                   */
/* ------------------------------------------------------------------ */

export const NAKSHATRA_EN = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni",
  "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha",
  "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha",
  "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada",
  "Uttara Bhadrapada", "Revati",
] as const;

export const NAKSHATRA_NAMES: Record<KundliLang, readonly string[]> = {
  en: NAKSHATRA_EN,
  hi: [
    "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा",
    "पुनर्वसु", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी",
    "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाति", "विशाखा",
    "अनुराधा", "ज्येष्ठा", "मूल", "पूर्वाषाढ़ा", "उत्तराषाढ़ा",
    "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वा भाद्रपदा",
    "उत्तरा भाद्रपदा", "रेवती",
  ],
  hinglish: [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
    "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni",
    "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha",
    "Anuradha", "Jyeshtha", "Mula", "Purvashadha", "Uttarashadha",
    "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada",
    "Uttara Bhadrapada", "Revati",
  ],
  te: [
    "అశ్విని", "భరణి", "కృత్తిక", "రోహిణి", "మృగశిర", "ఆర్ద్ర",
    "పునర్వసు", "పుష్యమి", "ఆశ్లేష", "మఖ", "పూర్వ ఫల్గుని",
    "ఉత్తర ఫల్గుని", "హస్త", "చిత్త", "స్వాతి", "విశాఖ",
    "అనూరాధ", "జ్యేష్ఠ", "మూల", "పూర్వాషాఢ", "ఉత్తరాషాఢ",
    "శ్రవణ", "ధనిష్ఠ", "శతభిష", "పూర్వాభాద్ర", "ఉత్తరాభాద్ర", "రేవతి",
  ],
  ta: [
    "அஸ்வினி", "பரணி", "கார்த்திகை", "ரோகிணி", "மிருகசீரிஷம்",
    "திருவாதிரை", "புனர்பூசம்", "பூசம்", "ஆயில்யம்", "மகம்",
    "பூரம்", "உத்திரம்", "அஸ்தம்", "சித்திரை", "சுவாதி", "விசாகம்",
    "அனுஷம்", "கேட்டை", "மூலம்", "பூராடம்", "உத்திராடம்",
    "திருவோணம்", "அவிட்டம்", "சதயம்", "பூரட்டாதி", "உத்திரட்டாதி",
    "ரேவதி",
  ],
  kn: [
    "ಅಶ್ವಿನಿ", "ಭರಣಿ", "ಕೃತ್ತಿಕಾ", "ರೋಹಿಣಿ", "ಮೃಗಶಿರಾ", "ಆರ್ದ್ರಾ",
    "ಪುನರ್ವಸು", "ಪುಷ್ಯ", "ಆಶ್ಲೇಷಾ", "ಮಘಾ", "ಪೂರ್ವ ಫಲ್ಗುಣಿ",
    "ಉತ್ತರ ಫಲ್ಗುಣಿ", "ಹಸ್ತ", "ಚಿತ್ರಾ", "ಸ್ವಾತಿ", "ವಿಶಾಖಾ",
    "ಅನುರಾಧಾ", "ಜ್ಯೇಷ್ಠಾ", "ಮೂಲಾ", "ಪೂರ್ವಾಷಾಢಾ", "ಉತ್ತರಾಷಾಢಾ",
    "ಶ್ರವಣ", "ಧನಿಷ್ಠಾ", "ಶತಭಿಷಾ", "ಪೂರ್ವ ಭಾದ್ರಪದ",
    "ಉತ್ತರ ಭಾದ್ರಪದ", "ರೇವತಿ",
  ],
  bn: [
    "অশ্বিনী", "ভরণী", "কৃত্তিকা", "রোহিণী", "মৃগশিরা", "আর্দ্রা",
    "পুনর্বসু", "পুষ্যা", "অশ্লেষা", "মঘা", "পূর্ব ফাল্গুনী",
    "উত্তর ফাল্গুনী", "হস্তা", "চিত্রা", "স্বাতি", "বিশাখা",
    "অনুরাধা", "জ্যেষ্ঠা", "মূলা", "পূর্বাষাঢ়া", "উত্তরাষাঢ়া",
    "শ্রবণা", "ধনিষ্ঠা", "শতভিষা", "পূর্ব ভাদ্রপদ",
    "উত্তর ভাদ্রপদ", "রেবতী",
  ],
  mr: [
    "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा",
    "पुनर्वसु", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी",
    "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाती", "विशाखा",
    "अनुराधा", "ज्येष्ठा", "मूळ", "पूर्वाषाढा", "उत्तराषाढा",
    "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वा भाद्रपदा",
    "उत्तरा भाद्रपदा", "रेवती",
  ],
  gu: [
    "અશ્વિની", "ભરણી", "કૃત્તિકા", "રોહિણી", "મૃગશિરા", "આર્દ્રા",
    "પુનર્વસુ", "પુષ્ય", "આશ્લેષા", "મઘા", "પૂર્વ ફાલ્ગુની",
    "ઉત્તર ફાલ્ગુની", "હસ્ત", "ચિત્રા", "સ્વાતિ", "વિશાખા",
    "અનુરાધા", "જ્યેષ્ઠા", "મૂળ", "પૂર્વાષાઢા", "ઉત્તરાષાઢા",
    "શ્રવણ", "ધનિષ્ઠા", "શતભિષા", "પૂર્વ ભાદ્રપદ",
    "ઉત્તર ભાદ્રપદ", "રેવતી",
  ],
  ml: [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം",
    "ഉത്രം", "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം",
    "അനിഴം", "തൃക്കേട്ട", "മൂലം", "പൂരാടം", "ഉത്രാടം",
    "തിരുവോണം", "അവിട്ടം", "ചതയം", "പൂരുരുട്ടാതി",
    "ഉത്രട്ടാതി", "രേവതി",
  ],
};

/* ------------------------------------------------------------------ */
/*  Guna Milan kootas — 8 (matching only)                            */
/* ------------------------------------------------------------------ */

export const KOOTA_EN = [
  "Varna",
  "Vashya",
  "Tara",
  "Yoni",
  "Graha Maitri",
  "Gana",
  "Bhakoot",
  "Nadi",
] as const;

export const KOOTA_NAMES: Record<KundliLang, readonly string[]> = {
  en: KOOTA_EN,
  hi: ["वर्ण", "वश्य", "तारा", "योनि", "ग्रह मैत्री", "गण", "भकूट", "नाड़ी"],
  hinglish: KOOTA_EN,
  te: ["వర్ణ", "వశ్య", "తార", "యోని", "గ్రహ మైత్రి", "గణ", "భకూట", "నాడి"],
  ta: ["வர்ணம்", "வஸ்யம்", "தாரா", "யோனி", "கிரக மைத்ரி", "கணம்", "பகூடம்", "நாடி"],
  kn: ["ವರ್ಣ", "ವಶ್ಯ", "ತಾರಾ", "ಯೋನಿ", "ಗ್ರಹ ಮೈತ್ರಿ", "ಗಣ", "ಭಕೂಟ", "ನಾಡಿ"],
  bn: ["বর্ণ", "বশ্য", "তারা", "যোনি", "গ্রহ মৈত্রী", "গণ", "ভকূট", "নাড়ী"],
  mr: ["वर्ण", "वश्य", "तारा", "योनि", "ग्रह मैत्री", "गण", "भकूट", "नाडी"],
  gu: ["વર્ણ", "વશ્ય", "તારા", "યોનિ", "ગ્રહ મૈત્રી", "ગણ", "ભકૂટ", "નાડી"],
  ml: ["വർണ്ണം", "വശ്യം", "താര", "യോനി", "ഗ്രഹ മൈത്രി", "ഗണം", "ഭകൂടം", "നാടി"],
};

/** Localize a Guna Milan koota by its English name ("Varna" → "वर्ण"). */
export function localizeKoota(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  const idx = findIndex(KOOTA_EN, englishName);
  if (idx === -1) return englishName; // unknown name: pass through, never guess
  return KOOTA_NAMES[lang][idx];
}

/** Koota in display form (same displayTerm rule as planets/rashis). */
export function displayKoota(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  return displayTerm(localizeKoota(englishName, lang), englishName, lang);
}

/* ------------------------------------------------------------------ */
/*  Lookup helpers                                                   */
/* ------------------------------------------------------------------ */

function findIndex(names: readonly string[], value: string): number {
  const needle = value.trim().toLowerCase();
  if (!needle) return -1;
  return names.findIndex((n) => n.toLowerCase() === needle);
}

/** Localize a rashi by its English canonical name ("Gemini" → "मिथुन"). */
export function localizeRashi(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  const idx = findIndex(RASHI_EN, englishName);
  if (idx === -1) return englishName; // unknown name: pass through, never guess
  return RASHI_NAMES[lang][idx];
}

/** Localize a planet by its English canonical name ("Jupiter" → "गुरु"). */
export function localizePlanet(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  const key = PLANET_EN.find(
    (p) => p.toLowerCase() === englishName.trim().toLowerCase(),
  );
  if (!key) return englishName; // unknown name: pass through, never guess
  return PLANET_NAMES[lang][key];
}

/** Dasha lords are planet names — same table. */
export const localizeDashaLord = localizePlanet;

/** Localize a nakshatra by its English canonical name. */
export function localizeNakshatra(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  const idx = findIndex(NAKSHATRA_EN, englishName);
  if (idx === -1) return englishName; // unknown name: pass through, never guess
  return NAKSHATRA_NAMES[lang][idx];
}

/* ------------------------------------------------------------------ */
/*  Display form — chosen language first, light English aid in ()    */
/* ------------------------------------------------------------------ */

/**
 * Display a Kundli term in the user's language, with the simple English
 * term in parentheses as a light aid — e.g. hi: "गुरु (Jupiter)",
 * te: "మిథునం (Gemini)", hinglish: "Guru (Jupiter)". For "en" (or when
 * the localized term already equals the English one) no parenthesis is
 * added. The chosen language is never replaced by English.
 */
export function displayTerm(
  localized: string,
  english: string,
  lang: KundliLang,
): string {
  if (!localized) return english || "";
  if (!english) return localized;
  if (lang === "en") return localized;
  if (localized === english) return localized;
  return `${localized} (${english})`;
}

/** Rashi in display form: "मिथुन (Gemini)" for hi, "Gemini" for en. */
export function displayRashi(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  return displayTerm(localizeRashi(englishName, lang), englishName, lang);
}

/** Planet in display form: "गुरु (Jupiter)" for hi, "Jupiter" for en. */
export function displayPlanet(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  return displayTerm(localizePlanet(englishName, lang), englishName, lang);
}

/** Nakshatra in display form: "पूर्वाषाढ़ा (Purva Ashadha)" for hi. */
export function displayNakshatra(
  englishName: string | null | undefined,
  lang: KundliLang,
): string {
  if (!englishName) return "";
  return displayTerm(localizeNakshatra(englishName, lang), englishName, lang);
}
