// app/[lang]/yearly-2026/page.tsx — Yearly Rashifal 2026 index:
// 12 rashiyon ki list. Metadata yahin banti hai (yearly pages
// lib/seo-meta.ts ke PAGE_META me nahi hain — index meta helpers
// lib/yearly-rashifal.ts se).
import type { Metadata } from "next";
import YearlyIndex from "@/components/YearlyIndex";
import { hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";
import {
  yearlyIndexMetaDescription,
  yearlyIndexMetaTitle,
} from "@/lib/yearly-rashifal";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const title = yearlyIndexMetaTitle("2026", params.lang);
  const description = yearlyIndexMetaDescription("2026", params.lang);
  const path = "/yearly-2026";
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function Yearly2026LangPage({
  params,
}: {
  params: { lang: string };
}) {
  return <YearlyIndex lang={params.lang} year="2026" />;
}
