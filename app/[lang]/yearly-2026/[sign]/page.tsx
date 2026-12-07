// app/[lang]/yearly-2026/[sign]/page.tsx — ek rashi ka Yearly Rashifal 2026,
// 12 signs x 10 locales. Weekly sign page jaisa pattern:
// static params, per-sign distinct title/description, canonical + hreflang.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import YearlySignPageContent from "@/components/YearlySignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import { yearlyMetaDescription, yearlyMetaTitle } from "@/lib/yearly-rashifal";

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
  const title = yearlyMetaTitle("2026", sign, params.lang);
  const description = yearlyMetaDescription("2026", sign.slug, params.lang);
  const path = `/yearly-2026/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function Yearly2026SignLangPage({
  params,
}: {
  params: { lang: string; sign: string };
}) {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <YearlySignPageContent lang={params.lang} sign={sign} year="2026" />;
}
