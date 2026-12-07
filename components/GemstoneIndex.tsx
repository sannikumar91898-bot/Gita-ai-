// components/GemstoneIndex.tsx — Gemstone index page:
// 12 rashiyon ki list, har ek ke saath uska primary ratna.
// /{lang}/gemstone — metadata app/[lang]/gemstone/page.tsx se aati hai.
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
  GEMSTONE_FREE_LINE,
  getGemstoneContent,
} from "@/lib/gemstone-signs";

const UI = {
  en: {
    title: "Gemstones by Zodiac Sign",
    chooseSign: "Choose your sign",
    read: "Read",
    otherPages: "More pages",
    daily: "Daily Rashifal",
    weekly: "Weekly Rashifal",
    remedies: "Remedies",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general traditional guidance about gemstones, not a prediction and not medical advice. Whether a stone suits you depends on your full kundli — please check with a good astrologer first.",
  },
  hi: {
    title: "राशि के अनुसार रत्न",
    chooseSign: "अपनी राशि चुनें",
    read: "पढ़ें",
    otherPages: "और पेज",
    daily: "दैनिक राशिफल",
    weekly: "साप्ताहिक राशिफल",
    remedies: "उपाय",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह रत्नों के बारे में सामान्य पारंपरिक मार्गदर्शन है, भविष्यवाणी नहीं और चिकित्सा सलाह भी नहीं। कोई रत्न आपको सूट करता है या नहीं, यह आपकी पूरी कुंडली पर निर्भर करता है — कृपया पहले किसी अच्छे ज्योतिषी से जाँचवाएँ।",
  },
} as const;

export default function GemstoneIndex({ lang }: { lang: string }) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = UI[cl];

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
          {t.title}
        </h1>
        <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
          {GEMSTONE_FREE_LINE[cl]}
        </p>

        <section aria-label={t.chooseSign} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.chooseSign}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {ZODIAC_SIGNS.map((sign) => {
              const content = getGemstoneContent(sign.slug);
              const stone = content?.[cl].stone ?? content?.en.stone ?? "";
              return (
                <Link
                  key={sign.slug}
                  href={`/${lang}/gemstone/${sign.slug}`}
                  className={`rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}
                >
                  <span className="block text-[16px] font-extrabold">
                    {signNameFor(sign.slug, lang)}
                  </span>
                  <span className={`mt-0.5 block text-[13px] ${muted}`}>{sign.dateRange}</span>
                  <span className="mt-1 block text-[14px] font-bold text-[#ff6b00]">
                    {stone}
                  </span>
                  <span className="mt-2 block text-[13px] font-bold text-[#ff6b00]">
                    {t.read} →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-label={t.otherPages} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.otherPages}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/daily`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.daily}
            </Link>
            <Link href={`/${lang}/weekly`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.weekly}
            </Link>
            <Link href={`/${lang}/remedies`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.remedies}
            </Link>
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
