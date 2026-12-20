successfully downloaded text file (SHA: 0ca0bbb94fe9709553f388525a5a7aa5dba87891)
// components/MatchingPairIndex.tsx — Kundli Matching sign-pair index page:
// 78 pairs ki list (sign naam + score), FREE line, disclaimer.
// /{lang}/matching-pairs — 10 locales me.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  signNameFor,
  contentLangFor,
} from "@/lib/seo-index-data";
import {
  PAIR_SLUGS,
  PAIR_FREE_LINE,
  PAIR_DISCLAIMER,
  MATCHING_PAIRS_INDEX_META,
  getPairContent,
  pairSignSlugs,
} from "@/lib/matching-pairs";

const UI = {
  en: {
    choosePair: "Choose two signs",
    read: "Read",
    score: "Score",
    outOf: "out of 5",
    matchingTool: "Kundli Matching tool",
    kundliTool: "Free Kundli",
    chatTool: "Chat with an astrologer",
    disclaimerTitle: "Please note",
  },
  hi: {
    choosePair: "दो राशियाँ चुनें",
    read: "पढ़ें",
    score: "स्कोर",
    outOf: "5 में से",
    matchingTool: "कुंडली मिलान टूल",
    kundliTool: "फ्री कुंडली",
    chatTool: "ज्योतिषी से चैट करें",
    disclaimerTitle: "कृपया ध्यान दें",
  },
} as const;

export default function MatchingPairIndex({
  lang,
}: {
  lang: string;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const meta = MATCHING_PAIRS_INDEX_META[cl];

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
          {meta.title.replace(" – GitaTalk", "")}
        </h1>
        <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
          {PAIR_FREE_LINE[cl]}
        </p>

        <section aria-label={t.choosePair} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.choosePair}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {PAIR_SLUGS.map((slug) => {
              const slugs = pairSignSlugs(slug);
              const score = getPairContent(slug)?.en.score;
              if (!slugs || score === undefined) return null;
              return (
                <Link
                  key={slug}
                  href={`/${lang}/matching/${slug}`}
                  className={`rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}
                >
                  <span className="block text-[16px] font-extrabold">
                    {signNameFor(slugs[0], lang)} + {signNameFor(slugs[1], lang)}
                  </span>
                  <span className={`mt-0.5 block text-[13px] ${muted}`}>
                    {t.score}: <strong className="text-[#ff6b00]">{score} / 5</strong> {t.outOf}
                  </span>
                  <span className="mt-2 block text-[13px] font-bold text-[#ff6b00]">
                    {t.read} →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-label={t.matchingTool} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.matchingTool}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/matching`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.matchingTool}
            </Link>
            <Link href={`/${lang}/kundli`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.kundliTool}
            </Link>
            <Link href={`/${lang}/chat/kriti`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.chatTool}
            </Link>
            {lang === "hinglish" && (
              <Link href="/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain" className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
                28 Guna Milan — Shadi Kar Sakte Hain?
              </Link>
            )}
          </div>
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {PAIR_DISCLAIMER[cl]}
        </p>
      </main>
      <SiteBottomNav />
    </div>
  );
}
