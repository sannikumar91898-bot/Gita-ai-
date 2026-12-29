// components/GemstoneSignPageContent.tsx — ek rashi ka Gemstone page.
// /{lang}/gemstone/<sign>. Daily/Weekly sign page jaisa hi pattern:
// en + hi me poora asli content; baaki 8 locale me naam + facts usi
// bhasha me, guidance English fallback (saaf label ke saath). Theme site
// ke pattern se (useApp, data-theme). Tone calm/hopeful — koi darr,
// dosh panic, exact-date promise ya fixed price nahi. Ratna ki keemat
// kahin nahi. FREE, no login.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  contentLangFor,
  neighbourSigns,
  signNameFor,
  planetKeyFor,
  ELEMENT_NAMES,
  PLANET_NAMES,
  FACT_LABELS,
  type ZodiacSign,
} from "@/lib/seo-index-data";
import {
  GEMSTONE_FREE_LINE,
  GEMSTONE_LABELS,
  gemstoneSections,
  getGemstoneContent,
} from "@/lib/gemstone-signs";

const UI = {
  en: {
    allSigns: "All 12 zodiac signs",
    primaryStone: "Primary stone",
    benefits: "Benefits",
    howToWear: "How it is usually worn",
    caution: "Before you wear it",
    moreForSign: "More for this sign",
    daily: "Daily",
    weekly: "Weekly",
    remedies: "Remedies",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    readHindi: "Read in Hindi",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general traditional guidance about gemstones, not a prediction and not medical advice. Whether a stone suits you depends on your full kundli — please check with a good astrologer first.",
  },
  hi: {
    allSigns: "सभी 12 राशियाँ",
    primaryStone: "मुख्य रत्न",
    benefits: "लाभ",
    howToWear: "आमतौर पर कैसे पहना जाता है",
    caution: "पहनने से पहले",
    moreForSign: "इस राशि के लिए और",
    daily: "दैनिक",
    weekly: "साप्ताहिक",
    remedies: "उपाय",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    readHindi: "हिंदी में पढ़ें",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह रत्नों के बारे में सामान्य पारंपरिक मार्गदर्शन है, भविष्यवाणी नहीं और चिकित्सा सलाह भी नहीं। कोई रत्न आपको सूट करता है या नहीं, यह आपकी पूरी कुंडली पर निर्भर करता है — कृपया पहले किसी अच्छे ज्योतिषी से जाँचवाएँ।",
  },
} as const;

export default function GemstoneSignPageContent({
  lang,
  sign,
}: {
  lang: string;
  sign: ZodiacSign;
}) {
  useApp();
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const { prev, next } = neighbourSigns(sign.slug);
  const content = getGemstoneContent(sign.slug);
  const text = content?.[cl];
  const elementName = ELEMENT_NAMES[sign.element]?.[lang] || sign.element;
  const planetName = PLANET_NAMES[planetKeyFor(sign)]?.[lang] || sign.rulingPlanet;
  const stoneName = text?.stone ?? content?.en.stone ?? "";

  const card = "border-[#FED7AA] bg-white shadow-sm";
  const muted = "text-slate-500";
  const body = "text-[#1F2937]";
  const sections = gemstoneSections(sign.slug, lang, name, planetName);
  const lb = GEMSTONE_LABELS[lang] || GEMSTONE_LABELS.en;

  return (
    <div className="min-h-screen w-full bg-[#FFFBF5] pb-36 font-sans text-[#1F2937]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href={`/${lang}/gemstone`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allSigns}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {name} ({sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1)})
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#9A3412]">
          {name} {cl === "hi" ? "राशि का रत्न" : "Gemstone"}
        </h1>

        <section aria-label={t.primaryStone} className="mt-5 grid grid-cols-2 gap-2">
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
          <div className={`rounded-2xl border px-3 py-3 ${card}`}>
            <p className={`text-[12px] font-semibold ${muted}`}>{t.primaryStone}</p>
            <p className="mt-1 text-[14px] font-bold">{stoneName}</p>
          </div>
        </section>

        {sections.map((sec, i) => (
          <section key={sec.heading} aria-label={sec.heading} className={`mt-5 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold text-[#9A3412]">{i + 1}. {sec.heading}</h2>
            <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>{sec.body}</p>
            {i === 0 && (
              <p className="mt-3 text-[15px] font-bold text-[#9A3412]">{lb.planet}: {planetName} • {t.primaryStone}: {stoneName}</p>
            )}
          </section>
        ))}
        <p className="mt-5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-[14px] leading-relaxed text-[#b34700]">
          {GEMSTONE_FREE_LINE[cl]}
        </p>


        <section aria-label={t.moreForSign} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.moreForSign}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/daily/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.daily}
            </Link>
            <Link href={`/${lang}/weekly/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.weekly}
            </Link>
            <Link href={`/${lang}/remedies`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.remedies}
            </Link>
          </div>
        </section>

        <section aria-label={t.allSigns} className="mt-8 flex items-center justify-between gap-2">
          <Link href={`/${lang}/gemstone/${prev.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevSign}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(prev.slug, lang)}</span>
          </Link>
          <Link href={`/${lang}/gemstone/${next.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>{t.nextSign} →</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(next.slug, lang)}</span>
          </Link>
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <Link href={`/${lang}/matching`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] bg-white hover:bg-orange-50`}>
            <span className="block text-[16px] font-extrabold">{t.matchingCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.matchingSub}</span>
          </Link>
          <Link href={`/${lang}/kundli`} className="rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] p-5 text-white shadow-md transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]">
            <span className="block text-[16px] font-extrabold">{t.kundliCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.kundliSub}</span>
          </Link>
          <Link href={`/${lang}/chat`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] bg-white hover:bg-orange-50`}>
            <span className="block text-[16px] font-extrabold">{t.chatCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.chatSub}</span>
          </Link>
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed bg-white text-slate-600 border border-[#FED7AA]`}>
          <strong>{t.disclaimerTitle}:</strong> {t.disclaimer}
        </p>
      </main>
      <SiteBottomNav active="daily" />
    </div>
  );
}
