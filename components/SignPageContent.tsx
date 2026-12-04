// components/SignPageContent.tsx — ek rashi ka page.
// /{lang}/daily/<sign> aur bare /daily/<sign> dono isi ko render karte hain.
// Theme site ke pattern se (useApp, data-theme) — Tailwind `dark:` variant
// yahan nahi chalta, kyunki site OS theme nahi, app theme toggle use karti hai.
// Language rule: en + hi me poora asli content; baaki 8 locale me naam,
// facts aur "Aaj ka Rashifal" heading usi bhasha me, daily reading /api/daily
// se usi bhasha me, aur guidance sections English fallback (saaf label ke saath).
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import DailyReadingBox from "@/components/DailyReadingBox";
import type { DailyTransits } from "@/lib/daily-transits";
import {
  contentLangFor,
  isFullContentLocale,
  neighbourSigns,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  SIGN_NAMES,
  TODAY_HEADING,
  FACT_LABELS,
  FALLBACK_NOTE,
  SIGN_FAQ,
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
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
    transitsTitle: "Today's Planetary Positions",
    transitsNote:
      "Calculated for today from the real ephemeris — Lahiri ayanamsha. The planets move a little every day, so this page is refreshed daily.",
    transitsTithi: "Tithi",
    transitsNakshatra: "Nakshatra",
    transitsRetro: "retrograde",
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
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
    transitsTitle: "आज की ग्रह स्थिति",
    transitsNote:
      "आज की सही ग्रह स्थिति — असली खगोलीय गणना (लाहिरी अयनांश) से। ग्रह हर दिन थोड़ा आगे बढ़ते हैं, इसलिए यह पेज रोज़ ताज़ा होता है।",
    transitsTithi: "तिथि",
    transitsNakshatra: "नक्षत्र",
    transitsRetro: "वक्री",
  },
} as const;

export default function SignPageContent({
  lang,
  sign,
  transits,
}: {
  lang: string;
  sign: ZodiacSign;
  /** Real positions for today, computed on the server (optional — older callers omit it). */
  transits?: DailyTransits;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = !isFullContentLocale(lang);
  const { prev, next } = neighbourSigns(sign.slug);
  const today = new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const faq = SIGN_FAQ[sign.slug][cl];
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
          {name} {cl === "hi" ? "राशिफल" : "Horoscope"}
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
            <DailyReadingBox apiName={sign.apiName} lang={lang} />
          </div>
        </section>

        {transits && (
          <section aria-label={t.transitsTitle} className={`mt-6 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold">{t.transitsTitle}</h2>
            <p className={`mt-1 text-[14px] ${muted}`}>{t.transitsNote}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className={`rounded-xl border px-3 py-2.5 ${isDark ? "border-slate-700 bg-slate-800/50" : "border-slate-200 bg-slate-50"}`}>
                <p className={`text-[12px] font-semibold ${muted}`}>{t.transitsTithi}</p>
                <p className="mt-0.5 text-[14px] font-bold">
                  {transits.tithi} {transits.tithiNumber}
                </p>
              </div>
              <div className={`rounded-xl border px-3 py-2.5 ${isDark ? "border-slate-700 bg-slate-800/50" : "border-slate-200 bg-slate-50"}`}>
                <p className={`text-[12px] font-semibold ${muted}`}>{t.transitsNakshatra}</p>
                <p className="mt-0.5 text-[14px] font-bold">{transits.nakshatra}</p>
              </div>
            </div>
            <ul className="mt-3 grid grid-cols-3 gap-2">
              {transits.planets.map((p) => {
                const signSlug = p.rashiName.toLowerCase();
                const planetLabel = PLANET_NAMES[p.planet]?.[lang] || p.planet;
                const signLabel = SIGN_NAMES[signSlug]?.[lang] || p.rashiName;
                return (
                  <li
                    key={p.planet}
                    className={`rounded-xl border px-3 py-2.5 ${isDark ? "border-slate-700 bg-slate-800/50" : "border-slate-200 bg-slate-50"}`}
                  >
                    <span className={`block text-[12px] font-semibold ${muted}`}>{planetLabel}</span>
                    <span className="mt-0.5 block text-[14px] font-bold">
                      {signLabel} {p.degreeInSign}°
                      {p.retrograde ? ` (${t.transitsRetro})` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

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
            {cl === "hi" ? sign.introHi : sign.introEn}
          </p>
        </section>

        <section aria-label={t.strengths} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.strengths}</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {(cl === "hi" ? sign.strengthsHi : sign.strengthsEn).map((s) => (
              <li key={s} className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
                {s}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={t.career} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.career}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "hi" ? sign.careerHi : sign.careerEn}
          </p>
        </section>

        <section aria-label={t.love} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.love}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "hi" ? sign.loveHi : sign.loveEn}
          </p>
        </section>

        <section aria-label={t.health} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.health}</h2>
          <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
            {cl === "hi" ? sign.healthHi : sign.healthEn}
          </p>
        </section>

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

        <section className="mt-8 grid gap-3 sm:grid-cols-2">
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
