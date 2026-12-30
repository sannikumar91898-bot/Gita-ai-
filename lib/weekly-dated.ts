// lib/weekly-dated.ts — Dated Weekly Rashifal 2026 (52 hafte).
// Sitemap 992 → 15,000 ka sabse bada cluster: /{lang}/weekly/2026-wNN/<sign>
// (10 locales x 52 weeks x 12 signs = 6,240 sign pages + 10 index pages).
// Ye /{lang}/weekly/<sign> (current week, static per-sign content) se alag
// hai — usko chheda nahi gaya; ye dated route uske saath rehta hai.
// Content GitaTalk ka apna hai — sab 10 locale me poora usi bhasha me
// (te/ta/kn/bn/mr/gu/ml ka data lib/weekly-monthly-local.ts me hai,
// English fallback nahi). Tone: calm/hopeful — koi darr, dosh panic, exact-date promise,
// negative disclaimer ya fixed price nahi. Har week+sign ka text inputs se
// compose hota hai, sirf date badal ke copy nahi:
//   (a) rashi ke traits (tatva / swami grah),
//   (b) us hafte ki Moon phase — code me compute hoti hai (synodic month
//       29.530588853 din, epoch new moon 6 Jan 2000 18:14 UTC), andaze se
//       likhi date nahi,
//   (c) hafte ka theme rotation (week % 4: start/plan, build, review, rest),
//   (d) swami grah se remedy.
// Theme (4) x intention (13) ka combination har hafte alag hota hai
// (4 aur 13 coprime hain, isliye 52 hafton me koi repeat nahi), isliye
// har sign ke 52 focus / guidance / remedy genuinely distinct hain.

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
import { LOCAL, LOCAL_LANGS, isLocalLang, localSignName, type LocalLang } from "./weekly-monthly-local";

export type WeeklyDatedSign = { slug: string; hindiName: string };
export type WeeklyContentLang = "en" | "hi" | "hinglish" | LocalLang;
const SIGN_ORDER = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];

/** Rashi ke Roman (Hinglish) naam — yearly-title-meta.ts wali hi spelling,
 *  taaki "makar rashi january 2027" jaisi search se title match kare. */
export const SIGN_ROMAN_NAMES: Record<string, string> = {
  aries: "Mesh", taurus: "Vrishabh", gemini: "Mithun", cancer: "Kark",
  leo: "Singh", virgo: "Kanya", libra: "Tula", scorpio: "Vrishchik",
  sagittarius: "Dhanu", capricorn: "Makar", aquarius: "Kumbh", pisces: "Meen",
};


export type WeeklyDatedContent = {
  /** Ek line — is hafte ka khaas focus, is rashi ke liye. */
  focus: string;
  /** 3 vakya — theme + intention + Moon phase ka shaant, hopeful margdarshan. */
  guidance: string;
  /** 1 vakya — swami grah + theme + intention se aasan, shaant upay. */
  remedy: string;
};

type WeeklyDatedContentLang = Record<WeeklyContentLang, WeeklyDatedContent>;

export type WeeklyDatedWeek = {
  slug: string; // "2026-w01" ... "2027-w52"
  year: number;
  weekNumber: number; // 1 ... 52
  startDate: string; // Monday, "YYYY-MM-DD"
  endDate: string; // Sunday, "YYYY-MM-DD"
  labelEn: string; // "29 December 2025 – 4 January 2026"
  labelHi: string; // "29 दिसंबर 2025 – 4 जनवरी 2026"
};

const MONTH_NAMES_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_NAMES_HI = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

function isoDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function weekLabel(startMs: number, endMs: number, lang: "en" | "hi"): string {
  const s = new Date(startMs);
  const e = new Date(endMs);
  const names = lang === "hi" ? MONTH_NAMES_HI : MONTH_NAMES_EN;
  const sMonth = names[s.getUTCMonth()];
  const eMonth = names[e.getUTCMonth()];
  const year = s.getUTCFullYear();
  if (s.getUTCMonth() === e.getUTCMonth()) {
    return `${s.getUTCDate()} – ${e.getUTCDate()} ${sMonth} ${year}`;
  }
  return `${s.getUTCDate()} ${sMonth} ${year} – ${e.getUTCDate()} ${eMonth} ${e.getUTCFullYear()}`;
}

function buildWeeks(): WeeklyDatedWeek[] {
  // 2026 W01 Somvaar 29 Dec 2025; 2027 W01 Somvaar 28 Dec 2026
  // (1 Jan 2027 Shukravaar hai) — beech me koi gap nahi, naya hafta
  // 28 Dec 2026 – 3 Jan 2027 se fresh rehta hai.
  const years: [number, number][] = [
    [2026, Date.UTC(2025, 11, 29)],
    [2027, Date.UTC(2026, 11, 28)],
  ];
  const weeks: WeeklyDatedWeek[] = [];
  for (const [year, firstMonday] of years) {
   for (let n = 1; n <= 52; n++) {
    const startMs = firstMonday + (n - 1) * 7 * 24 * 60 * 60 * 1000;
    const endMs = startMs + 6 * 24 * 60 * 60 * 1000;
    const slug = `${year}-w${String(n).padStart(2, "0")}`;
    weeks.push({
      slug,
      year,
      weekNumber: n,
      startDate: isoDate(startMs),
      endDate: isoDate(endMs),
      labelEn: weekLabel(startMs, endMs, "en"),
      labelHi: weekLabel(startMs, endMs, "hi"),
    });
   }
  }
  return weeks;
}

