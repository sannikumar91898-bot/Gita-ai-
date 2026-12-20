// lib/daily-dated.ts — Dated Daily Rashifal (31 din: 8 Dec 2026 – 7 Jan 2027).
// Sitemap 11,312 → ~15,042 ka aakhri cluster: /{lang}/daily-dated/YYYY-MM-DD/<sign>
// (10 locales x 31 din x 12 signs = 3,720 sign pages + 10 index pages).
// Ye /{lang}/daily/<sign> (aaj ka rashifal, ek page per sign) se alag hai —
// usko chheda nahi gaya; ye dated route uske saath rehta hai. Alag prefix
// /daily-dated/ isliye hai taaki pichli baar wala Next.js dynamic slug clash
// (monthSlug !== sign) dobara na ho — /daily/[sign] se koi takraav nahi.
// Content GitaTalk ka apna hai (en + hi me poora; baaki 8 locale me naam
// + facts usi bhasha me, guidance English fallback — period pages wala
// pattern). Tone: calm/hopeful — koi darr, dosh panic, exact-date promise,
// negative disclaimer ya fixed price nahi. Har din+sign ka text inputs se
// compose hota hai, sirf date badal ke copy nahi:
//   (a) rashi ke traits (tatva / swami grah),
//   (b) us din ki tithi + nakshatra + yoga — lib/panchang-calc.ts se real
//       compute hoti hai (astronomy-engine ephemeris, Lahiri ayanamsa),
//       andaze se likhi value nahi,
//   (c) us din ki Moon phase — code me compute hoti hai (synodic month
//       29.530588853 din, epoch new moon 6 Jan 2000 18:14 UTC),
//   (d) din ka theme rotation (dayIndex % 5) aur intention (dayIndex % 7).

import { computePanchang, WEEKDAY_NAMES_EN, WEEKDAY_NAMES_HI } from "./panchang-calc";

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
export type DailyDatedSign = { slug: string; hindiName: string };

export type DailyDatedContent = {
  /** Ek line — is din ka khaas focus, is rashi ke liye. */
  focus: string;
  /** 3 vakya — theme + intention + tithi/nakshatra/Moon phase ka shaant, hopeful margdarshan. */
  guidance: string;
  /** 1 vakya — swami grah + theme + intention se aasan, shaant upay. */
  remedy: string;
};

type DailyDatedContentLang = { en: DailyDatedContent; hi: DailyDatedContent };

export type DailyDatedDay = {
  slug: string; // "2026-12-08" ... "2027-01-07"
  dateStr: string; // "YYYY-MM-DD"
  dayIndex: number; // 0 ... 30
  weekday: number; // 0 = Sunday ... 6 = Saturday
  labelEn: string; // "Tuesday, 8 December 2026"
  labelHi: string; // "मंगलवार, 8 दिसंबर 2026"
};

const MONTH_NAMES_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_NAMES_HI = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

function buildDays(): DailyDatedDay[] {
  const days: DailyDatedDay[] = [];
  const startMs = Date.UTC(2026, 11, 8); // 8 Dec 2026
  for (let i = 0; i < 31; i++) {
    const ms = startMs + i * 24 * 60 * 60 * 1000;
    const d = new Date(ms);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const date = d.getUTCDate();
    const dateStr = `${y}-${String(m + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`;
    const weekday = d.getUTCDay();
    days.push({
      slug: dateStr,
      dateStr,
      dayIndex: i,
      weekday,
      labelEn: `${WEEKDAY_NAMES_EN[weekday]}, ${date} ${MONTH_NAMES_EN[m]} ${y}`,
      labelHi: `${WEEKDAY_NAMES_HI[weekday]}, ${date} ${MONTH_NAMES_HI[m]} ${y}`,
    });
  }
  return days;
}

/** 31 din — 8 Dec 2026 (Mangalvaar) se 7 Jan 2027 (Guruvaar) tak, lagatar. */
export const DAYS: DailyDatedDay[] = buildDays();

export function getDay(slug: string): DailyDatedDay | undefined {
  return DAYS.find((d) => d.slug === slug);
}

