// app/[lang]/matching-pairs/page.tsx — Kundli Matching sign-pair index:
// 78 pairs ki list, 10 locales me.
import type { Metadata } from "next";
import MatchingPairIndex from "@/components/MatchingPairIndex";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";
import { MATCHING_PAIRS_INDEX_META } from "@/lib/matching-pairs";

export async function generateStaticParams() {
  return SEO_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const safe = (SEO_LOCALES as readonly string[]).includes(params.lang)
    ? params.lang
    : "en";
  const meta = MATCHING_PAIRS_INDEX_META[safe === "hi" ? "hi" : "en"];
  const path = "/matching-pairs";
  const url = `${SITE_URL}/${safe}${path}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title: meta.title, description: meta.description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function MatchingPairsLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return <MatchingPairIndex lang={params.lang} />;
}