/** 2026 + 2027 ke 104 hafte — Somvaar-start, bina gap ke lagatar. */
export const WEEKS: WeeklyDatedWeek[] = buildWeeks();

export function getWeek(slug: string): WeeklyDatedWeek | undefined {
  return WEEKS.find((w) => w.slug === slug);
}

export function prevWeek(week: WeeklyDatedWeek): WeeklyDatedWeek | undefined {
  const i = WEEKS.findIndex((w) => w.slug === week.slug);
  return i > 0 ? WEEKS[i - 1] : undefined;
}

export function nextWeek(week: WeeklyDatedWeek): WeeklyDatedWeek | undefined {
  const i = WEEKS.findIndex((w) => w.slug === week.slug);
  return i >= 0 && i < WEEKS.length - 1 ? WEEKS[i + 1] : undefined;
}

/** Aaj (ya di gayi date) wala hafta — freshness ke liye current week. */
export function currentWeek(date = new Date()): WeeklyDatedWeek | undefined {
  const iso = date.toISOString().slice(0, 10);
  return WEEKS.find((w) => iso >= w.startDate && iso <= w.endDate);
}

// ---- Moon phase (real computation) ----
// Synodic month 29.530588853 din; epoch: new moon 6 Jan 2000 18:14 UTC.
// Hafte ke beech wale din (Budhvaar, start + 2 din) ki phase nikali jati
// hai — phase ek fact hai, prediction nahi.
export const MOON_PHASE_KEYS = [
  "new", "waxing-crescent", "first-quarter", "waxing-gibbous",
  "full", "waning-gibbous", "last-quarter", "waning-crescent",
] as const;
export type MoonPhaseKey = (typeof MOON_PHASE_KEYS)[number];

export type MoonPhase = { key: MoonPhaseKey; en: string; hi: string; hinglish: string };