export function getDayByIndex(i: number): DailyDatedDay | undefined {
  return DAYS.find((d) => d.dayIndex === i);
}

export function prevDay(day: DailyDatedDay): DailyDatedDay | undefined {
  return getDayByIndex(day.dayIndex - 1);
}

export function nextDay(day: DailyDatedDay): DailyDatedDay | undefined {
  return getDayByIndex(day.dayIndex + 1);
}

// ---- Moon phase (real computation) ----
// Synodic month 29.530588853 din; epoch: new moon 6 Jan 2000 18:14 UTC.
export const MOON_PHASE_KEYS = [
  "new", "waxing-crescent", "first-quarter", "waxing-gibbous",
  "full", "waning-gibbous", "last-quarter", "waning-crescent",
] as const;
export type MoonPhaseKey = (typeof MOON_PHASE_KEYS)[number];

export type MoonPhase = { key: MoonPhaseKey; en: string; hi: string };

const MOON_PHASE_NAMES: Record<MoonPhaseKey, { en: string; hi: string }> = {
  new: { en: "New Moon", hi: "अमावस्या" },
  "waxing-crescent": { en: "Waxing Crescent", hi: "बढ़ता अर्धचंद्र" },
  "first-quarter": { en: "First Quarter", hi: "प्रथम चरण" },
  "waxing-gibbous": { en: "Waxing Gibbous", hi: "बढ़ता हुआ चाँद" },
  full: { en: "Full Moon", hi: "पूर्णिमा" },
  "waning-gibbous": { en: "Waning Gibbous", hi: "घटता हुआ चाँद" },
  "last-quarter": { en: "Last Quarter", hi: "अंतिम चरण" },
  "waning-crescent": { en: "Waning Crescent", hi: "घटता अर्धचंद्र" },
};

const NEW_MOON_EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
const SYNODIC_MONTH_DAYS = 29.530588853;

