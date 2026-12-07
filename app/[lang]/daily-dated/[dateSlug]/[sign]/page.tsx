// app/[lang]/daily-dated/[dateSlug]/[sign]/page.tsx — ek rashi ka dated Daily
// Rashifal (8 Dec 2026 – 7 Jan 2027 ka ek khaas din), 10 locales x 31 din x
// 12 signs (3,720 pages). Weekly-dated sign page jaisa pattern: static
// params, per din+sign distinct title/description, canonical + hreflang.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DailyDatedSignPageContent from "@/components/DailyDatedSignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import {
  DAYS,
  getDay,
  dailyDatedMetaDescription,
  dailyDatedMetaTitle,
} from "@/lib/daily-dated";

export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    DAYS.flatMap((day) =>
      ZODIAC_SIGNS.map((sign) => ({ lang, dateSlug: day.slug, sign: sign.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; dateSlug: string; sign: string };
}): Promise<Metadata> {
  const sign = getSign(params.sign);
  const day = getDay(params.dateSlug);
  if (!sign || !day || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = dailyDatedMetaTitle(day, sign, params.lang);
  const description = dailyDatedMetaDescription(day, sign.slug, params.lang);
  const path = `/daily-dated/${day.slug}/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function DailyDatedSignLangPage({
  params,
}: {
  params: { lang: string; dateSlug: string; sign: string };
}) {
  const sign = getSign(params.sign);
  const day = getDay(params.dateSlug);
  if (!sign || !day || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <DailyDatedSignPageContent lang={params.lang} sign={sign} day={day} />;
}