const MOON_PHASE_NAMES: Record<MoonPhaseKey, { en: string; hi: string; hinglish: string }> = {
  new: { en: "New Moon", hi: "अमावस्या", hinglish: "Amavasya" },
  "waxing-crescent": { en: "Waxing Crescent", hi: "बढ़ता अर्धचंद्र", hinglish: "Badhta Ardhachandra" },
  "first-quarter": { en: "First Quarter", hi: "प्रथम चरण", hinglish: "Pehla Charan" },
  "waxing-gibbous": { en: "Waxing Gibbous", hi: "बढ़ता हुआ चाँद", hinglish: "Badhta Hua Chaand" },
  full: { en: "Full Moon", hi: "पूर्णिमा", hinglish: "Purnima" },
  "waning-gibbous": { en: "Waning Gibbous", hi: "घटता हुआ चाँद", hinglish: "Ghatta Hua Chaand" },
  "last-quarter": { en: "Last Quarter", hi: "अंतिम चरण", hinglish: "Aakhri Charan" },
  "waning-crescent": { en: "Waning Crescent", hi: "घटता अर्धचंद्र", hinglish: "Ghatta Ardhachandra" },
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

/** Hafte ki Moon phase — Budhvaar (start + 2 din) ki phase. */
export function moonPhaseForWeek(week: WeeklyDatedWeek): MoonPhase {
  const startMs = Date.parse(`${week.startDate}T00:00:00Z`);
  const wednesday = isoDate(startMs + 2 * 24 * 60 * 60 * 1000);
  return moonPhaseForDate(wednesday);
}

/** Moon phase ka naam page ki bhasha me (7 sthaniya bhashaon sahit). */
export function moonPhaseNameFor(key: MoonPhaseKey, lang: string): string {
  if (isLocalLang(lang)) return LOCAL[lang].moonNames[MOON_PHASE_KEYS.indexOf(key)];
  if (lang === "hi") return MOON_PHASE_NAMES[key].hi;
  if (lang === "hinglish") return MOON_PHASE_NAMES[key].hinglish;
  return MOON_PHASE_NAMES[key].en;
}

/** Hafte ki date-range page ki bhasha me. */
export function weekRangeLabel(week: WeeklyDatedWeek, lang: string): string {
  if (lang === "hi") return week.labelHi;
  if (!isLocalLang(lang)) return week.labelEn;
  const names = LOCAL[lang].monthNames;
  const s = new Date(`${week.startDate}T00:00:00Z`);
  const e = new Date(`${week.endDate}T00:00:00Z`);
  if (s.getUTCMonth() === e.getUTCMonth()) {
    return `${s.getUTCDate()} – ${e.getUTCDate()} ${names[s.getUTCMonth()]} ${s.getUTCFullYear()}`;
  }
  return `${s.getUTCDate()} ${names[s.getUTCMonth()]} ${s.getUTCFullYear()} – ${e.getUTCDate()} ${names[e.getUTCMonth()]} ${e.getUTCFullYear()}`;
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
  traitHinglish: string;
};

const SIGN_TRAITS: Record<string, SignTraits> = {
  aries: { slug: "aries", hindiName: "मेष", element: "Fire", elementHi: "अग्नि", planetKey: "Mars", planetHi: "मंगल", traitEn: "your courage to begin", traitHi: "शुरुआत करने का आपका साहस", traitHinglish: "shuruaat karne ka aapka sahas" },
  taurus: { slug: "taurus", hindiName: "वृषभ", element: "Earth", elementHi: "पृथ्वी", planetKey: "Venus", planetHi: "शुक्र", traitEn: "your steady patience", traitHi: "आपका स्थिर धैर्य", traitHinglish: "aapka sthir dhairya" },
  gemini: { slug: "gemini", hindiName: "मिथुन", element: "Air", elementHi: "वायु", planetKey: "Mercury", planetHi: "बुध", traitEn: "your quick, curious mind", traitHi: "आपका तेज़, जिज्ञासु मन", traitHinglish: "aapka tez, jigyasu mann" },
  cancer: { slug: "cancer", hindiName: "कर्क", element: "Water", elementHi: "जल", planetKey: "Moon", planetHi: "चंद्रमा", traitEn: "your deep intuition", traitHi: "आपकी गहरी अंतर्ज्ञान", traitHinglish: "aapki gehri samajh" },
  leo: { slug: "leo", hindiName: "सिंह", element: "Fire", elementHi: "अग्नि", planetKey: "Sun", planetHi: "सूर्य", traitEn: "your warm leadership", traitHi: "आपका गर्मजोशी भरा नेतृत्व", traitHinglish: "aapka garamjoshi bhara netritva" },
  virgo: { slug: "virgo", hindiName: "कन्या", element: "Earth", elementHi: "पृथ्वी", planetKey: "Mercury", planetHi: "बुध", traitEn: "your eye for detail", traitHi: "बारीकी पर आपकी नज़र", traitHinglish: "baariki par aapki nazar" },
  libra: { slug: "libra", hindiName: "तुला", element: "Air", elementHi: "वायु", planetKey: "Venus", planetHi: "शुक्र", traitEn: "your sense of fairness", traitHi: "आपकी निष्पक्षता की समझ", traitHinglish: "aapki sahi-galat ki samajh" },
  scorpio: { slug: "scorpio", hindiName: "वृश्चिक", element: "Water", elementHi: "जल", planetKey: "Mars", planetHi: "मंगल", traitEn: "your deep focus", traitHi: "आपकी गहरी एकाग्रता", traitHinglish: "aapki gehri ekagrata" },
  sagittarius: { slug: "sagittarius", hindiName: "धनु", element: "Fire", elementHi: "अग्नि", planetKey: "Jupiter", planetHi: "गुरु", traitEn: "your hopeful curiosity", traitHi: "आपकी आशावादी जिज्ञासा", traitHinglish: "aapki ummeed bhari jigyasa" },
  capricorn: { slug: "capricorn", hindiName: "मकर", element: "Earth", elementHi: "पृथ्वी", planetKey: "Saturn", planetHi: "शनि", traitEn: "your patient building", traitHi: "आपका धैर्य से बनाना", traitHinglish: "aapka dhairya se banana" },
  aquarius: { slug: "aquarius", hindiName: "कुंभ", element: "Air", elementHi: "वायु", planetKey: "Saturn", planetHi: "शनि", traitEn: "your fresh ideas", traitHi: "आपके नए विचार", traitHinglish: "aapke naye vichaar" },
  pisces: { slug: "pisces", hindiName: "मीन", element: "Water", elementHi: "जल", planetKey: "Jupiter", planetHi: "गुरु", traitEn: "your kind imagination", traitHi: "आपकी दयालु कल्पना", traitHinglish: "aapki dayalu kalpana" },
};

export function getSignTraits(slug: string): SignTraits | undefined {
  return SIGN_TRAITS[slug];
}

// ---- Hafte ke themes (week % 4) ----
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
    key: "start",
    nameEn: "Start & plan",
    nameHi: "शुरुआत और योजना",
    focusEn: "A week to start and plan",
    focusHi: "शुरुआत और योजना का हफ्ता",
    guideEn:
      "This week suits a clear beginning. Choose one thing to start, and plan it in small steps you can actually keep.",
    guideHi:
      "इस हफ्ते साफ शुरुआत अच्छी रहती है। एक चीज़ चुनें जिसे शुरू करना है, और उसे छोटे कदमों में बाँटें जिन्हें आप सच में निभा सकें।",
    remedyEn: "write down one clear goal for the week",
    remedyHi: "हफ्ते के लिए एक साफ लक्ष्य लिख लें",
  },
  {
    key: "build",
    nameEn: "Build, step by step",
    nameHi: "कदम-दर-कदम बनाना",
    focusEn: "A week to build, step by step",
    focusHi: "कदम-दर-कदम बनाने का हफ्ता",
    guideEn:
      "This week rewards steady work. Give your main task the first hour of the day, and let small daily progress add up.",
    guideHi:
      "इस हफ्ते स्थिर मेहनत का फल मिलता है। अपने मुख्य काम को दिन का पहला घंटा दें, और रोज़ की छोटी प्रगति को जुड़ने दें।",
    remedyEn: "give your main task the first hour each day",
    remedyHi: "अपने मुख्य काम को हर दिन का पहला घंटा दें",
  },
  {
    key: "review",
    nameEn: "Review & tidy",
    nameHi: "समीक्षा और सफाई",
    focusEn: "A week to review and tidy up",
    focusHi: "समीक्षा और सफाई का हफ्ता",
    guideEn:
      "This week is good for looking back gently. Notice what went well, finish one loose end, and carry only what still matters.",
    guideHi:
      "इस हफ्ते धीरे से पीछे देखना अच्छा रहता है। देखें क्या अच्छा हुआ, एक अधूरा काम पूरा करें, और सिर्फ वही साथ रखें जो अब भी मायने रखता है।",
    remedyEn: "finish one loose end, and put one thing in order",
    remedyHi: "एक अधूरा काम पूरा करें, और एक चीज़ व्यवस्थित करें",
  },
  {
    key: "rest",
    nameEn: "Rest & restore",
    nameHi: "आराम और ताज़गी",
    focusEn: "A week to rest and restore",
    focusHi: "आराम और ताज़गी का हफ्ता",
    guideEn:
      "This week, rest is the work. Keep one evening free, sleep on time, and let your energy come back before the next busy stretch.",
    guideHi:
      "इस हफ्ते आराम ही काम है। एक शाम खाली रखें, समय पर सोएँ, और अगले व्यस्त दौर से पहले अपनी ऊर्जा को लौटने दें।",
    remedyEn: "keep one evening free and sleep on time",
    remedyHi: "एक शाम खाली रखें और समय पर सोएँ",
  },
];