/** Kisi date ("YYYY-MM-DD", dopahar UTC) ki Moon phase. */
export function moonPhaseForDate(dateStr: string): MoonPhase {
  const noonMs = Date.parse(`${dateStr}T12:00:00Z`);
  const ageDays = (noonMs - NEW_MOON_EPOCH_MS) / 86_400_000;
  const cycle = ((ageDays % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;
  const idx = Math.floor((cycle / SYNODIC_MONTH_DAYS) * 8) % 8;
  const key = MOON_PHASE_KEYS[idx];
  return { key, ...MOON_PHASE_NAMES[key] };
}

// ---- Panchang (tithi / nakshatra / yoga) — lib/panchang-calc.ts reuse ----
// Har date ka panchang ek baar compute karke cache hota hai: 31 dates ke
// liye kul 31 computations, chahe 372 sign pages use karein. Sitemap
// generation DAYS se hoti hai — usme panchang compute nahi hota.
const panchangCache = new Map<string, ReturnType<typeof computePanchang>>();

function panchangFor(dateStr: string): ReturnType<typeof computePanchang> {
  const hit = panchangCache.get(dateStr);
  if (hit) return hit;
  const result = computePanchang({ date: dateStr });
  panchangCache.set(dateStr, result);
  return result;
}

export type DailyPanchangFact = {
  tithi: string;
  tithiHi: string;
  paksha: "Shukla" | "Krishna";
  pakshaHi: string;
  nakshatra: string;
  nakshatraHi: string;
  yoga: string;
};

const TITHI_HI: Record<string, string> = {
  Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया",
  Chaturthi: "चतुर्थी", Panchami: "पंचमी", Shashthi: "षष्ठी",
  Saptami: "सप्तमी", Ashtami: "अष्टमी", Navami: "नवमी",
  Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी",
  Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी",
  Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
};

const NAKSHATRA_HI: Record<string, string> = {
  Ashwini: "अश्विनी", Bharani: "भरणी", Krittika: "कृत्तिका",
  Rohini: "रोहिणी", Mrigashira: "मृगशिरा", Ardra: "आर्द्रा",
  Punarvasu: "पुनर्वसु", Pushya: "पुष्य", Ashlesha: "आश्लेषा",
  Magha: "मघा", "Purva Phalguni": "पूर्वाफाल्गुनी",
  "Uttara Phalguni": "उत्तराफाल्गुनी", Hasta: "हस्त", Chitra: "चित्रा",
  Swati: "स्वाति", Vishakha: "विशाखा", Anuradha: "अनुराधा",
  Jyeshtha: "ज्येष्ठा", Mula: "मूल", "Purva Ashadha": "पूर्वाषाढ़ा",
  "Uttara Ashadha": "उत्तराषाढ़ा", Shravana: "श्रवण", Dhanishta: "धनिष्ठा",
  Shatabhisha: "शतभिषा", "Purva Bhadrapada": "पूर्वभाद्रपदा",
  "Uttara Bhadrapada": "उत्तरभाद्रपदा", Revati: "रेवती",
};

/** Is din ke panchang facts — page par dikhane ke liye (tithi / nakshatra / yoga). */
export function panchangFactsFor(dateStr: string): DailyPanchangFact {
  const p = panchangFor(dateStr);
  return {
    tithi: p.tithi,
    tithiHi: TITHI_HI[p.tithi] ?? p.tithi,
    paksha: p.paksha,
    pakshaHi: p.pakshaHi,
    nakshatra: p.nakshatra,
    nakshatraHi: NAKSHATRA_HI[p.nakshatra] ?? p.nakshatra,
    yoga: p.yoga,
  };
}

// ---- Rashi traits (lib/seo-index-data.ts ke ZODIAC_SIGNS se liye gaye
// facts — tatva, swami grah, Hindi naam; yahan local copy isliye hai taaki
// ye lib standalone test me @/ alias ke bina bhi chale). ----
type SignTraits = {
  slug: string;
  hindiName: string;
  element: string;
  elementHi: string;
  planetKey: string; // Mars, Venus, Mercury, Moon, Sun, Jupiter, Saturn
  planetHi: string;
  traitEn: string; // rashi ki khaasiyat — focus me istemal hoti hai
  traitHi: string;
};

const SIGN_TRAITS: Record<string, SignTraits> = {
  aries: { slug: "aries", hindiName: "मेष", element: "Fire", elementHi: "अग्नि", planetKey: "Mars", planetHi: "मंगल", traitEn: "your courage to begin", traitHi: "शुरुआत करने का आपका साहस" },
  taurus: { slug: "taurus", hindiName: "वृषभ", element: "Earth", elementHi: "पृथ्वी", planetKey: "Venus", planetHi: "शुक्र", traitEn: "your steady patience", traitHi: "आपका स्थिर धैर्य" },
  gemini: { slug: "gemini", hindiName: "मिथुन", element: "Air", elementHi: "वायु", planetKey: "Mercury", planetHi: "बुध", traitEn: "your quick, curious mind", traitHi: "आपका तेज़, जिज्ञासु मन" },
  cancer: { slug: "cancer", hindiName: "कर्क", element: "Water", elementHi: "जल", planetKey: "Moon", planetHi: "चंद्रमा", traitEn: "your deep intuition", traitHi: "आपकी गहरी अंतर्ज्ञान" },
  leo: { slug: "leo", hindiName: "सिंह", element: "Fire", elementHi: "अग्नि", planetKey: "Sun", planetHi: "सूर्य", traitEn: "your warm leadership", traitHi: "आपका गर्मजोशी भरा नेतृत्व" },
  virgo: { slug: "virgo", hindiName: "कन्या", element: "Earth", elementHi: "पृथ्वी", planetKey: "Mercury", planetHi: "बुध", traitEn: "your eye for detail", traitHi: "बारीकी पर आपकी नज़र" },
  libra: { slug: "libra", hindiName: "तुला", element: "Air", elementHi: "वायु", planetKey: "Venus", planetHi: "शुक्र", traitEn: "your sense of fairness", traitHi: "आपकी निष्पक्षता की समझ" },
  scorpio: { slug: "scorpio", hindiName: "वृश्चिक", element: "Water", elementHi: "जल", planetKey: "Mars", planetHi: "मंगल", traitEn: "your deep focus", traitHi: "आपकी गहरी एकाग्रता" },
  sagittarius: { slug: "sagittarius", hindiName: "धनु", element: "Fire", elementHi: "अग्नि", planetKey: "Jupiter", planetHi: "गुरु", traitEn: "your hopeful curiosity", traitHi: "आपकी आशावादी जिज्ञासा" },
  capricorn: { slug: "capricorn", hindiName: "मकर", element: "Earth", elementHi: "पृथ्वी", planetKey: "Saturn", planetHi: "शनि", traitEn: "your patient building", traitHi: "आपका धैर्य से बनाना" },
  aquarius: { slug: "aquarius", hindiName: "कुंभ", element: "Air", elementHi: "वायु", planetKey: "Saturn", planetHi: "शनि", traitEn: "your fresh ideas", traitHi: "आपके नए विचार" },
  pisces: { slug: "pisces", hindiName: "मीन", element: "Water", elementHi: "जल", planetKey: "Jupiter", planetHi: "गुरु", traitEn: "your kind imagination", traitHi: "आपकी दयालु कल्पना" },
};

export function getSignTraits(slug: string): SignTraits | undefined {
  return SIGN_TRAITS[slug];
}

// ---- Din ke themes (dayIndex % 5) ----
type Theme = {
  key: string;
  nameEn: string;
  nameHi: string;
  focusEn: string;
  focusHi: string;
  guideEn: string;
  guideHi: string;
  remedyEn: string;
  remedyHi: string;
};

const THEMES: Theme[] = [
  {
    key: "begin",
    nameEn: "Begin well",
    nameHi: "अच्छी शुरुआत",
    focusEn: "A day to begin well",
    focusHi: "अच्छी शुरुआत का दिन",
    guideEn:
      "Today suits a clear beginning. Choose one small thing to start, and give it your first fresh hour.",
    guideHi:
      "आज साफ शुरुआत अच्छी रहती है। एक छोटी चीज़ चुनें जिसे शुरू करना है, और उसे अपना पहला ताज़ा घंटा दें।",
    remedyEn: "begin one small thing in the morning, before anything else",
    remedyHi: "सुबह सबसे पहले एक छोटी चीज़ शुरू करें",
  },
  {
    key: "steady",
    nameEn: "Steady work",
    nameHi: "स्थिर मेहनत",
    focusEn: "A day for steady work",
    focusHi: "स्थिर मेहनत का दिन",
    guideEn:
      "Today rewards steady, unhurried work. Do your main task first, then let the rest of the day follow its own pace.",
    guideHi:
      "आज स्थिर, बिना जल्दबाज़ी की मेहनत का फल मिलता है। अपना मुख्य काम पहले करें, फिर बाकी दिन को अपनी गति से चलने दें।",
    remedyEn: "finish your main task first, then take the rest slowly",
    remedyHi: "अपना मुख्य काम पहले पूरा करें, फिर बाकी धीरे-धीरे करें",
  },
  {
    key: "connect",
    nameEn: "Connect kindly",
    nameHi: "दयालु जुड़ाव",
    focusEn: "A day to connect kindly",
    focusHi: "दयालु जुड़ाव का दिन",
    guideEn:
      "Today is a good day for people. Listen once more than you speak, and say one kind word to someone who needs it.",
    guideHi:
      "आज लोगों से जुड़ने का अच्छा दिन है। बोलने से एक बार ज़्यादा सुनें, और जिसे ज़रूरत है उससे एक दयालु शब्द कहें।",
    remedyEn: "call or meet one person you have been meaning to talk to",
    remedyHi: "जिससे बात करनी थी, उस एक व्यक्ति को कॉल करें या मिलें",
  },
  {
    key: "tidy",
    nameEn: "Tidy & finish",
    nameHi: "सफाई और पूरा करना",
    focusEn: "A day to tidy and finish",
    focusHi: "सफाई और पूरा करने का दिन",
    guideEn:
      "Today is good for finishing. Pick one loose end, close it gently, and enjoy the clear space it leaves behind.",
    guideHi:
      "आज पूरा करने का अच्छा दिन है। एक अधूरा काम चुनें, उसे धीरे से पूरा करें, और उसके बाद की साफ जगह का आनंद लें।",
    remedyEn: "close one loose end before the evening",
    remedyHi: "शाम से पहले एक अधूरा काम पूरा करें",
  },
  {
    key: "rest",
    nameEn: "Rest & restore",
    nameHi: "आराम और ताज़गी",
    focusEn: "A day to rest and restore",
    focusHi: "आराम और ताज़गी का दिन",
    guideEn:
      "Today, rest is the work. Keep the evening light, sleep on time, and let tomorrow find you fresh.",
    guideHi:
      "आज आराम ही काम है। शाम हल्की रखें, समय पर सोएँ, और कल को ताज़ा पाएँ।",
    remedyEn: "keep the evening free and sleep on time",
    remedyHi: "शाम खाली रखें और समय पर सोएँ",
  },
];

// ---- 7 din ke intentions (dayIndex % 7) ----
// 5 themes x 7 intentions = 35 combinations; tithi / nakshatra / Moon
// phase har din badalte hain, isliye 31 dinon ka har focus / guidance /
// remedy phir bhi alag hota hai.
type Intention = {
  focusEn: string;
  focusHi: string;
  actionEn: string;
  actionHi: string;
  remedyEn: string;
  remedyHi: string;
};

const INTENTIONS: Intention[] = [
  {
    focusEn: "one clear conversation",
    focusHi: "एक साफ बातचीत",
    actionEn: "Have one clear conversation today — short, honest, and kind.",
    actionHi: "आज एक साफ बातचीत करें — छोटी, ईमानदार और दयालु।",
    remedyEn: "speak it once, calmly, and then let it rest",
    remedyHi: "उसे एक बार शांति से कहें, फिर छोड़ दें",
  },
  {
    focusEn: "a small saving habit",
    focusHi: "बचत की छोटी आदत",
    actionEn: "Set aside a little money today, and let the small habit grow.",
    actionHi: "आज थोड़ा पैसा अलग रखें, और छोटी आदत को बढ़ने दें।",
    remedyEn: "put a little aside today, without thinking about it twice",
    remedyHi: "आज थोड़ा अलग रखें, बिना दो बार सोचे",
  },
  {
    focusEn: "ten minutes of quiet in the morning",
    focusHi: "सुबह दस मिनट की शांति",
    actionEn: "Keep ten minutes of quiet this morning, before the phone and the noise.",
    actionHi: "आज सुबह फोन और शोर से पहले दस मिनट की शांति रखें।",
    remedyEn: "sit quietly for ten minutes in the morning, before touching your phone",
    remedyHi: "सुबह फोन छूने से पहले दस मिनट शांति से बैठें",
  },
  {
    focusEn: "one pending task",
    focusHi: "एक रुका हुआ काम",
    actionEn: "Finish one pending task today, and enjoy the lightness that follows.",
    actionHi: "आज एक रुका हुआ काम पूरा करें, और उसके बाद की हल्केपन का आनंद लें।",
    remedyEn: "finish that one pending task before the evening",
    remedyHi: "वह एक रुका हुआ काम शाम से पहले पूरा करें",
  },
  {
    focusEn: "a kind word for someone close",
    focusHi: "किसी अपने के लिए एक दयालु शब्द",
    actionEn: "Say one kind word to someone close today, and mean it — it costs nothing and stays with them.",
    actionHi: "आज किसी अपने से एक दयालु शब्द कहें, और दिल से कहें — इसमें कुछ खर्च नहीं होता और वह उनके साथ रहता है।",
    remedyEn: "say that kind word today, out loud",
    remedyHi: "वह दयालु शब्द आज ही ज़ोर से कहें",
  },
  {
    focusEn: "one page of something new to learn",
    focusHi: "कुछ नया सीखने का एक पन्ना",
    actionEn: "Learn one page of something new today, and let curiosity do the rest.",
    actionHi: "आज कुछ नया एक पन्ना सीखें, और बाकी जिज्ञासा पर छोड़ दें।",
    remedyEn: "read one page of something new tonight",
    remedyHi: "आज रात कुछ नया एक पन्ना पढ़ें",
  },
  {
    focusEn: "a short walk after dinner",
    focusHi: "रात के खाने के बाद छोटी सैर",
    actionEn: "Take a short walk after dinner today, and let the day settle before bed.",
    actionHi: "आज रात के खाने के बाद छोटी सैर करें, और सोने से पहले दिन को ठहरने दें।",
    remedyEn: "walk slowly after dinner, without your phone",
    remedyHi: "रात के खाने के बाद धीरे-धीरे टहलें, बिना फोन के",
  },
];

// ---- Moon phase ke margdarshan vakya ----
const MOON_GUIDANCE: Record<MoonPhaseKey, { en: string; hi: string }> = {
  new: {
    en: "The Moon is new today — a quiet day to begin something small, without hurry.",
    hi: "आज चंद्रमा नया है — बिना जल्दबाज़ी के कोई छोटी शुरुआत करने का शांत दिन है।",
  },
  "waxing-crescent": {
    en: "The Moon is growing today — a good day to keep a small habit going, one step at a time.",
    hi: "आज चंद्रमा बढ़ रहा है — एक छोटी आदत को एक-एक कदम करके जारी रखने का अच्छा दिन है।",
  },
  "first-quarter": {
    en: "The Moon is half-lit today — a steady day to keep going on what you started.",
    hi: "आज चंद्रमा आधा रोशन है — जो शुरू किया है उसे जारी रखने का स्थिर दिन है।",
  },
  "waxing-gibbous": {
    en: "The Moon is nearly full today — a good day to finish one thing well and notice how far it has come.",
    hi: "आज चंद्रमा लगभग पूरा है — एक काम को अच्छी तरह पूरा करने और यह देखने का अच्छा दिन है कि वह कितना आगे आया है।",
  },
  full: {
    en: "The Moon is full today — a bright day to pause, notice what is going well, and thank someone who helped.",
    hi: "आज चंद्रमा पूरा है — रुकने, यह देखने कि क्या अच्छा चल रहा है, और जिसने मदद की उसे धन्यवाद कहने का उज्ज्वल दिन है।",
  },
  "waning-gibbous": {
    en: "The Moon is past full today — a calm day to share what you have and let go of one small worry.",
    hi: "आज चंद्रमा पूर्णिमा से आगे है — जो है उसे बाँटने और एक छोटी चिंता को छोड़ने का शांत दिन है।",
  },
  "last-quarter": {
    en: "The Moon is half-lit and waning today — a quiet day to rest, review, and make space for what is next.",
    hi: "आज चंद्रमा आधा रोशन और घटता हुआ है — आराम करने, समीक्षा करने और आगे के लिए जगह बनाने का शांत दिन है।",
  },
  "waning-crescent": {
    en: "The Moon is fading toward new today — a gentle day to rest well and begin again slowly.",
    hi: "आज चंद्रमा नए की ओर घट रहा है — अच्छी तरह आराम करने और धीरे-धीरे फिर शुरू करने का नरम दिन है।",
  },
};

// ---- Swami grah se remedy (clause — theme + intention clause se judta hai) ----
const PLANET_REMEDY: Record<string, { en: string; hi: string }> = {
  Mars: {
    en: "Begin the morning with a short brisk walk and a glass of water",
    hi: "सुबह की शुरुआत छोटी तेज़ सैर और एक गिलास पानी से करें",
  },
  Venus: {
    en: "Keep one flower, or one clean and pleasant corner, at home",
    hi: "घर में एक फूल, या एक साफ और सुहावना कोना रखें",
  },
  Mercury: {
    en: "Write down three things you want to remember today",
    hi: "आज जो तीन बातें याद रखनी हैं, उन्हें लिख लें",
  },
  Moon: {
    en: "Drink a glass of water slowly before bed, and sleep on time",
    hi: "सोने से पहले धीरे-धीरे एक गिलास पानी पिएँ, और समय पर सोएँ",
  },
  Sun: {
    en: "Spend ten minutes in gentle morning sunlight",
    hi: "सुबह की हल्की धूप में दस मिनट बिताएँ",
  },
  Jupiter: {
    en: "Share one meal, or one kind word, with an elder",
    hi: "किसी बड़े के साथ एक बार का खाना, या एक दयालु शब्द बाँटें",
  },
  Saturn: {
    en: "Finish one small pending task before starting anything new",
    hi: "कुछ नया शुरू करने से पहले एक छोटा रुका हुआ काम पूरा करें",
  },
};

// ---- Din ke swami grah (vaar lord) — panchang ka sachcha tathya ----
// Ravivar Surya, Somvar Chandra, Mangalvar Mangal, Budhvar Budh,
// Guruvar Guru, Shukravar Shukra, Shanivar Shani. Guidance me rashi ke
// swami ke saath jodkar har rashi ka alag, tathya-based vakya banta hai.
const WEEKDAY_LORDS: { en: string; hi: string; planetKey: string }[] = [
  { en: "the Sun", hi: "सूर्य", planetKey: "Sun" },
  { en: "the Moon", hi: "चंद्रमा", planetKey: "Moon" },
  { en: "Mars", hi: "मंगल", planetKey: "Mars" },
  { en: "Mercury", hi: "बुध", planetKey: "Mercury" },
  { en: "Jupiter", hi: "गुरु", planetKey: "Jupiter" },
  { en: "Venus", hi: "शुक्र", planetKey: "Venus" },
  { en: "Saturn", hi: "शनि", planetKey: "Saturn" },
];

const SIGN_ORDER = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
];

/** Is din + rashi ka content (en/hi) — din ya rashi nahi mili to undefined. */
export function getDailyDatedContent(
  dateSlug: string,
  signSlug: string,
): DailyDatedContentLang | undefined {
  const day = getDay(dateSlug);
  const traits = getSignTraits(signSlug);
  if (!day || !traits) return undefined;
  // Issue #143 follow-up: theme/intention pehle sirf dayIndex se chunte
  // the — us din 12 rashiyon ki guidance lagbhag ek jaisi thi, sirf ek
  // trait phrase badalta tha. Ab dono me signIndex judta hai, isliye usi
  // din har rashi ka theme+intention combination alag hota hai
  // (theme % 5, intention % 7 step 3 — 12 rashiyon ke 12 alag jode).
  const signIndex = Math.max(SIGN_ORDER.indexOf(signSlug), 0);
  const theme = THEMES[(day.dayIndex + signIndex) % THEMES.length];
  const intention =
    INTENTIONS[(day.dayIndex + signIndex * 3) % INTENTIONS.length];
  const moon = moonPhaseForDate(day.dateStr);
  const moonGuide = MOON_GUIDANCE[moon.key];
  const facts = panchangFactsFor(day.dateStr);
  const planet = PLANET_REMEDY[traits.planetKey] ?? PLANET_REMEDY.Moon;
  const vaarLord = WEEKDAY_LORDS[day.weekday];
  const sameLord = vaarLord.planetKey === traits.planetKey;
  const lordLineEn = sameLord
    ? `Today is ruled by ${vaarLord.en}, who is also the lord of ${traits.slug.charAt(0).toUpperCase() + traits.slug.slice(1)} — a day that sits naturally with ${traits.traitEn}.`
    : `Today is ruled by ${vaarLord.en}, while ${traits.slug.charAt(0).toUpperCase() + traits.slug.slice(1)} is a ${traits.element} sign ruled by ${traits.planetKey === "Moon" ? "the Moon" : traits.planetKey === "Sun" ? "the Sun" : traits.planetKey} — let ${traits.traitEn} set the pace.`;
  const lordLineHi = sameLord
    ? `आज के दिन के स्वामी ${vaarLord.hi} हैं, जो ${traits.hindiName} राशि के भी स्वामी हैं — यह दिन ${traits.traitHi} के साथ स्वाभाविक रूप से जुड़ता है।`
    : `आज के दिन के स्वामी ${vaarLord.hi} हैं, जबकि ${traits.hindiName} ${traits.elementHi} तत्व की राशि है जिसके स्वामी ${traits.planetHi} हैं — ${traits.traitHi} को दिन की गति तय करने दें।`;
  return {
    en: {
      focus: `${theme.focusEn} — ${traits.traitEn}, with ${intention.focusEn}, on ${day.labelEn} (${facts.tithi}, ${facts.paksha} Paksha, ${facts.nakshatra} nakshatra).`,
      guidance: `${theme.guideEn} ${intention.actionEn} ${moonGuide.en} ${lordLineEn} Today the Moon is in ${facts.nakshatra} nakshatra and the tithi is ${facts.tithi} (${facts.paksha} Paksha) — a calm day to trust ${traits.traitEn}.`,
      remedy: `${planet.en} — ${theme.remedyEn} — and ${intention.remedyEn}.`,
    },
    hi: {
      focus: `${theme.focusHi} — ${traits.traitHi}, ${intention.focusHi} के साथ, ${day.labelHi} (${facts.tithiHi}, ${facts.pakshaHi}, ${facts.nakshatraHi} नक्षत्र)।`,
      guidance: `${theme.guideHi} ${intention.actionHi} ${moonGuide.hi} ${lordLineHi} आज चंद्रमा ${facts.nakshatraHi} नक्षत्र में है और तिथि ${facts.tithiHi} है (${facts.pakshaHi}) — ${traits.traitHi} पर भरोसा करने का शांत दिन है।`,
      remedy: `${planet.hi} — ${theme.remedyHi} — और ${intention.remedyHi}।`,
    },
  };
}

/** Index page ki ek clean FREE line — en + hi. */
export const DAILY_DATED_FREE_LINE: { en: string; hi: string } = {
  en: "Dated daily rashifal from 8 December 2026 to 7 January 2027 is completely FREE — pick a date and your sign to read that day's guidance.",
  hi: "8 दिसंबर 2026 से 7 जनवरी 2027 तक का तारीख वाला दैनिक राशिफल बिल्कुल FREE है — तारीख और अपनी राशि चुनें और उस दिन का मार्गदर्शन पढ़ें।",
};

export const DAILY_DATED_NAME: { en: string; hi: string } = {
  en: "Daily Horoscope",
  hi: "दैनिक राशिफल",
};

/** Sign page ka meta title — har din+sign alag (date label se). */
export function dailyDatedMetaTitle(
  day: DailyDatedDay,
  sign: DailyDatedSign,
  lang: string,
): string {
  if (lang === "hi") {
    return `${sign.hindiName} दैनिक राशिफल ${day.labelHi} | GitaTalk`;
  }
  const name = sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
  return `${name} Daily Horoscope ${day.labelEn} | GitaTalk`;
}

/** Sign page ka meta description — rashi ka us din ka focus, isliye har page alag. */
export function dailyDatedMetaDescription(
  day: DailyDatedDay,
  slug: string,
  lang: string,
): string {
  const content = getDailyDatedContent(day.slug, slug);
  const cl = lang === "hi" ? "hi" : "en";
  const focus = content?.[cl].focus ?? "";
  const suffix =
    cl === "hi"
      ? " GitaTalk पर इस दिन का मुफ्त दैनिक राशिफल — शांत, उम्मीद भरा मार्गदर्शन।"
      : " Free daily rashifal on GitaTalk — calm, hopeful guidance for this day.";
  return `${focus}${suffix}`;
}

/** Index page (/daily-dated) ka meta title. */
export function dailyDatedIndexMetaTitle(lang: string): string {
  return lang === "hi"
    ? "दैनिक राशिफल — 8 दिसंबर 2026 से 7 जनवरी 2027 | GitaTalk"
    : "Daily Horoscope — 8 December 2026 to 7 January 2027 | GitaTalk";
}

/** Index page (/daily-dated) ka meta description. */
export function dailyDatedIndexMetaDescription(lang: string): string {
  return lang === "hi"
    ? "8 दिसंबर 2026 से 7 जनवरी 2027 तक के सभी 31 दिनों का मुफ्त दैनिक राशिफल — सभी 12 राशियाँ। तारीख और अपनी राशि चुनें और शांत, उम्मीद भरा मार्गदर्शन पढ़ें।"
    : "Free daily horoscope for 8 December 2026 to 7 January 2027 — all 31 days, all 12 zodiac signs. Pick a date and your sign to read calm, hopeful guidance.";
}
