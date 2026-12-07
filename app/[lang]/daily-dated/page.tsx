// app/[lang]/daily-dated/page.tsx — Dated Daily Rashifal index:
// 8 Dec 2026 – 7 Jan 2027 ke 31 dinon ki list, 10 locales. Metadata
// daily-dated lib ke index helpers se aati hai (lib/seo-meta.ts ke
// PAGE_META me nahi hai).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DailyDatedIndex from "@/components/DailyDatedIndex";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";
import {
  dailyDatedIndexMetaDescription,
  dailyDatedIndexMetaTitle,
} from "@/lib/daily-dated";

export const dynamicParams = false;
export const revalidate = 86400;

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
  const title = dailyDatedIndexMetaTitle(params.lang);
  const description = dailyDatedIndexMetaDescription(params.lang);
  const path = "/daily-dated";
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function DailyDatedIndexLangPage({
  params,
}: {
  params: { lang: string };
}) {
  if (!SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <DailyDatedIndex lang={params.lang} />;
}
