// app/[lang]/astrologers/[slug]/page.tsx — ek AI astrologer persona ka profile.
// 4 slugs x 10 locales = 40 URLs (sitemap section 3).
// Language rule (PR-1 jaisa): en + hi me poora asli content; kn me Gita
// page poora Kannada (baaki persona queue me); baaki locale me naam +
// specialty + rating + experience (facts) aur English guidance,
// FALLBACK_NOTE (lib/seo-index-data.ts, pehle se localized) ke saath.
// Chat link: /{lang}/chat/{chatId} — guests ko chat page khud login-first
// flow par bhejta hai (PR #4), isliye yahan alag login link nahi chahiye.
// Koi fake review/count nahi, koi price nahi. FAQPage JSON-LD included.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import {
  ASTROLOGERS,
  getAstrologer,
  SITE_URL,
  FALLBACK_NOTE,
  contentLangFor,
  isFullContentLocale,
} from "@/lib/seo-index-data";

export const dynamicParams = false;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    ASTROLOGERS.map((a) => ({ lang, slug: a.slug }))
  );
}

const UI = {
  en: {
    aiNote:
      "This is one of GitaTalk's AI astrologer personas, not a real person. She gives guidance, not guaranteed predictions. First chat FREE — no per-minute meter, and your details stay 100% private.",
    expertise: "Expertise",
    bestFor: "Ask her about",
    faq: "Frequently asked questions",
    chatCta: "Start free chat",
    other: "Other astrologers",
    back: "See all astrologers",
    rating: "Rating",
    experience: "Experience",
  },
  hi: {
    aiNote:
      "ये GitaTalk की AI ज्योतिषी पर्सोना हैं, असली इंसान नहीं। वे मार्गदर्शन देती हैं, पक्की भविष्यवाणी नहीं। पहली चैट FREE है — कोई प्रति-मिनट चार्ज नहीं, और आपकी जानकारी 100% प्राइवेट रहती है।",
    expertise: "विशेषज्ञता",
    bestFor: "इन सवालों के लिए पूछें",
    faq: "अक्सर पूछे जाने वाले सवाल",
    chatCta: "मुफ्त चैट शुरू करें",
    other: "अन्य ज्योतिषी",
    back: "सभी ज्योतिषी देखें",
    rating: "रेटिंग",
    experience: "अनुभव",
  },
  kn: {
    aiNote:
      "ಇವರು GitaTalk ನ AI ಜ್ಯೋತಿಷಿ ವ್ಯಕ್ತಿತ್ವ, ನಿಜವಾದ ವ್ಯಕ್ತಿ ಅಲ್ಲ. ಅವರು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ, ಖಚಿತ ಭವಿಷ್ಯವಾಣಿ ಅಲ್ಲ. ಮೊದಲ ಚಾಟ್ FREE — ನಿಮಿಷಕ್ಕೆ ಶುಲ್ಕವಿಲ್ಲ, ಮತ್ತು ನಿಮ್ಮ ಮಾಹಿತಿ 100% ಖಾಸಗಿಯಾಗಿರುತ್ತದೆ.",
    expertise: "ಪರಿಣತಿ",
    bestFor: "ಈ ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ ಕೇಳಿ",
    faq: "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
    chatCta: "ಉಚಿತ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ",
    other: "ಇತರ ಜ್ಯೋತಿಷಿಗಳು",
    back: "ಎಲ್ಲಾ ಜ್ಯೋತಿಷಿಗಳನ್ನು ನೋಡಿ",
    rating: "ರೇಟಿಂಗ್",
    experience: "ಅನುಭವ",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  const a = getAstrologer(params.slug);
  if (!a || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const cl = contentLangFor(params.lang);
  const useKn = params.lang === "kn" && Boolean(a.metaTitleKn && a.metaDescKn);
  const title = useKn ? a.metaTitleKn! : cl === "hi" ? a.metaTitleHi : a.metaTitleEn;
  const description = useKn ? a.metaDescKn! : cl === "hi" ? a.metaDescHi : a.metaDescEn;
  const path = `/astrologers/${a.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function AstrologerProfilePage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const lang = params.lang;
  const a = getAstrologer(params.slug);
  if (!a || !SEO_LOCALES.includes(lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  const cl = contentLangFor(lang);
  const useKn = lang === "kn" && Boolean(a.introKn && a.expertiseKn && a.bestForKn && a.faqKn);
  const t = useKn ? UI.kn : UI[cl];
  const showFallback = !isFullContentLocale(lang) && !useKn;
  const intro = useKn ? a.introKn! : cl === "hi" ? a.introHi : a.introEn;
  const expertise = useKn ? a.expertiseKn! : cl === "hi" ? a.expertiseHi : a.expertiseEn;
  const bestFor = useKn ? a.bestForKn! : cl === "hi" ? a.bestForHi : a.bestForEn;
  const faq = useKn ? a.faqKn! : cl === "hi" ? a.faqHi : a.faqEn;
  const others = ASTROLOGERS.filter((o) => o.slug !== a.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <p className="text-[13px] font-semibold text-slate-500">
        <Link href={`/${lang}/astrologers`} className="text-[#ff6b00] underline">
          ← {t.back}
        </Link>
      </p>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{a.name}</h1>
          <p className="mt-1 text-[15px] font-medium text-slate-500">
            {useKn && a.specialtyKn ? a.specialtyKn : cl === "hi" ? a.specialtyHi : a.specialty}
          </p>
        </div>
        {a.isCelebrity && (
          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
            Celebrity
          </span>
        )}
      </div>

      <p className="mt-3 text-[14px] font-medium text-slate-600">
        <span aria-label={t.rating}>★ {a.rating}</span>
        <span className="mx-2 text-slate-300">•</span>
        {t.experience}: {useKn && a.experienceKn ? a.experienceKn : cl === "hi" ? a.experienceHi : a.experience}
      </p>

      <p className="mt-4 rounded-xl border border-orange-100 bg-orange-50 p-4 text-[14px] leading-relaxed text-slate-600">
        {t.aiNote}
      </p>

      {showFallback && (
        <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px] leading-relaxed text-slate-600">
          {FALLBACK_NOTE[lang]}{" "}
          <Link href={`/hi/astrologers/${a.slug}`} className="font-semibold text-[#ff6b00] underline">
            हिंदी
          </Link>
        </p>
      )}

      <p className="mt-5 text-[15.5px] leading-relaxed text-slate-700">{intro}</p>

      <div className="mt-6">
        <Link
          href={`/${lang}/chat/${a.chatId}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-2.5 text-[14px] font-extrabold text-white shadow-md"
        >
          {t.chatCta} →
        </Link>
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">{t.expertise}</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-700">
          {expertise.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">{t.bestFor}</h2>
        <ul className="mt-3 space-y-2.5">
          {bestFor.map((q) => (
            <li
              key={q}
              className="rounded-xl border border-orange-100 bg-white p-3.5 text-[15px] leading-relaxed text-slate-700"
            >
              {q}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">{t.faq}</h2>
        <div className="mt-3 space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-[15px] font-bold text-slate-900">{f.q}</h3>
              <p className="mt-1 text-[14.5px] leading-relaxed text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-900">{t.other}</h2>
        <ul className="mt-3 space-y-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/${lang}/astrologers/${o.slug}`}
                className="text-[15px] font-semibold text-[#ff6b00] underline"
              >
                {o.name} — {useKn && o.specialtyKn ? o.specialtyKn : cl === "hi" ? o.specialtyHi : o.specialty}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
