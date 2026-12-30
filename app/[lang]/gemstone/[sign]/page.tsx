// app/[lang]/gemstone/[sign]/page.tsx — ek rashi ka Gemstone page,
// 12 signs x 10 locales. Weekly sign page jaisa pattern:
// static params, per-sign distinct title/description, canonical + hreflang.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GemstoneSignPageContent from "@/components/GemstoneSignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL, signNameFor } from "@/lib/seo-index-data";
import { gemstoneMetaDescription, gemstoneMetaTitle } from "@/lib/gemstone-signs";

export const dynamicParams = false;
export const revalidate = 604800;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    ZODIAC_SIGNS.map((sign) => ({ lang, sign: sign.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; sign: string };
}): Promise<Metadata> {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = gemstoneMetaTitle(sign, params.lang, signNameFor(sign.slug, params.lang));
  const description = gemstoneMetaDescription(sign.slug, params.lang);
  const path = `/gemstone/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title: `${title} | GitaTalk`, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function GemstoneSignLangPage({
  params,
}: {
  params: { lang: string; sign: string };
}) {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <GemstoneSignPageContent lang={params.lang} sign={sign} />;
}
