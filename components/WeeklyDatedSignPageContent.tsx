// components/WeeklyDatedSignPageContent.tsx — ek rashi ka dated Weekly
// Rashifal (2026 ka ek khaas hafta). /{lang}/weekly-dated/2026-wNN/<sign>.
// PeriodSignPageContent jaisa pattern: en + hi me poora asli content;
// baaki 8 locale me naam + facts usi bhasha me, guidance English fallback
// (saaf label ke saath). Theme site ke pattern se (useApp, data-theme).
// Page par hafte ki date-range + us hafte ki Moon phase (real computation)
// dikhti hai; prev/next week (same sign) aur prev/next sign ke links hain.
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
  WEEKLY_DATED_FREE_LINE,
  WEEKLY_DATED_NAME,
  getWeeklyDatedContent,
  moonPhaseForWeek,
  prevWeek,
  nextWeek,
  currentWeek,
  type WeeklyDatedWeek,
} from "@/lib/weekly-dated";

const UI = {
  en: {
    allWeeks: "All weeks of 2026–2027",
    moonPhase: "Moon phase",
    week: "Week",
    focus: "Focus",
    guidance: "Guidance",
    remedy: "Simple remedy",
    moreRashifal: "More rashifal for this sign",
    daily: "Daily",
    currentWeekly: "This week",
    monthly: "Monthly",
    monthlyDated: "Monthly dated",
    yearly: "Yearly",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    currentWeekBanner: "This is an earlier week. See this week's rashifal",
    prevWeek: "Previous week",
    nextWeek: "Next week",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    allWeeks: "2026–2027 के सभी हफ्ते",
    moonPhase: "चंद्रमा की स्थिति",
    week: "हफ्ता",
    focus: "मुख्य बात",
    guidance: "मार्गदर्शन",
    remedy: "आसान उपाय",
    moreRashifal: "इस राशि का और राशिफल",
    daily: "दैनिक",
    currentWeekly: "इस हफ्ते",
    monthly: "मासिक",
    monthlyDated: "महीने का राशिफल",
    yearly: "साल का राशिफल",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    currentWeekBanner: "यह पिछला हफ्ता है। इस हफ्ते का राशिफल देखें",
    prevWeek: "पिछला हफ्ता",
    nextWeek: "अगला हफ्ता",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
  hinglish: {
    allWeeks: "2026–2027 ke sabhi hafte", moonPhase: "Chandra ki sthiti", week: "Hafta",
    focus: "Mukhya baat", guidance: "Margdarshan", remedy: "Aasan upay",
    moreRashifal: "Is rashi ka aur rashifal", daily: "Dainik", currentWeekly: "Is hafte",
    monthly: "Masik", monthlyDated: "Mahine ka rashifal", yearly: "Saal ka rashifal",
    kundliCta: "Apni muft kundli banayein", kundliSub: "Lagna, grahon ki sthiti aur Vimshottari Dasha — muft.",
    matchingCta: "Kundli milan dekhein", matchingSub: "36 gun milan score — free.",
    chatCta: "Jyotishi se chat karein", chatSub: "Pehli chat FREE — koi per-minute charge nahi, 100% private.",
    currentWeekBanner: "Yeh pichhla hafta hai. Is hafte ka rashifal dekhein", prevWeek: "Pichhla hafta", nextWeek: "Agla hafta", prevSign: "Pichhli rashi", nextSign: "Agli rashi",
    readHindi: "Hindi me padhein", disclaimerTitle: "Kripya dhyan dein",
    disclaimer: "Yeh aapki surya rashi par aadharit samanya margdarshan hai, aapke jeevan ki bhavishyavani nahi. Vyaktigat jaankari ke liye aapki poori kundli, surya rashi se zyada mayne rakhti hai.",
  },
} as const;

export default function WeeklyDatedSignPageContent({
  lang,
  sign,
  week,
}: {
  lang: string;
  sign: ZodiacSign;
  week: WeeklyDatedWeek;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = lang === "hinglish" ? "hinglish" as const : contentLangFor(lang);
  const t = UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = lang !== "hinglish" && !isFullContentLocale(lang);
  const { prev, next } = neighbourSigns(sign.slug);
  const content = getWeeklyDatedContent(week.slug, sign.slug);
  const text = content?.[cl];
  const periodName = WEEKLY_DATED_NAME[cl];
  const range = cl === "hi" ? week.labelHi : week.labelEn;
  const moon = moonPhaseForWeek(week);
  const moonName = moon[cl];
  const prevW = prevWeek(week);
  const nextW = nextWeek(week);
  const nowWeek = currentWeek();
  const isCurrentWeek = nowWeek?.slug === week.slug;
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
          <Link href={`/${lang}/weekly-dated`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allWeeks}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {name} ({sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1)})
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {name} {periodName}
        </h1>
        <p className={`mt-1 text-[14px] ${muted}`}>
          {t.week} {week.weekNumber}: {range}
        </p>
        <p className={`mt-1 text-[14px] font-semibold ${muted}`}>
          {t.moonPhase}: {moonName}
        </p>

        {/* Audit fix (2026-12-30): purane hafte ke page se current hafte
            ke usi rashi wale page ka saaf link, taaki Google se aaya user
            purane rashifal par atka na rahe. Prev/next link neeche pehle
            se hain. */}
        {!isCurrentWeek && nowWeek && (
          <Link
            href={`/${lang}/weekly-dated/${nowWeek.slug}/${sign.slug}`}
            className={`mt-4 block rounded-2xl border-2 border-[#EA580C] px-4 py-3 text-[15px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#EA580C] ${isDark ? "bg-[#151d2c] text-orange-200" : "bg-[#FFF8EB] text-[#9A3412]"}`}
          >
            {t.currentWeekBanner}: {cl === "hi" ? nowWeek.labelHi : nowWeek.labelEn} →
          </Link>
        )}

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
          <section aria-label={periodName} className={`mt-6 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold">{t.focus}</h2>
            <p className={`mt-2 text-[16px] font-semibold leading-relaxed ${body}`}>{text.focus}</p>
            <h3 className="mt-5 text-[16px] font-extrabold">{t.guidance}</h3>
            <p className={`mt-1 text-[16px] leading-relaxed ${body}`}>{text.guidance}</p>
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/40 bg-orange-950/30 text-slate-200" : "border-orange-100 bg-orange-50 text-slate-700"}`}>
              <strong>{t.remedy}:</strong> {text.remedy}
            </p>
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
              {WEEKLY_DATED_FREE_LINE[cl]}
            </p>
          </section>
        )}

        {isFallback && (
          <p className={`mt-6 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {FALLBACK_NOTE[lang]}{" "}
            <Link href={`/hi/weekly-dated/${week.slug}/${sign.slug}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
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
              {t.currentWeekly}
            </Link>
            <Link href={`/${lang}/monthly/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.monthly}
            </Link>
            <Link href={`/${lang}/monthly-dated/${week.endDate.slice(0, 7)}/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.monthlyDated} {week.endDate.slice(0, 4)}
            </Link>
            <Link href={`/${lang}/yearly-${week.endDate.slice(0, 4)}/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.yearly} {week.endDate.slice(0, 4)}
            </Link>
          </div>
        </section>

        <section aria-label={t.allWeeks} className="mt-8 grid gap-2 sm:grid-cols-2">
          {prevW ? (
            <Link href={`/${lang}/weekly-dated/${prevW.slug}/${sign.slug}`} className={`rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevWeek}</span>
              <span className="mt-0.5 block text-[15px] font-bold">{cl === "hi" ? prevW.labelHi : prevW.labelEn}</span>
            </Link>
          ) : (
            <Link href={`/${lang}/weekly-dated`} className={`rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevWeek}</span>
              <span className="mt-0.5 block text-[15px] font-bold">{t.allWeeks}</span>
            </Link>
          )}
          {nextW ? (
            <Link href={`/${lang}/weekly-dated/${nextW.slug}/${sign.slug}`} className={`rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextWeek} →</span>
              <span className="mt-0.5 block text-[15px] font-bold">{cl === "hi" ? nextW.labelHi : nextW.labelEn}</span>
            </Link>
          ) : (
            <Link href={`/${lang}/weekly-dated`} className={`rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextWeek} →</span>
              <span className="mt-0.5 block text-[15px] font-bold">{t.allWeeks}</span>
            </Link>
          )}
        </section>

        <section aria-label={t.allWeeks} className="mt-4 flex items-center justify-between gap-2">
          <Link href={`/${lang}/weekly-dated/${week.slug}/${prev.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevSign}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(prev.slug, lang)}</span>
          </Link>
          <Link href={`/${lang}/weekly-dated/${week.slug}/${next.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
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
