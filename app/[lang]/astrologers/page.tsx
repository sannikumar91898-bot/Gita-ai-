// app/[lang]/astrologers/page.tsx — 4 AI astrologer personas ki list.
// 10 locales x 1 page = 10 URLs (sitemap section 3).
// Language rule (PR-1 jaisa): en + hi me poora asli content; baaki 8 locale
// me naam + specialty + rating + experience (facts) aur English guidance,
// FALLBACK_NOTE (lib/seo-index-data.ts, pehle se localized) ke saath.
// Koi fake review/count nahi, koi price nahi (na per-minute, na per-message).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import {
  ASTROLOGERS,
  SITE_URL,
  FALLBACK_NOTE,
  contentLangFor,
  isFullContentLocale,
} from "@/lib/seo-index-data";

export const dynamicParams = false;

export async function generateStaticParams() {
  return SEO_LOCALES.map((lang) => ({ lang }));
}

const META = {
  en: {
    title: "Meet Our Astrologers | First Chat FREE – GitaTalk",
    description:
      "Meet GitaTalk's 4 AI astrologers — Gita (Tarot & Love), Acharya Kriti (Vedic Kundli), Dr Devaki Shastri (Vedic & KP) and Gargi Maa (Spiritual Healing & Vastu). First chat FREE, no per-minute meter. Your details stay private and are never shared.",
  },
  hi: {
    title: "हमारे ज्योतिषियों से मिलें | पहली चैट FREE – GitaTalk",
    description:
      "GitaTalk की 4 AI ज्योतिषियों से मिलें — गीता (टैरो और प्रेम), आचार्य कृति (वैदिक कुंडली), डॉ. देवकी शास्त्री (वैदिक और केपी) और गार्गी माँ (आध्यात्मिक उपचार और वास्तु)। पहली चैट FREE, कोई प्रति-मिनट चार्ज नहीं। आपकी जानकारी निजी रहती है, किसी से शेयर नहीं की जाती।",
  },
} as const;

const UI = {
  en: {
    heading: "Meet Our Astrologers",
    sub: "Four AI astrologer personas — each with her own way of helping. First chat FREE.",
    aiNote:
      "These are GitaTalk's AI astrologer personas, not real people. They talk like calm, caring human astrologers and give guidance, not guaranteed predictions. No per-minute meter — your details stay 100% private.",
    viewProfile: "View profile",
    chatFree: "Chat free",
    rating: "Rating",
    experience: "Experience",
    alsoSee: "Also see:",
    kundli: "Free Kundli",
    daily: "Today's Horoscope",
  },
  hi: {
    heading: "हमारे ज्योतिषियों से मिलें",
    sub: "चार AI ज्योतिषी पर्सोना — हर एक की मदद करने का अपना तरीका। पहली चैट FREE।",
    aiNote:
      "ये GitaTalk की AI ज्योतिषी पर्सोना हैं, असली इंसान नहीं। वे शांत और देखभाल करने वाले मानव ज्योतिषी की तरह बात करती हैं और मार्गदर्शन देती हैं, पक्की भविष्यवाणी नहीं। कोई प्रति-मिनट चार्ज नहीं — आपकी जानकारी 100% प्राइवेट रहती है।",
    viewProfile: "प्रोफ़ाइल देखें",
    chatFree: "मुफ्त चैट करें",
    rating: "रेटिंग",
    experience: "अनुभव",
    alsoSee: "यह भी देखें:",
    kundli: "मुफ्त कुंडली",
    daily: "आज का राशिफल",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const cl = contentLangFor(params.lang);
  const meta = META[cl];
  const path = "/astrologers";
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title: meta.title, description: meta.description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function AstrologersListPage({ params }: { params: { lang: string } }) {
  const lang = params.lang;
  if (!SEO_LOCALES.includes(lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  const cl = contentLangFor(lang);
  const t = UI[cl];
  const showFallback = !isFullContentLocale(lang);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{t.heading}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t.sub}</p>
      <p className="mt-4 rounded-xl border border-orange-100 bg-orange-50 p-4 text-[14px] leading-relaxed text-slate-600">
        {t.aiNote}
      </p>

      {showFallback && (
        <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px] leading-relaxed text-slate-600">
          {FALLBACK_NOTE[lang]}{" "}
          <Link href={`/hi/astrologers`} className="font-semibold text-[#ff6b00] underline">
            हिंदी
          </Link>
        </p>
      )}

      <div className="mt-6 space-y-5">
        {ASTROLOGERS.map((a) => (
          <article
            key={a.slug}
            className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  <Link href={`/${lang}/astrologers/${a.slug}`} className="hover:text-[#ff6b00]">
                    {a.name}
                  </Link>
                </h2>
                <p className="mt-1 text-[13.5px] font-medium text-slate-500">
                  {cl === "hi" ? a.specialtyHi : a.specialty}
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
              {t.experience}: {cl === "hi" ? a.experienceHi : a.experience}
            </p>

            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
              {cl === "hi" ? a.introHi : a.introEn}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/astrologers/${a.slug}`}
                className="rounded-full border-2 border-[#ff6b00] px-5 py-2 text-[13.5px] font-bold text-[#ff6b00]"
              >
                {t.viewProfile}
              </Link>
              <Link
                href={`/${lang}/chat/${a.chatId}`}
                className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-5 py-2 text-[13.5px] font-bold text-white shadow-md"
              >
                {t.chatFree}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-[14px] font-medium text-slate-500">
        {t.alsoSee}{" "}
        <Link href={`/${lang}/kundli`} className="font-semibold text-[#ff6b00] underline">
          {t.kundli}
        </Link>{" "}
        •{" "}
        <Link href={`/${lang}/daily`} className="font-semibold text-[#ff6b00] underline">
          {t.daily}
        </Link>
      </p>
    </main>
  );
}