// ---- 13 hafte ke intentions (week % 13) ----
// 4 themes x 13 intentions = 52 alag combinations — har sign ke 52 hafte
// ka focus / guidance / remedy isi liye distinct hai. Har intention ke
// teen roop: focus (noun phrase), action (poora vakya), remedy (clause).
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
    actionEn: "Have one clear conversation this week — short, honest, and kind.",
    actionHi: "इस हफ्ते एक साफ बातचीत करें — छोटी, ईमानदार और दयालु।",
    remedyEn: "speak it once, calmly, and then let it rest",
    remedyHi: "उसे एक बार शांति से कहें, फिर छोड़ दें",
  },
  {
    focusEn: "a small saving habit",
    focusHi: "बचत की छोटी आदत",
    actionEn: "Set aside a little money each day, and watch the small habit grow.",
    actionHi: "हर दिन थोड़ा पैसा अलग रखें, और छोटी आदत को बढ़ते देखें।",
    remedyEn: "put a little aside each day, without thinking about it twice",
    remedyHi: "हर दिन थोड़ा अलग रखें, बिना दो बार सोचे",
  },
  {
    focusEn: "ten minutes of quiet each morning",
    focusHi: "हर सुबह दस मिनट की शांति",
    actionEn: "Keep ten minutes of quiet each morning, before the phone and the noise.",
    actionHi: "हर सुबह फोन और शोर से पहले दस मिनट की शांति रखें।",
    remedyEn: "sit quietly for ten minutes each morning, before touching your phone",
    remedyHi: "हर सुबह फोन छूने से पहले दस मिनट शांति से बैठें",
  },
  {
    focusEn: "one pending task",
    focusHi: "एक रुका हुआ काम",
    actionEn: "Finish one pending task this week, and enjoy the lightness that follows.",
    actionHi: "इस हफ्ते एक रुका हुआ काम पूरा करें, और उसके बाद की हल्केपन का आनंद लें।",
    remedyEn: "finish that one pending task before Friday",
    remedyHi: "वह एक रुका हुआ काम शुक्रवार से पहले पूरा करें",
  },
  {
    focusEn: "a kind word for someone close",
    focusHi: "किसी अपने के लिए एक दयालु शब्द",
    actionEn: "Say one kind word to someone close, and mean it — it costs nothing and stays with them.",
    actionHi: "किसी अपने से एक दयालु शब्द कहें, और दिल से कहें — इसमें कुछ खर्च नहीं होता और वह उनके साथ रहता है।",
    remedyEn: "say that kind word today, out loud",
    remedyHi: "वह दयालु शब्द आज ही ज़ोर से कहें",
  },
  {
    focusEn: "one page of something new to learn",
    focusHi: "कुछ नया सीखने का एक पन्ना",
    actionEn: "Learn one page of something new each day, and let curiosity do the rest.",
    actionHi: "हर दिन कुछ नया एक पन्ना सीखें, और बाकी जिज्ञासा पर छोड़ दें।",
    remedyEn: "read one page of something new every night",
    remedyHi: "हर रात कुछ नया एक पन्ना पढ़ें",
  },
  {
    focusEn: "a short walk after dinner",
    focusHi: "रात के खाने के बाद छोटी सैर",
    actionEn: "Take a short walk after dinner, and let the day settle before bed.",
    actionHi: "रात के खाने के बाद छोटी सैर करें, और सोने से पहले दिन को ठहरने दें।",
    remedyEn: "walk slowly after dinner, without your phone",
    remedyHi: "रात के खाने के बाद धीरे-धीरे टहलें, बिना फोन के",
  },
  {
    focusEn: "one honest note to yourself",
    focusHi: "खुद के लिए एक ईमानदार नोट",
    actionEn: "Write one honest note to yourself — what matters most right now, in one line.",
    actionHi: "खुद के लिए एक ईमानदार नोट लिखें — अभी सबसे ज़्यादा क्या मायने रखता है, एक लाइन में।",
    remedyEn: "write that one honest line tonight, and keep it where you can see it",
    remedyHi: "वह एक ईमानदार लाइन आज रात लिखें, और जहाँ दिखे वहाँ रखें",
  },
  {
    focusEn: "a tidy corner of your home",
    focusHi: "घर का एक साफ कोना",
    actionEn: "Tidy one corner of your home, and notice how much lighter the whole room feels.",
    actionHi: "अपने घर का एक कोना साफ करें, और देखें पूरा कमरा कितना हल्का लगता है।",
    remedyEn: "clear one small corner, and leave it tidy",
    remedyHi: "एक छोटा कोना साफ करें, और उसे साफ ही छोड़ें",
  },
  {
    focusEn: "a call to an old friend",
    focusHi: "एक पुराने दोस्त को कॉल",
    actionEn: "Call one old friend this week, just to ask how they are.",
    actionHi: "इस हफ्ते एक पुराने दोस्त को कॉल करें, बस यह पूछने के लिए कि वह कैसा है।",
    remedyEn: "make that call before the weekend, even if it is short",
    remedyHi: "वह कॉल हफ्ते के अंत से पहले करें, चाहे छोटी ही हो",
  },
  {
    focusEn: "one small thank-you",
    focusHi: "एक छोटा धन्यवाद",
    actionEn: "Say one small thank-you to someone who helped you, and watch how it lifts you both.",
    actionHi: "जिसने आपकी मदद की, उसे एक छोटा धन्यवाद कहें, और देखें यह आप दोनों को कैसे उठाता है।",
    remedyEn: "thank one person sincerely, in words",
    remedyHi: "एक व्यक्ति का सच्चे मन से शब्दों में धन्यवाद करें",
  },
  {
    focusEn: "one hour kept free for rest",
    focusHi: "आराम के लिए बचाया एक घंटा",
    actionEn: "Keep one hour free for rest each day, and guard it like an appointment.",
    actionHi: "हर दिन आराम के लिए एक घंटा खाली रखें, और उसे किसी नियुक्ति की तरह बचाएँ।",
    remedyEn: "protect that one free hour, and use it only for rest",
    remedyHi: "उस एक खाली घंटे की रक्षा करें, और उसे सिर्फ आराम के लिए रखें",
  },
  {
    focusEn: "a single goal written down",
    focusHi: "लिखा हुआ एक ही लक्ष्य",
    actionEn: "Write down a single goal for this week, and read it each morning.",
    actionHi: "इस हफ्ते के लिए एक ही लक्ष्य लिख लें, और हर सुबह उसे पढ़ें।",
    remedyEn: "read your written goal each morning, and take one step toward it",
    remedyHi: "हर सुबह अपना लिखा लक्ष्य पढ़ें, और उसकी ओर एक कदम बढ़ाएँ",
  },
];

