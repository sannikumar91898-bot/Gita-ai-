// components/YearlySignPageContent.tsx — ek rashi ka Yearly Rashifal
// 2026 / 2027 page. /{lang}/yearly-2026/<sign> aur /{lang}/yearly-2027/<sign>.
// Period sign page (components/PeriodSignPageContent.tsx) jaisa hi pattern:
// en + hi me poora asli content; baaki 8 locale me naam + facts usi bhasha
// me, guidance English fallback (saaf label ke saath). Theme site ke
// pattern se (useApp, data-theme).
// FAQ: SANNI ke Google People Also Ask research se (2026-12-08) — har
// rashi/saal ke 4 sawal (lib/yearly-faqs.ts), page ke neeche FAQ section
// + FAQPage JSON-LD schema.
"use client";

import Link from "next/link";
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
  YEARLY_FREE_LINE,
  YEARLY_NAMES,
  YEARLY_YEARS,
  getYearlyContent,
  type YearlyYear,
} from "@/lib/yearly-rashifal";
import { yearlyFaqs } from "@/lib/yearly-faqs";
import { yearlySections2027 } from "@/lib/yearly-sections";

const UI = {
  en: {
    allSigns: "All 12 zodiac signs",
    focus: "Focus",
    guidance: "Guidance",
    remedy: "Simple remedy",
    moreRashifal: "More rashifal for this sign",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    matchingCta: "Check Kundli Matching",
    matchingSub: "36 Guna Milan score — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    prevSign: "Previous sign",
    nextSign: "Next sign",
    readHindi: "Read in Hindi",
    faqTitle: "Frequently asked questions",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    allSigns: "सभी 12 राशियाँ",
    focus: "मुख्य बात",
    guidance: "मार्गदर्शन",
    remedy: "आसान उपाय",
    moreRashifal: "इस राशि का और राशिफल",
    daily: "दैनिक",
    weekly: "साप्ताहिक",
    monthly: "मासिक",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    matchingCta: "कुंडली मिलान देखें",
    matchingSub: "36 गुण मिलान स्कोर — फ्री।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    prevSign: "पिछली राशि",
    nextSign: "अगली राशि",
    readHindi: "हिंदी में पढ़ें",
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
} as const;

export default function YearlySignPageContent({
  lang,
  sign,
  year,
}: {
  lang: string;
  sign: ZodiacSign;
  year: YearlyYear;
}) {
  const isDark = false; // cream-kesariya lock
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const name = signNameFor(sign.slug, lang);
  const labels = FACT_LABELS[lang] || FACT_LABELS.en;
  const isFallback = !isFullContentLocale(lang);
  const { prev, next } = neighbourSigns(sign.slug);
  const content = getYearlyContent(year, sign.slug);
  const text = content?.[cl];
  const yearName = YEARLY_NAMES[year][cl];
  const elementName = ELEMENT_NAMES[sign.element]?.[lang] || sign.element;
  const planetName = PLANET_NAMES[planetKeyFor(sign)]?.[lang] || sign.rulingPlanet;
  const otherYear = YEARLY_YEARS.find((y) => y !== year)!;
  const faqs = yearlyFaqs(year, sign, lang);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FFFBF5] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <nav aria-label="Breadcrumb" className={`text-[13px] ${muted}`}>
          <Link href={`/${lang}/yearly-${year}`} className="hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
            {t.allSigns}
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">
            {name} ({sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1)})
          </span>
        </nav>

        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight text-[#9A3412]">
          {name} {yearName}
        </h1>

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
          <section aria-label={yearName} className={`mt-6 rounded-2xl border p-5 ${card}`}>
            <h2 className="text-[19px] font-extrabold">{t.focus}</h2>
            <p className={`mt-2 text-[16px] font-semibold leading-relaxed ${body}`}>{text.focus}</p>
            <h3 className="mt-5 text-[16px] font-extrabold">{t.guidance}</h3>
            <p className={`mt-1 text-[16px] leading-relaxed ${body}`}>{text.guidance}</p>
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/40 bg-orange-950/30 text-slate-200" : "border-orange-100 bg-orange-50 text-slate-700"}`}>
              <strong>{t.remedy}:</strong> {text.remedy}
            </p>
            <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-orange-900/50 bg-orange-950/30 text-orange-200" : "border-orange-200 bg-orange-50 text-[#b34700]"}`}>
              {YEARLY_FREE_LINE[year][cl]}
            </p>
          </section>
        )}

        {year===2027 && yearlySections2027(lang,name,planetName,elementName).map((sec,i)=>(
          <section key={sec.h2} aria-label={sec.h2} className={`mt-5 rounded-2xl border border-[#FED7AA] bg-white p-5`}>
            <h2 className="text-[19px] font-extrabold text-[#9A3412]">{i+1}. {sec.h2}</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[#1F2937]">{sec.body}</p>
          </section>
        ))}

        {isFallback && year!==2027 && (
          <p className={`mt-6 rounded-xl border px-4 py-3 text-[14px] leading-relaxed ${isDark ? "border-amber-900/50 bg-amber-950/30 text-amber-200" : "border-amber-200 bg-amber-50 text-amber-900"}`}>
            {FALLBACK_NOTE[lang]}{" "}
            <Link href={`/hi/yearly-${year}/${sign.slug}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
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
            <Link href={`/${lang}/yearly-${otherYear}/${sign.slug}`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {YEARLY_NAMES[otherYear][cl]}
            </Link>
          </div>
        </section>

        <section aria-label={t.allSigns} className="mt-8 flex items-center justify-between gap-2">
          <Link href={`/${lang}/yearly-${year}/${prev.slug}`} className={`flex-1 rounded-2xl border p-4 transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
            <span className={`block text-[12px] font-semibold ${muted}`}>← {t.prevSign}</span>
            <span className="mt-0.5 block text-[15px] font-bold">{signNameFor(prev.slug, lang)}</span>
          </Link>
          <Link href={`/${lang}/yearly-${year}/${next.slug}`} className={`flex-1 rounded-2xl border p-4 text-right transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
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
          <Link href={`/${lang}/chat/gita`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{t.chatCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.chatSub}</span>
          </Link>
        </section>

        <section aria-label={t.faqTitle} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.faqTitle}</h2>
          {faqs.map((faq) => (
            <div key={faq.q} className={`mt-4 rounded-2xl border p-5 ${card}`}>
              <h3 className="text-[16px] font-extrabold">{faq.q}</h3>
              <p className={`mt-1 text-[15px] leading-relaxed ${body}`}>{faq.a}</p>
              <p className="mt-2">
                <Link href={`/${lang}${faq.link.href}`} className="font-bold text-[#ff6b00] underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">
                  {faq.link.label}
                </Link>
              </p>
            </div>
          ))}
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {t.disclaimer}
        </p>
      </main>
      <SiteBottomNav active="daily" />
    </div>
  );
}
