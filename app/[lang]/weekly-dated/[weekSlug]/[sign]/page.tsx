// app/[lang]/weekly-dated/[weekSlug]/[sign]/page.tsx — ek rashi ka dated Weekly
// Rashifal (2026 ka ek khaas hafta), 10 locales x 52 weeks x 12 signs
// (6,240 pages). Weekly sign page jaisa pattern: static params, per
// week+sign distinct title/description, canonical + hreflang.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeeklyDatedSignPageContent from "@/components/WeeklyDatedSignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import {
  WEEKS,
  getWeek,
  weeklyDatedMetaDescription,
  weeklyDatedMetaTitle,
} from "@/lib/weekly-dated";

export const dynamicParams = false;
export const revalidate = 604800;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    WEEKS.flatMap((week) =>
      ZODIAC_SIGNS.map((sign) => ({ lang, weekSlug: week.slug, sign: sign.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; weekSlug: string; sign: string };
}): Promise<Metadata> {
  const sign = getSign(params.sign);
  const week = getWeek(params.weekSlug);
  if (!sign || !week || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = weeklyDatedMetaTitle(week, sign, params.lang);
  const description = weeklyDatedMetaDescription(week, sign.slug, params.lang);
  const path = `/weekly-dated/${week.slug}/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function WeeklyDatedSignLangPage({
  params,
}: {
  params: { lang: string; weekSlug: string; sign: string };
}) {
  const sign = getSign(params.sign);
  const week = getWeek(params.weekSlug);
  if (!sign || !week || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <WeeklyDatedSignPageContent lang={params.lang} sign={sign} week={week} />;
}
