// app/[lang]/monthly-dated/page.tsx — Dated Monthly Rashifal index:
// 24 mahinon (Jan 2026 – Dec 2027) ki list, har mahine me 12 rashiyan.
// Metadata yahin manual hai (seo-meta me "monthly-dated" SeoPage nahi hai).
import type { Metadata } from "next";
import MonthlyDatedIndex from "@/components/MonthlyDatedIndex";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";

const PATH = "/monthly-dated";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const lang = params.lang;
  const isHi = lang === "hi";
  const title = isHi
    ? "महीने के अनुसार मासिक राशिफल — जनवरी 2026 से दिसंबर 2027 | GitaTalk"
    : "Monthly Horoscope by Month — January 2026 to December 2027 | GitaTalk";
  const description = isHi
    ? "जनवरी 2026 से दिसंबर 2027 तक हर महीने का मुफ्त मासिक राशिफल — महीना और अपनी राशि चुनें, शांत व उम्मीद भरा मार्गदर्शन पढ़ें।"
    : "Free monthly rashifal for every month from January 2026 to December 2027 — pick a month and your sign for calm, hopeful guidance.";
  const url = `${SITE_URL}/${lang}${PATH}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(PATH) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function MonthlyDatedLangPage({
  params,
}: {
  params: { lang: string };
}) {
  const lang = SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])
    ? params.lang
    : "en";
  return <MonthlyDatedIndex lang={lang} />;
}
