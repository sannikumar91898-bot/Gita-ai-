// app/[lang]/monthly-dated/[monthSlug]/[sign]/page.tsx — ek rashi ka Dated
// Monthly Rashifal, Jan 2026 – Dec 2027 (24 mahine x 12 signs x 10 locales).
// /{lang}/monthly/{sign} (current month, static) se alag route hai — usko
// chheda nahi gaya. Static params, per-month+sign distinct title/description,
// canonical + hreflang; unknown month/sign -> notFound.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MonthlyDatedSignPageContent from "@/components/MonthlyDatedSignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import {
  MONTHS,
  getDatedMonth,
  monthlyDatedMetaDescription,
  monthlyDatedMetaTitle,
} from "@/lib/monthly-dated";

export const dynamicParams = false;
export const revalidate = 2592000;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    MONTHS.flatMap((month) =>
      ZODIAC_SIGNS.map((sign) => ({ lang, monthSlug: month.slug, sign: sign.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; monthSlug: string; sign: string };
}): Promise<Metadata> {
  const month = getDatedMonth(params.monthSlug);
  const sign = getSign(params.sign);
  if (!month || !sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = monthlyDatedMetaTitle(month, sign, params.lang);
  const description = monthlyDatedMetaDescription(month, sign.slug, params.lang);
  const path = `/monthly-dated/${month.slug}/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function MonthlyDatedSignLangPage({
  params,
}: {
  params: { lang: string; monthSlug: string; sign: string };
}) {
  const month = getDatedMonth(params.monthSlug);
  const sign = getSign(params.sign);
  if (!month || !sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <MonthlyDatedSignPageContent lang={params.lang} sign={sign} month={month} />;
}
