// components/MonthlyDatedSignPageContent.tsx — ek rashi ka Dated Monthly
// Rashifal page: /{lang}/monthly-dated/2026-01/aries ... /{lang}/monthly/2027-12/pisces.
// PeriodSignPageContent jaisa pattern: en + hi me poora asli content;
// baaki 8 locale me naam + facts usi bhasha me, guidance English fallback
// (saaf label ke saath). Month label + Full Moon/Jupiter/Saturn backdrop
// line, prev/next month links (same sign), prev/next sign links.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  contentLangFor,
  isFullContentLocale,
  neighbourSigns,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  FACT_LABELS,
  FALLBACK_NOTE,
  type ZodiacSign,
} from "@/lib/seo-index-data";
import {
  MONTHLY_DATED_FREE_LINE,
  getMonthlyDatedContent,
  monthLabelFor,
  monthlyBackdropLine,
  monthlyDatedIntro,
  neighbourMonths,
  type DatedMonth,
} from "@/lib/monthly-dated";
import { monthlyDatedSections } from "@/lib/monthly-sections";

const UI = {
  en: {
    allMonths: "All months",
    focus: "Focus",
    guidance: "Guidance",
    remedy: "Simple remedy",
    moreRashifal: "More rashifal for this sign",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    love: "Love",
    finance: "Finance",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    allMonths: "सभी महीने",
    focus: "मुख्य बात",
    guidance: "मार्गदर्शन",
    remedy: "आसान उपाय",
    moreRashifal: "इस राशि का और राशिफल",
    daily: "दैनिक",
    weekly: "साप्ताहिक",
    monthly: "मासिक",
    love: "प्रेम",
    finance: "आर्थिक",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevMonth: "पिछला महीना",
    nextMonth: "अगला महीना",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
  hinglish: {
    allMonths: "Saare Mahine",
    focus: "Mukhya Baat",
    guidance: "Margdarshan",
    remedy: "Saral Upay",
    moreRashifal: "Is Rashi ka aur Rashifal",
    daily: "Roz ka",
    weekly: "Hafte ka",
    monthly: "Mahine ka",
    love: "Prem",
    finance: "Paisa",
    kundliCta: "Apni FREE Kundli banayein",
    kundliSub: "Lagna, grahon ki sthiti aur Vimshottari Dasha — FREE.",
    matchingCta: "Kundli Matching dekhein",
    matchingSub: "36 Guna Milan score — FREE.",
    chatCta: "Jyotishi se chat karein",
    chatSub: "Pehli chat FREE — koi per-minute charge nahi, 100% private.",
    prevMonth: "Pichhla Mahina",
    nextMonth: "Agla Mahina",
    prevSign: "Pichhli Rashi",
    nextSign: "Agli Rashi",
    readHindi: "Hindi me padhein",
    disclaimerTitle: "Dhyaan dein",
    disclaimer:
      "Ye aapki surya rashi par aadharit aam margdarshan hai, aapke jeevan ki bhavishyavani nahi. Vyaktigat jaankari ke liye aapki poori kundli, surya rashi se zyada mayne rakhti hai.",
  },
} as const;

export default function MonthlyDatedSignPageContent({
  lang,
  sign,
  month,
}: {
  lang: string;
  sign: ZodiacSign;
  month: DatedMonth;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = lang === "hinglish" ? UI.hinglish : UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = !isFullContentLocale(lang) && lang !== "hinglish";
  const { prev, next } = neighbourSigns(sign.slug);
  const { prev: prevMonth, next: nextMonth } = neighbourMonths(month.slug);
  const content = getMonthlyDatedContent(month.slug, sign.slug);
  const sections = monthlyDatedSections(lang, name, monthLabelFor(month, lang));
  const text = content?.[cl];
  const monthLabel = monthLabelFor(month, lang);
  const elementName = ELEMENT_NAMES[sign.element]?.[lang] || sign.element;
  const planetName = PLANET_NAMES[planetKeyFor(sign)]?.[lang] || sign.rulingPlanet;
  const backdrop = monthlyBackdropLine(month, lang);
  const fmName = signNameFor(month.fullMoonSign, lang);
  const jupName = signNameFor(month.jupiterSign, lang);
  const satName = signNameFor(month.saturnSign, lang);
  const jupiterName = PLANET_NAMES.Jupiter?.[lang] || "Jupiter";
  const saturnName = PLANET_NAMES.Saturn?.[lang] || "Saturn";
  const backdropShort =
    lang === "hinglish"
      ? `Purnima ${fmName} me · ${jupiterName} ${jupName} me · ${saturnName} ${satName} me`
      : cl === "hi"
        ? `पूर्णिमा ${fmName} में · ${jupiterName} ${jupName} में · ${saturnName} ${satName} में`
        : `Full Moon in ${fmName} · ${jupiterName} in ${jupName} · ${saturnName} in ${satName}`;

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
          <Link href={`/${lang}/monthly-dated`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allMonths}
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{monthLabel}</span>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {name} ({sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1)})
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {lang === "hinglish"
            ? `${name} Rashi ${monthLabel} Rashifal`
            : `${name} ${cl === "hi" ? "मासिक राशिफल" : "Monthly Horoscope"} ${monthLabel}`}
        </h1>
        <p className={`mt-1 text-[14px] ${muted}`}>{backdropShort}</p>
        <p className={`mt-3 text-[16px] leading-relaxed ${body}`}>
          {monthlyDatedIntro(month, sign, lang)}
        </p>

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

        {text && (
          <section aria-label={monthLabel} className={`mt-6 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold">{t.focus}</h2>
            <p className={`mt-2 text-[16px] font-semibold leading-relaxed ${body}`}>
              {lang === "hinglish"
                ? `${name} Rashi ke liye ${monthLabel} shant aur sthir kadmon ka mahina hai — naukri, paisa, prem aur sehat, chaaron me ek-ek karke sudhaar aayega.`
                : text.focus}
            </p>
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="mt-6 text-[19px] font-extrabold">{section.heading}</h2>
                <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>{section.body}</p>
              </div>
            ))}
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
              {lang === "hinglish"
                ? "Masik rashifal bilkul FREE hai — mahina aur apni rashi chunein aur margdarshan padhein."
                : MONTHLY_DATED_FREE_LINE[cl]}
            </p>
            {lang !== "hinglish" && (
              <p className={`mt-4 text-[13px] leading-relaxed ${muted}`}>{backdrop}</p>
            )}
          </section>
        )}

        {isFallback && (
          <p className={`mt-6 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {FALLBACK_NOTE[lang]}{" "}
            <Link href={`/hi/monthly-dated/${month.slug}/${sign.slug}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
              {t.readHindi}
            </Link>
          </p>
        )}

        <section aria-label={t.moreRashifal} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.moreRashifal}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/daily/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.daily}
            </Link>
            <Link href={`/${lang}/weekly/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.weekly}
            </Link>
            <Link href={`/${lang}/monthly/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.monthly}
            </Link>
            <Link href={`/${lang}/love/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.love}
            </Link>
            <Link href={`/${lang}/finance/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.finance}
            </Link>
          </div>
        </section>

        <section aria-label={t.allMonths} className="mt-8 flex items-center justify-between gap-2">
          {prevMonth ? (
            <Link href={`/${lang}/monthly-dated/${prevMonth.slug}/${sign.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevMonth}</span>
              <span className="mt-0.5 block text-[15px] font-bold">{monthLabelFor(prevMonth, lang)}</span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
          {nextMonth ? (
            <Link href={`/${lang}/monthly-dated/${nextMonth.slug}/${sign.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextMonth} →</span>
              <span className="mt-0.5 block text-[15px] font-bold">{monthLabelFor(nextMonth, lang)}</span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
        </section>

        <section aria-label={t.prevSign} className="mt-3 flex items-center justify-between gap-2">
          <Link href={`/${lang}/monthly-dated/${month.slug}/${prev.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevSign}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(prev.slug, lang)}</span>
          </Link>
          <Link href={`/${lang}/monthly-dated/${month.slug}/${next.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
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
