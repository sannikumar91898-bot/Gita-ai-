// app/[lang]/gemstone/page.tsx — Gemstone index: 12 rashiyon ki list,
// har ek ke saath uska primary ratna. Weekly index page jaisa pattern.
// ("gemstone" lib/seo-meta.ts ke SeoPage me nahi hai, isliye metadata
// yahan seedha banayi gayi hai — canonical + hreflang ke saath.)
import type { Metadata } from "next";
import GemstoneIndex from "@/components/GemstoneIndex";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL, contentLangFor } from "@/lib/seo-index-data";

const INDEX_META = {
  en: {
    title: "Gemstones by Zodiac Sign — Free Guide | GitaTalk",
    description:
      "Find the traditional primary gemstone for each of the 12 zodiac signs — stone, planet, benefits and how it is usually worn. Free guide on GitaTalk.",
  },
  hi: {
    title: "राशि के अनुसार रत्न — मुफ्त जानकारी | GitaTalk",
    description:
      "12 राशियों में से हर राशि का पारंपरिक मुख्य रत्न जानें — रत्न, स्वामी ग्रह, लाभ और पहनने का तरीका। GitaTalk पर मुफ्त जानकारी।",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const cl = contentLangFor(params.lang);
  const meta = INDEX_META[cl];
  const path = "/gemstone";
  const lang = SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])
    ? params.lang
    : "en";
  const url = `${SITE_URL}/${lang}${path}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title: meta.title, description: meta.description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function GemstoneLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return <GemstoneIndex lang={params.lang} />;
}
