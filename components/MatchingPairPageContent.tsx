// components/MatchingPairPageContent.tsx — ek sign-pair ka Kundli Matching
// page (sitemap 15,000 target). /{lang}/matching/<pair>.
// PeriodSignPageContent jaisa pattern: en + hi me poora asli content;
// baaki 8 locale me naam + facts usi bhasha me, guidance English fallback
// (saaf label ke saath). Theme site ke pattern se (useApp, data-theme).
// Score stars nahi — simple "4 / 5" text. Koi price, koi darr, koi
// guarantee, koi fake review/rating nahi.
"use client";

import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  contentLangFor,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  FACT_LABELS,
  type ZodiacSign,
} from "@/lib/seo-index-data";
import {
  PAIR_FREE_LINE,
  PAIR_DISCLAIMER,
  getPairContent,
  neighbourPairs,
  pairSignSlugs,
  reversePairSlug,
} from "@/lib/matching-pairs";
import { pairSection, dateRangeFor } from "@/lib/matching-pair-sections";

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
  const isDark = false; // cream-kesariya theme (SANNI 29 Dec)
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const nameA = signNameFor(pair.a.slug, lang);
  const nameB = signNameFor(pair.b.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const { prev, next } = neighbourPairs(slug);
  const prevSlugs = pairSignSlugs(prev);
  const nextSlugs = pairSignSlugs(next);
  const content = getPairContent(slug);
  const text = content?.[cl];
  const factsA = signFacts(pair.a, lang);
  const factsB = signFacts(pair.b, lang);
  const sec = pairSection(lang, nameA, nameB);
  const reverse = reversePairSlug(slug);
  const showSpecific = lang === "en" || lang === "hi";

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  const pairLabel = (slugs: [string, string] | undefined) =>
    slugs ? `${signNameFor(slugs[0], lang)} + ${signNameFor(slugs[1], lang)}` : "";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FFFBF5] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href={`/${lang}/matching-pairs`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {sec.allPairs}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {nameA} + {nameB}
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#9A3412]">
          {nameA} + {nameB}
        </h1>

        <p className="mt-3 text-[16px] leading-relaxed text-[#1F2937]">{sec.pairIntro}</p>
        {text && (
          <p className="mt-3">
            <span className={`text-[14px] font-semibold ${muted}`}>{sec.score}: </span>
            <span className="text-[22px] font-extrabold text-[#ff6b00]">
              {text.score} / 5
            </span>
            <span className={`text-[14px] ${muted}`}> {sec.outOf}</span>
          </p>
        )}

        <Link
          href={`/${lang}/matching`}
          className="mt-4 flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#EA580C] px-5 py-3 text-center text-[16px] font-extrabold leading-snug text-white shadow-md transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] sm:w-auto"
        >
          {sec.realBirthCta}
        </Link>

        <section aria-label={`${nameA} + ${nameB}`} className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            { sign: pair.a, name: nameA, facts: factsA },
            { sign: pair.b, name: nameB, facts: factsB },
          ].map(({ sign, name, facts }) => (
            <div key={sign.slug} className={`rounded-2xl border p-4 ${card}`}>
              <p className="text-[17px] font-extrabold">{name}</p>
              <p className={`mt-2 text-[14px] leading-relaxed ${body}`}>
                <span className={`font-semibold ${muted}`}>{labels.dates}: </span>
                {dateRangeFor(sign.dateRange, lang)}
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

        {text && showSpecific && (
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



        <section className="mt-6 rounded-2xl border border-[#FED7AA] bg-white p-5 shadow-sm">
          <h2 className="text-[20px] font-extrabold text-[#9A3412]">{sec.ashtakootTitle}</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-[#1F2937]">{sec.ashtakootIntro}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[15px]">
              <thead><tr className="bg-[#9A3412] text-white"><th className="px-3 py-2">{sec.koot}</th><th className="px-3 py-2">{sec.points}</th><th className="px-3 py-2">{sec.meaning}</th></tr></thead>
              <tbody>{sec.rows.map(([name, pts, mean], i) => (
                <tr key={name} className={i % 2 ? "bg-[#FFFBF5]" : "bg-white"}><td className="px-3 py-2 font-bold text-[#9A3412]">{name}</td><td className="px-3 py-2">{pts}</td><td className="px-3 py-2 text-[#1F2937]">{mean}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <h3 className="mt-5 text-[17px] font-extrabold text-[#9A3412]">{sec.directionTitle}</h3>
          <p className="mt-1 text-[16px] leading-relaxed text-[#1F2937]">{sec.direction}</p>
          {reverse && reverse !== slug && (
            <Link href={`/${lang}/matching/${reverse}`} className="mt-3 inline-flex min-h-[44px] items-center rounded-full border border-[#FED7AA] bg-[#FFFBF5] px-4 py-2 font-bold text-[#EA580C]">{sec.reverseLink}: {nameB} + {nameA}</Link>
          )}
          <h3 className="mt-5 text-[17px] font-extrabold text-[#9A3412]">{sec.manglikTitle}</h3>
          <p className="mt-1 text-[16px] leading-relaxed text-[#1F2937]">{sec.manglik}</p>
          <p className="mt-4 rounded-xl border border-[#FED7AA] bg-[#FFFBF5] px-4 py-3 text-[15px] font-semibold text-[#9A3412]">{sec.freeLine}</p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#FED7AA] bg-white p-5 shadow-sm">
          <h2 className="text-[20px] font-extrabold text-[#9A3412]">{sec.faqTitle}</h2>
          {sec.faq.map(([q, a]) => (
            <div key={q} className="mt-4"><h3 className="text-[16px] font-extrabold text-[#1F2937]">{q}</h3><p className="mt-1 text-[16px] leading-relaxed text-[#1F2937]">{a}</p></div>
          ))}
        </section>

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
            <span className="block text-[16px] font-extrabold">{sec.matchingCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.matchingSub}</span>
          </Link>
          <Link href={`/${lang}/kundli`} className="rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] p-5 text-white shadow-md transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]">
            <span className="block text-[16px] font-extrabold">{sec.kundliCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.kundliSub}</span>
          </Link>
          <Link href={`/${lang}/chat/kriti`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{sec.chatCta}</span>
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
          <strong>{sec.disclaimerTitle}:</strong> {sec.disclaimer}
        </p>
      </main>
      <SiteBottomNav />
    </div>
  );
}
