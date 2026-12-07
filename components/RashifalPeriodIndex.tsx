// components/RashifalPeriodIndex.tsx — Weekly / Monthly / Love / Finance
// index page (Issue #7): 12 rashiyon ki list + dusre rashifal ke links.
// /{lang}/{period} — metadata app/[lang]/{period}/page.tsx se aati hai.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  ZODIAC_SIGNS,
  signNameFor,
  contentLangFor,
} from "@/lib/seo-index-data";
import {
  PERIOD_FREE_LINE,
  PERIOD_NAMES,
  RASHIFAL_PERIODS,
  type RashifalPeriod,
} from "@/lib/rashifal-periods";

const UI = {
  en: {
    chooseSign: "Choose your sign",
    read: "Read",
    otherRashifal: "Other rashifal",
    daily: "Daily Rashifal",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    chooseSign: "अपनी राशि चुनें",
    read: "पढ़ें",
    otherRashifal: "और राशिफल",
    daily: "दैनिक राशिफल",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
} as const;

const PERIOD_SHORT: Record<RashifalPeriod, { en: string; hi: string }> = {
  weekly: { en: "Weekly", hi: "साप्ताहिक" },
  monthly: { en: "Monthly", hi: "मासिक" },
  love: { en: "Love", hi: "प्रेम" },
  finance: { en: "Finance", hi: "आर्थिक" },
};

export default function RashifalPeriodIndex({
  lang,
  period,
}: {
  lang: string;
  period: RashifalPeriod;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const periodName = PERIOD_NAMES[period][cl];

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FEF8EF] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {periodName}
        </h1>
        <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
          {PERIOD_FREE_LINE[period][cl]}
        </p>

        <section aria-label={t.chooseSign} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.chooseSign}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {ZODIAC_SIGNS.map((sign) => (
              <Link
                key={sign.slug}
                href={`/${lang}/${period}/${sign.slug}`}
                className={`rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}
              >
                <span className="block text-[16px] font-extrabold">
                  {signNameFor(sign.slug, lang)}
                </span>
                <span className={`mt-0.5 block text-[13px] ${muted}`}>{sign.dateRange}</span>
                <span className="mt-2 block text-[13px] font-bold text-[#ff6b00]">
                  {t.read} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-label={t.otherRashifal} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.otherRashifal}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/daily`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.daily}
            </Link>
            {RASHIFAL_PERIODS.filter((p) => p !== period).map((p) => (
              <Link key={p} href={`/${lang}/${p}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
                {PERIOD_NAMES[p][cl]}
              </Link>
            ))}
          </div>
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {t.disclaimer}
        </p>
      </main>
      <SiteBottomNav active="daily" />
    </div>
  );
}
