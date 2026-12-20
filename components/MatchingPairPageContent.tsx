successfully downloaded text file (SHA: 905a09c0907ca263247c01d762e8eea357032a24)
// components/MatchingPairPageContent.tsx — ek sign-pair ka Kundli Matching
// page (sitemap 15,000 target). /{lang}/matching/<pair>.
// PeriodSignPageContent jaisa pattern: en + hi me poora asli content;
// baaki 8 locale me naam + facts usi bhasha me, guidance English fallback
// (saaf label ke saath). Theme site ke pattern se (useApp, data-theme).
// Score stars nahi — simple "4 / 5" text. Koi price, koi darr, koi
// guarantee, koi fake review/rating nahi.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  contentLangFor,
  isFullContentLocale,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  FACT_LABELS,
  FALLBACK_NOTE,
  type ZodiacSign,
} from "@/lib/seo-index-data";
import {
  PAIR_FREE_LINE,
  PAIR_DISCLAIMER,
  getPairContent,
  neighbourPairs,
  pairSignSlugs,
} from "@/lib/matching-pairs";

const UI = {
  en: {
    allPairs: "All 78 sign pairs",
    compatibilityScore: "Compatibility score",
    outOf: "out of 5",
    strengths: "What works well",
    watchOut: "Watch out for",
    guidance: "Guidance",
    moreMatching: "More matching",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevPair: "Previous pair",
    nextPair: "Next pair",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
  },
  hi: {
    allPairs: "सभी 78 राशि-जोड़ियाँ",
    compatibilityScore: "मिलान स्कोर",
    outOf: "5 में से",
    strengths: "क्या अच्छा चलता है",
    watchOut: "किस बात पर ध्यान दें",
    guidance: "मार्गदर्शन",
    moreMatching: "और मिलान",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevPair: "पिछली जोड़ी",
    nextPair: "अगली जोड़ी",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
  },
} as const;

function signFacts(sign: ZodiacSign, lang: string) {
  const elementName = ELEMENT_NAMES[sign.element]?.[lang] || sign.element;
  const planetName = PLANET_NAMES[planetKeyFor(sign)]?.[lang] || sign.rulingPlanet;
  return { elementName, planetName };
}

export default function MatchingPairPageContent({
  lang,
  pair,
  slug,
}: {
  lang: string;
  pair: { a: ZodiacSign; b: ZodiacSign };
  slug: string;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const nameA = signNameFor(pair.a.slug, lang);
  const nameB = signNameFor(pair.b.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = !isFullContentLocale(lang);
  const { prev, next } = neighbourPairs(slug);
  const prevSlugs = pairSignSlugs(prev);
  const nextSlugs = pairSignSlugs(next);
  const content = getPairContent(slug);
  const text = content?.[cl];
  const factsA = signFacts(pair.a, lang);
  const factsB = signFacts(pair.b, lang);

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  const pairLabel = (slugs: [string, string] | undefined) =>
    slugs ? `${signNameFor(slugs[0], lang)} + ${signNameFor(slugs[1], lang)}` : "";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FEF8EF] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href={`/${lang}/matching-pairs`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allPairs}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {nameA} + {nameB}
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {nameA} + {nameB}
        </h1>

        {text && (
          <p className="mt-3">
            <span className={`text-[14px] font-semibold ${muted}`}>{t.compatibilityScore}: </span>
            <span className="text-[22px] font-extrabold text-[#ff6b00]">
              {text.score} / 5
            </span>
            <span className={`text-[14px] ${muted}`}> {t.outOf}</span>
          </p>
        )}

        <section aria-label={`${nameA} + ${nameB}`} className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            { sign: pair.a, name: nameA, facts: factsA },
            { sign: pair.b, name: nameB, facts: factsB },
          ].map(({ sign, name, facts }) => (
            <div key={sign.slug} className={`rounded-2xl border p-4 ${card}`}>
              <p className="text-[17px] font-extrabold">{name}</p>
              <p className={`mt-2 text-[14px] leading-relaxed ${body}`}>
                <span className={`font-semibold ${muted}`}>{labels.dates}: </span>
                {sign.dateRange}
              </p>
              <p className={`mt-1 text-[14px] leading-relaxed ${body}`}>
                <span className={`font-semibold ${muted}`}>{labels.element}: </span>
                {facts.elementName}
              </p>
              <p className={`mt-1 text-[14px] leading-relaxed ${body}`}>
                <span className={`font-semibold ${muted}`}>{labels.ruler}: </span>
                {facts.planetName}
              </p>
            </div>
          ))}
        </section>

        {text && (
          <section aria-label={`${nameA} + ${nameB}`} className={`mt-6 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold">{t.strengths}</h2>
            <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>{text.strengths}</p>
            <h3 className="mt-5 text-[16px] font-extrabold">{t.watchOut}</h3>
            <p className={`mt-1 text-[16px] leading-relaxed ${body}`}>{text.watchOut}</p>
            <h3 className="mt-5 text-[16px] font-extrabold">{t.guidance}</h3>
            <p className={`mt-1 text-[16px] leading-relaxed ${body}`}>{text.guidance}</p>
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
              {PAIR_FREE_LINE[cl]}
            </p>
          </section>
        )}

        {isFallback && (
          <p className={`mt-6 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {FALLBACK_NOTE[lang]}{" "}
            <Link href={`/hi/matching/${slug}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
              {t.readHindi}
            </Link>
          </p>
        )}

        <section aria-label={t.moreMatching} className="mt-8 flex items-center justify-between gap-2">
          <Link href={`/${lang}/matching/${prev}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevPair}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{pairLabel(prevSlugs)}</span>
          </Link>
          <Link href={`/${lang}/matching/${next}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextPair} →</span>
            <span className="mt-0.5 block text-[15px] font-bold">{pairLabel(nextSlugs)}</span>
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
          <Link href={`/${lang}/chat/kriti`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{t.chatCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.chatSub}</span>
          </Link>
        </section>

        {lang === "hinglish" && (
          <p className={`mt-6 text-[15px] leading-relaxed ${body}`}>
            Guna milan ka number samajhna hai?{" "}
            <Link href="/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain" className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
              28 Guna Milan Hai Kya Shadi Kar Sakte Hain? — poora sach padhein
            </Link>
          </p>
        )}

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {PAIR_DISCLAIMER[cl]}
        </p>
      </main>
      <SiteBottomNav />
    </div>
  );
}