// ---- Moon phase ke margdarshan vakya ----
const MOON_GUIDANCE: Record<MoonPhaseKey, { en: string; hi: string }> = {
  new: {
    en: "The Moon is new this week — a quiet time to begin something small, without hurry.",
    hi: "इस हफ्ते चंद्रमा नया है — बिना जल्दबाज़ी के कोई छोटी शुरुआत करने का शांत समय है।",
  },
  "waxing-crescent": {
    en: "The Moon is growing this week — a good time to keep a small habit going, one day at a time.",
    hi: "इस हफ्ते चंद्रमा बढ़ रहा है — एक छोटी आदत को एक-एक दिन करके जारी रखने का अच्छा समय है।",
  },
  "first-quarter": {
    en: "The Moon is half-lit this week — a steady time to keep going on what you started, one step at a time.",
    hi: "इस हफ्ते चंद्रमा आधा रोशन है — जो शुरू किया है उसे एक-एक कदम करके जारी रखने का स्थिर समय है।",
  },
  "waxing-gibbous": {
    en: "The Moon is nearly full this week — a good time to finish one thing well and notice how far it has come.",
    hi: "इस हफ्ते चंद्रमा लगभग पूरा है — एक काम को अच्छी तरह पूरा करने और यह देखने का अच्छा समय है कि वह कितना आगे आया है।",
  },
  full: {
    en: "The Moon is full this week — a bright time to pause, notice what is going well, and thank someone who helped.",
    hi: "इस हफ्ते चंद्रमा पूरा है — रुकने, यह देखने कि क्या अच्छा चल रहा है, और जिसने मदद की उसे धन्यवाद कहने का उज्ज्वल समय है।",
  },
  "waning-gibbous": {
    en: "The Moon is past full this week — a calm time to share what you have and let go of one small worry.",
    hi: "इस हफ्ते चंद्रमा पूर्णिमा से आगे है — जो है उसे बाँटने और एक छोटी चिंता को छोड़ने का शांत समय है।",
  },
  "last-quarter": {
    en: "The Moon is half-lit and waning this week — a quiet time to rest, review, and make space for what is next.",
    hi: "इस हफ्ते चंद्रमा आधा रोशन और घटता हुआ है — आराम करने, समीक्षा करने और आगे के लिए जगह बनाने का शांत समय है।",
  },
  "waning-crescent": {
    en: "The Moon is fading toward new this week — a gentle time to rest well and begin again slowly.",
    hi: "इस हफ्ते चंद्रमा नए की ओर घट रहा है — अच्छी तरह आराम करने और धीरे-धीरे फिर शुरू करने का नरम समय है।",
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

// ---- Hinglish poora content (English fallback nahi) ----
const THEMES_HINGLISH = [
  { focus: "Shuruaat aur yojna ka hafta", guide: "Is hafte saaf shuruaat achhi rehti hai. Ek cheez chunein jise shuru karna hai, aur use chhote kadmon me baantein jinhe aap sach me nibha sakein.", remedy: "hafte ke liye ek saaf lakshya likh lein" },
  { focus: "Kadam-dar-kadam banane ka hafta", guide: "Is hafte sthir mehnat ka phal milta hai. Apne mukhya kaam ko din ka pehla ghanta dein, aur roz ki chhoti pragati ko judne dein.", remedy: "apne mukhya kaam ko har din ka pehla ghanta dein" },
  { focus: "Sameeksha aur safai ka hafta", guide: "Is hafte dheere se peeche dekhna achha rehta hai. Dekhein kya achha hua, ek adhoora kaam poora karein, aur sirf wahi saath rakhein jo ab bhi mayne rakhta hai.", remedy: "ek adhoora kaam poora karein, aur ek cheez vyavasthit karein" },
  { focus: "Aaram aur taazgi ka hafta", guide: "Is hafte aaram hi kaam hai. Ek shaam khaali rakhein, samay par soyein, aur agle vyast daur se pehle apni urja ko lautne dein.", remedy: "ek shaam khaali rakhein aur samay par soyein" },
];
const INTENTIONS_HINGLISH = [
  { focus: "ek saaf baatcheet", action: "Is hafte ek saaf baatcheet karein — chhoti, imaandar aur dayalu.", remedy: "use ek baar shanti se kahein, phir chhod dein" },
  { focus: "bachat ki chhoti aadat", action: "Har din thoda paisa alag rakhein, aur chhoti aadat ko badhte dekhein.", remedy: "har din thoda alag rakhein, bina do baar soche" },
  { focus: "har subah das minute ki shanti", action: "Har subah phone aur shor se pehle das minute ki shanti rakhein.", remedy: "har subah phone chhoone se pehle das minute shanti se baithein" },
  { focus: "ek ruka hua kaam", action: "Is hafte ek ruka hua kaam poora karein, aur uske baad ke halke-pan ka anand lein.", remedy: "woh ek ruka hua kaam Shukravaar se pehle poora karein" },
  { focus: "kisi apne ke liye ek dayalu shabd", action: "Kisi apne se ek dayalu shabd kahein, aur dil se kahein — isme kuch kharch nahi hota aur woh unke saath rehta hai.", remedy: "woh dayalu shabd aaj hi zor se kahein" },
  { focus: "kuch naya seekhne ka ek panna", action: "Har din kuch naya ek panna seekhein, aur baaki jigyasa par chhod dein.", remedy: "har raat kuch naya ek panna padhein" },
  { focus: "raat ke khane ke baad chhoti sair", action: "Raat ke khane ke baad chhoti sair karein, aur sone se pehle din ko theherne dein.", remedy: "raat ke khane ke baad dheere-dheere tahlein, bina phone ke" },
  { focus: "khud ke liye ek imaandar note", action: "Khud ke liye ek imaandar note likhein — abhi sabse zyada kya mayne rakhta hai, ek line me.", remedy: "woh ek imaandar line aaj raat likhein, aur jahan dikhe wahan rakhein" },
  { focus: "ghar ka ek saaf kona", action: "Apne ghar ka ek kona saaf karein, aur dekhein poora kamra kitna halka lagta hai.", remedy: "ek chhota kona saaf karein, aur use saaf hi chhodein" },
  { focus: "ek purane dost ko call", action: "Is hafte ek purane dost ko call karein, bas yeh poochhne ke liye ki woh kaisa hai.", remedy: "woh call hafte ke ant se pehle karein, chaahe chhoti hi ho" },
  { focus: "ek chhota dhanyavaad", action: "Jisne aapki madad ki, use ek chhota dhanyavaad kahein, aur dekhein yeh aap dono ko kaise uthata hai.", remedy: "ek vyakti ka sacche mann se shabdon me dhanyavaad karein" },
  { focus: "aaram ke liye bachaya ek ghanta", action: "Har din aaram ke liye ek ghanta khaali rakhein, aur use kisi niyukti ki tarah bachayein.", remedy: "us ek khaali ghante ki raksha karein, aur use sirf aaram ke liye rakhein" },
  { focus: "likha hua ek hi lakshya", action: "Is hafte ke liye ek hi lakshya likh lein, aur har subah use padhein.", remedy: "har subah apna likha lakshya padhein, aur uski or ek kadam badhayein" },
];
const MOON_GUIDANCE_HINGLISH: Record<MoonPhaseKey, string> = {
  new: "Is hafte Chandra naya hai — bina jaldbazi ke koi chhoti shuruaat karne ka shaant samay hai.",
  "waxing-crescent": "Is hafte Chandra badh raha hai — ek chhoti aadat ko ek-ek din karke jaari rakhne ka achha samay hai.",
  "first-quarter": "Is hafte Chandra aadha roshan hai — jo shuru kiya hai use ek-ek kadam karke jaari rakhne ka sthir samay hai.",
  "waxing-gibbous": "Is hafte Chandra lagbhag poora hai — ek kaam ko achhi tarah poora karne aur yeh dekhne ka achha samay hai ki woh kitna aage aaya hai.",
  full: "Is hafte Chandra poora hai — rukne, yeh dekhne ki kya achha chal raha hai, aur jisne madad ki use dhanyavaad kehne ka ujjwal samay hai.",
  "waning-gibbous": "Is hafte Chandra Purnima se aage hai — jo hai use baantne aur ek chhoti chinta ko chhodne ka shaant samay hai.",
  "last-quarter": "Is hafte Chandra aadha roshan aur ghatta hua hai — aaram karne, sameeksha karne aur aage ke liye jagah banane ka shaant samay hai.",
  "waning-crescent": "Is hafte Chandra naye ki or ghat raha hai — achhi tarah aaram karne aur dheere-dheere phir shuru karne ka naram samay hai.",
};
const PLANET_REMEDY_HINGLISH: Record<string, string> = {
  Mars: "Subah ki shuruaat chhoti tez sair aur ek gilaas paani se karein",
  Venus: "Ghar me ek phool, ya ek saaf aur suhavna kona rakhein",
  Mercury: "Aaj jo teen baatein yaad rakhni hain, unhein likh lein",
  Moon: "Sone se pehle dheere-dheere ek gilaas paani piyein, aur samay par soyein",
  Sun: "Subah ki halki dhoop me das minute bitayein",
  Jupiter: "Kisi bade ke saath ek baar ka khana, ya ek dayalu shabd baantein",
  Saturn: "Kuch naya shuru karne se pehle ek chhota ruka hua kaam poora karein",
};

/** Is hafte + rashi ka content (en/hi/hinglish) — week ya sign nahi mila to undefined. */
export function getWeeklyDatedContent(
  weekSlug: string,
  signSlug: string,
): WeeklyDatedContentLang | undefined {
  const week = getWeek(weekSlug);
  const traits = getSignTraits(signSlug);
  if (!week || !traits) return undefined;
  const globalIdx = WEEKS.findIndex((w) => w.slug === week.slug);
  const theme = THEMES[globalIdx % THEMES.length];
  const intention = INTENTIONS[globalIdx % INTENTIONS.length];
  const themeH = THEMES_HINGLISH[globalIdx % THEMES_HINGLISH.length];
  const intentionH = INTENTIONS_HINGLISH[globalIdx % INTENTIONS_HINGLISH.length];
  const moon = moonPhaseForWeek(week);
  const moonGuide = MOON_GUIDANCE[moon.key];
  const planet = PLANET_REMEDY[traits.planetKey] ?? PLANET_REMEDY.Moon;
  const signIdx = SIGN_ORDER.indexOf(signSlug);
  const local = {} as Record<LocalLang, WeeklyDatedContent>;
  for (const lang of LOCAL_LANGS) {
    const d = LOCAL[lang];
    const th = d.themes[globalIdx % d.themes.length];
    const it = d.intentions[globalIdx % d.intentions.length];
    local[lang] = {
      focus: `${th.focus} — ${d.trait[signIdx]}, ${it.focus}.`,
      guidance: `${th.guide} ${it.action} ${d.moonGuide[MOON_PHASE_KEYS.indexOf(moon.key)]}`,
      remedy: `${d.planetRemedy[traits.planetKey as keyof typeof d.planetRemedy] ?? d.planetRemedy.Moon} — ${th.remedy} — ${d.andWord} ${it.remedy}.`,
    };
  }
  return {
    ...local,
    en: {
      focus: `${theme.focusEn} — ${traits.traitEn}, with ${intention.focusEn}.`,
      guidance: `${theme.guideEn} ${intention.actionEn} ${moonGuide.en}`,
      remedy: `${planet.en} — ${theme.remedyEn} — and ${intention.remedyEn}.`,
    },
    hi: {
      focus: `${theme.focusHi} — ${traits.traitHi}, ${intention.focusHi} के साथ।`,
      guidance: `${theme.guideHi} ${intention.actionHi} ${moonGuide.hi}`,
      remedy: `${planet.hi} — ${theme.remedyHi} — और ${intention.remedyHi}।`,
    },
    hinglish: {
      focus: `${themeH.focus} — ${traits.traitHinglish}, ${intentionH.focus} ke saath.`,
      guidance: `${themeH.guide} ${intentionH.action} ${MOON_GUIDANCE_HINGLISH[moon.key]}`,
      remedy: `${PLANET_REMEDY_HINGLISH[traits.planetKey] ?? PLANET_REMEDY_HINGLISH.Moon} — ${themeH.remedy} — aur ${intentionH.remedy}.`,
    },
  };
}

/** Index page ki ek clean FREE line — en + hi. */
export const WEEKLY_DATED_FREE_LINE: Record<WeeklyContentLang, string> = {
  en: "Dated weekly rashifal for 2026–2027 is completely FREE — pick a week and your sign to read that week's guidance.",
  hi: "2026–2027 का तारीख वाला साप्ताहिक राशिफल बिल्कुल FREE है — हफ्ता और अपनी राशि चुनें और उस हफ्ते का मार्गदर्शन पढ़ें।",
  hinglish: "2026–2027 ka tareekh wala saptahik rashifal bilkul FREE hai — hafta aur apni rashi chunein aur us hafte ka margdarshan padhein.",
  te: LOCAL.te.weeklyFree, ta: LOCAL.ta.weeklyFree, kn: LOCAL.kn.weeklyFree,
  bn: LOCAL.bn.weeklyFree, mr: LOCAL.mr.weeklyFree, gu: LOCAL.gu.weeklyFree,
  ml: LOCAL.ml.weeklyFree,
};

export const WEEKLY_DATED_NAME: Record<WeeklyContentLang, string> = {
  en: "Weekly Horoscope 2026–2027",
  hi: "साप्ताहिक राशिफल 2026–2027",
  hinglish: "Saptahik Rashifal 2026–2027",
  te: LOCAL.te.weeklyName, ta: LOCAL.ta.weeklyName, kn: LOCAL.kn.weeklyName,
  bn: LOCAL.bn.weeklyName, mr: LOCAL.mr.weeklyName, gu: LOCAL.gu.weeklyName,
  ml: LOCAL.ml.weeklyName,
};

/** Sign page ka meta title — har week+sign alag (date-range label se). */
export function weeklyDatedMetaTitle(
  week: WeeklyDatedWeek,
  sign: WeeklyDatedSign,
  lang: string,
): string {
  if (lang === "hi") {
    return `${sign.hindiName} साप्ताहिक राशिफल ${week.labelHi}`;
  }
  if (lang === "hinglish") {
    return `${SIGN_ROMAN_NAMES[sign.slug] || sign.slug} Rashi Weekly Rashifal ${week.labelEn}`;
  }
  if (isLocalLang(lang)) {
    return `${localSignName(sign.slug, lang)} ${LOCAL[lang].weeklyName} ${weekRangeLabel(week, lang)}`;
  }
  const name = sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
  return `${name} Weekly Horoscope ${week.labelEn}`;
}

/** Sign page ka meta description — rashi ka us hafte ka focus, isliye har page alag. */
export function weeklyDatedMetaDescription(
  week: WeeklyDatedWeek,
  slug: string,
  lang: string,
): string {
  const content = getWeeklyDatedContent(week.slug, slug);
  const cl: WeeklyContentLang = isLocalLang(lang) ? lang : lang === "hi" ? "hi" : lang === "hinglish" ? "hinglish" : "en";
  const focus = content?.[cl].focus ?? "";
  const suffix = isLocalLang(cl)
    ? LOCAL[cl].weeklyMetaSuffix
    : cl === "hi"
      ? " GitaTalk पर इस हफ्ते का मुफ्त साप्ताहिक राशिफल — शांत, उम्मीद भरा मार्गदर्शन।"
      : cl === "hinglish"
        ? " GitaTalk par is hafte ka muft saptahik rashifal — shaant, ummeed bhara margdarshan."
        : " Free weekly rashifal on GitaTalk — calm, hopeful guidance for this week.";
  return `${weekRangeLabel(week, lang)}: ${focus}${suffix}`;
}

/** Index page (/weekly-dated) ka meta title. */
export function weeklyDatedIndexMetaTitle(lang: string): string {
  if (isLocalLang(lang)) return LOCAL[lang].weeklyIndexTitle;
  return lang === "hi"
    ? "साप्ताहिक राशिफल 2026–2027 — सभी हफ्ते"
    : lang === "hinglish"
      ? "Saptahik Rashifal 2026–2027 — Sabhi Hafte"
      : "Weekly Horoscope 2026–2027 — All Weeks";
}

/** Index page (/weekly-dated) ka meta description. */
export function weeklyDatedIndexMetaDescription(lang: string): string {
  if (isLocalLang(lang)) return LOCAL[lang].weeklyIndexDesc;
  return lang === "hi"
    ? "2026–2027 के सभी हफ्तों का मुफ्त साप्ताहिक राशिफल — सभी 12 राशियाँ। हफ्ता और अपनी राशि चुनें और शांत, उम्मीद भरा मार्गदर्शन पढ़ें।"
    : lang === "hinglish"
      ? "2026–2027 ke sabhi hafton ka muft saptahik rashifal — sabhi 12 rashiyan. Hafta aur apni rashi chunein aur shaant, ummeed bhara margdarshan padhein."
      : "Free weekly horoscope for 2026–2027 — all weeks, all 12 zodiac signs. Pick a week and your sign to read calm, hopeful guidance.";
}
