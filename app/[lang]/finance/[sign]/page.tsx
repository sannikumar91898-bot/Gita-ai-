// app/[lang]/finance/[sign]/page.tsx — ek rashi ka Finance Rashifal,
// 12 signs x 10 locales (Issue #7). Daily sign page jaisa pattern:
// static params, per-sign distinct title/description, canonical + hreflang.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PeriodSignPageContent from "@/components/PeriodSignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import { periodMetaDescription, periodMetaTitle } from "@/lib/rashifal-periods";

export const dynamicParams = false;
export const revalidate = 86400;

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
  const title = periodMetaTitle("finance", sign, params.lang);
  const description = periodMetaDescription("finance", sign.slug, params.lang);
  const path = `/finance/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title: `${title} | GitaTalk`, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function FinanceSignLangPage({
  params,
}: {
  params: { lang: string; sign: string };
}) {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <PeriodSignPageContent lang={params.lang} sign={sign} period="finance" />;
}
