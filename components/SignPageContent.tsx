// components/SignPageContent.tsx — ek rashi ka page.
// /{lang}/daily/<sign> aur bare /daily/<sign> dono isi ko render karte hain.
// Theme site ke pattern se (useApp, data-theme) — Tailwind `dark:` variant
// yahan nahi chalta, kyunki site OS theme nahi, app theme toggle use karti hai.
// Language rule: en + hi + mr me poora asli content; baaki 7 locale me naam,
// facts aur "Aaj ka Rashifal" heading usi bhasha me, daily reading /api/daily
// se usi bhasha me, aur guidance sections English fallback (saaf label ke saath).
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import DailyReadingBox from "@/components/DailyReadingBox";
import type { DailyReading } from "@/lib/daily-reading";
import { dateLocaleFor } from "@/lib/locale-path";
import { datedMonthlyLinks } from "@/lib/monthly-dated";
import {
  dailyContentLangFor,
  isDailyFullContentLocale,
  neighbourSigns,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  TODAY_HEADING,
  FACT_LABELS,
  FALLBACK_NOTE,
  SIGN_FAQ,
  DAILY_LABELS,
  type ZodiacSign,
} from "@/lib/seo-index-data";

const UI = {
  en: {
    overview: "About",
    strengths: "Strengths",
    career: "Career",
    love: "Love",
    health: "Health",
    faq: "Frequently asked questions",
    allSigns: "All 12 zodiac signs",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    moreRashifal: "More rashifal for this sign",
    periodWeekly: "Weekly",
    periodMonthly: "Monthly",
    periodLove: "Love",
    periodFinance: "Finance",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    overview: "परिचय",
    strengths: "खूबियाँ",
    career: "करियर",
    love: "प्रेम",
    health: "स्वास्थ्य",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    allSigns: "सभी 12 राशियाँ",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    moreRashifal: "इस राशि का और राशिफल",
    periodWeekly: "साप्ताहिक",
    periodMonthly: "मासिक",
    periodLove: "प्रेम",
    periodFinance: "आर्थिक",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
  mr: {
    overview: "परिचय",
    strengths: "गुणवैशिष्ट्ये",
    career: "करिअर",
    love: "प्रेम",
    health: "आरोग्य",
    faq: "नेहमी विचारले जाणारे प्रश्न",
    allSigns: "सर्व 12 राशी",
    kundliCta: "तुमची मोफत कुंडली बनवा",
    kundliSub: "लग्न, ग्रहांची स्थिती आणि विंशोत्तरी दशा — मोफत.",
    matchingCta: "कुंडली जुळणी पहा",
    matchingSub: "36 गुण जुळणी स्कोअर — मोफत.",
    chatCta: "ज्योतिषाशी चॅट करा",
    chatSub: "पहिली चॅट FREE — कोणतेही प्रति-मिनिट शुल्क नाही, 100% गोपनीय.",
    prevSign: "मागील राशी",
    nextSign: "पुढील राशी",
    moreRashifal: "या राशीचे आणखी राशिभविष्य",
    periodWeekly: "साप्ताहिक",
    periodMonthly: "मासिक",
    periodLove: "प्रेम",
    periodFinance: "आर्थिक",
    readHindi: "हिंदीत वाचा",
    disclaimerTitle: "कृपया लक्षात घ्या",
    disclaimer:
      "हे तुमच्या सूर्य राशीवर आधारित सामान्य मार्गदर्शन आहे, तुमच्या जीवनाचे भाकित नाही. वैयक्तिक मार्गदर्शनासाठी तुमची संपूर्ण कुंडली सूर्य राशीपेक्षा जास्त महत्त्वाची असते.",
  },
} as const;

// H1 me "Horoscope" shabd bhi user ki bhasha me — pehle sirf hi/mr me tha.
const H1_WORD: Record<string, string> = {
  en: "Horoscope",
  hi: "राशिफल",
  hinglish: "Rashifal",
  te: "రాశిఫలం",
  ta: "ராசிபலன்",
  kn: "ರಾಶಿಫಲ",
  bn: "রাশিফল",
  mr: "राशिभविष्य",
  gu: "રાશિફળ",
  ml: "രാശിഫലം",
};

export default function SignPageContent({
  lang,
  sign,
  initialReading,
}: {
  lang: string;
  sign: ZodiacSign;
  // Server par bani aaj ki reading — pehle HTML me jaati hai taaki Google
  // asal rashifal text padh sake.
  initialReading?: DailyReading | null;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = dailyContentLangFor(lang);
  const t = UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = !isDailyFullContentLocale(lang);
  const { prev, next } = neighbourSigns(sign.slug);
  const today = new Date().toLocaleDateString(dateLocaleFor(lang), {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const faq = SIGN_FAQ[sign.slug][cl];
  // Aaj ka margdarshan — sirf hi/mr me, 10 ki 10 rashiyon me (Dhanu
  // follow-up me juda). Baaki locale me kuch nahi
  // badalta: English guidance + fallback note waisa ka waisa rehta hai.
  const daily = lang === "hi" ? sign.dailyHi : lang === "mr" ? sign.dailyMr : undefined;
  const dailyLabels = lang === "hi" ? DAILY_LABELS.hi : lang === "mr" ? DAILY_LABELS.mr : undefined;
  const elementName = ELEMENT_NAMES[sign.element]?.[lang] || sign.element;
  const planetName = PLANET_NAMES[planetKeyFor(sign)]?.[lang] || sign.rulingPlanet;

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FEF8EF] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href={`/${lang}/daily`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allSigns}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {name} ({sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1)})
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {name} {H1_WORD[lang] || "Horoscope"}
        </h1>
        <p className={`mt-1 text-[14px] ${muted}`}>{today}</p>

        <section aria-label={labels.dates} className="mt-5 grid grid-cols-3 gap-2">
          <div className={`rounded-2xl border px-3 py-3 ${card}`}>
            <p className={`text-[12px] font-semibold ${muted}`}>{labels.dates}</p>
            <p className="mt-1 text-[14px] font-bold">{sign.dateRange}</p>
          </div>
          <div className={`rounded-2xl border px-3 py-3 ${card}`}>
            <p className={`text-[12px] font-semibold ${muted}`}>{labels.element}</p>
            <p className="mt-1 text-[14px] font-bold">{elementName}</p>
          </div>
          <div className={`rounded-2xl border px-3 py-3 ${card}`}>
            <p className={`text-[12px] font-semibold ${muted}`}>{labels.ruler}</p>
            <p className="mt-1 text-[14px] font-bold">{planetName}</p>
          </div>
        </section>

        <section aria-label={TODAY_HEADING[lang] || TODAY_HEADING.en} className={`mt-6 rounded-2xl border p-5 ${card}`}>
          <h2 className="text-[19px] font-extrabold">{TODAY_HEADING[lang] || TODAY_HEADING.en}</h2>
          <div className="mt-3">
            <DailyReadingBox apiName={sign.apiName} lang={lang} initialReading={initialReading} />
          </div>
        </section>

        {isFallback && (
          <p className={`mt-6 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {FALLBACK_NOTE[lang]}{" "}
            <Link href={`/hi/daily/${sign.slug}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
              {t.readHindi}
            </Link>
          </p>
        )}

        <section aria-label={t.overview} className="mt-6">
          <h2 className="text-[20px] font-extrabold">
            {t.overview} {name}
          </h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "mr" ? sign.introMr : cl === "hi" ? sign.introHi : sign.introEn}
          </p>
        </section>

        <section aria-label={t.strengths} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.strengths}</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {(cl === "mr" ? sign.strengthsMr : cl === "hi" ? sign.strengthsHi : sign.strengthsEn).map((s) => (
              <li key={s} className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={t.career} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.career}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "mr" ? sign.careerMr : cl === "hi" ? sign.careerHi : sign.careerEn}
          </p>
        </section>

        <section aria-label={t.love} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.love}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "mr" ? sign.loveMr : cl === "hi" ? sign.loveHi : sign.loveEn}
          </p>
        </section>

        <section aria-label={t.health} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.health}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "mr" ? sign.healthMr : cl === "hi" ? sign.healthHi : sign.healthEn}
          </p>
        </section>

        {daily && dailyLabels && (
          <section aria-label={dailyLabels.heading} className="mt-6">
            <h2 className="text-[20px] font-extrabold">{dailyLabels.heading}</h2>
            <div className="mt-2 space-y-3">
              {(
                [
                  [dailyLabels.mood, daily.mood],
                  [dailyLabels.work, daily.work],
                  [dailyLabels.money, daily.money],
                  [dailyLabels.family, daily.family],
                  [dailyLabels.health, daily.health],
                  [dailyLabels.remedy, daily.remedy],
                ] as const
              ).map(([label, value]) => (
                <p key={label} className={`text-[16px] leading-relaxed ${body}`}>
                  <strong>{label}:</strong> {value}
                </p>
              ))}
            </div>
            <p className={`mt-3 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
              {dailyLabels.funnel}
            </p>
          </section>
        )}

        <section aria-label={t.faq} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.faq}</h2>
          <div className="mt-3 space-y-3">
            {faq.map((item) => (
              <details key={item.q} className={`rounded-2xl border p-4 ${card}`}>
                <summary className="cursor-pointer text-[15px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
                  {item.q}
                </summary>
                <p className={`mt-2 text-[15px] leading-relaxed ${body}`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-label={t.moreRashifal} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.moreRashifal}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ["weekly", t.periodWeekly],
                ["monthly", t.periodMonthly],
                ["love", t.periodLove],
                ["finance", t.periodFinance],
              ] as const
            ).map(([period, label]) => (
              <Link
                key={period}
                href={`/${lang}/${period}/${sign.slug}`}
                className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}
              >
                {label}
              </Link>
            ))}
            {datedMonthlyLinks(sign.slug, lang).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </section>

        <section aria-label={t.allSigns} className="mt-8 flex items-center justify-between gap-2">
          <Link href={`/${lang}/daily/${prev.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevSign}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(prev.slug, lang)}</span>
          </Link>
          <Link href={`/${lang}/daily/${next.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextSign} →</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(next.slug, lang)}</span>
          </Link>
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <Link href={`/${lang}/matching`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{t.matchingCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.matchingSub}</span>
          </Link>
          <Link href={`/${lang}/kundli`} className="rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] p-5 text-white shadow-md transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]">
            <span className="block text-[16px] font-extrabold">{t.kundliCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.kundliSub}</span>
          </Link>
          <Link href={`/${lang}/chat`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{t.chatCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.chatSub}</span>
          </Link>
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {t.disclaimer}
        </p>
      </main>
      <SiteBottomNav active="daily" />
    </div>
  );
}
