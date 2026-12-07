// app/[lang]/weekly-dated/page.tsx — Dated Weekly Rashifal 2026 index:
// 2026 ke 52 hafton ki list, 10 locales. Metadata weekly-dated lib ke
// index helpers se aati hai (lib/seo-meta.ts ke PAGE_META me nahi hai).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WeeklyDatedIndex from "@/components/WeeklyDatedIndex";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";
import {
  weeklyDatedIndexMetaDescription,
  weeklyDatedIndexMetaTitle,
} from "@/lib/weekly-dated";

export const dynamicParams = false;
export const revalidate = 604800;

export async function generateStaticParams() {
  return SEO_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  if (!SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = weeklyDatedIndexMetaTitle(params.lang);
  const description = weeklyDatedIndexMetaDescription(params.lang);
  const path = "/weekly-dated";
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function WeeklyDatedIndexLangPage({
  params,
}: {
  params: { lang: string };
}) {
  if (!SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <WeeklyDatedIndex lang={params.lang} />;
}
