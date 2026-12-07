// app/[lang]/matching/[pair]/page.tsx — ek sign-pair ka Kundli Matching,
// 78 pairs x 10 locales. Content en + hi me poora; baaki 8 locale me naam +
// facts usi bhasha me, guidance English fallback (MatchingPairPageContent).
// Weekly sign page jaisa pattern: static params, per-pair distinct
// title/description, canonical + hreflang (10 locale + x-default).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MatchingPairPageContent from "@/components/MatchingPairPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { getSign, SITE_URL } from "@/lib/seo-index-data";
import {
  PAIR_SLUGS,
  pairSignSlugs,
  pairMetaDescription,
  pairMetaTitle,
} from "@/lib/matching-pairs";

export const dynamicParams = false;
export const revalidate = 604800;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    PAIR_SLUGS.map((pair) => ({ lang, pair })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; pair: string };
}): Promise<Metadata> {
  const slugs = pairSignSlugs(params.pair);
  const a = slugs ? getSign(slugs[0]) : undefined;
  const b = slugs ? getSign(slugs[1]) : undefined;
  if (!a || !b || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const title = pairMetaTitle({ a, b }, params.lang);
  const description = pairMetaDescription(params.pair, params.lang);
  const path = `/matching/${params.pair}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function MatchingPairLangPage({
  params,
}: {
  params: { lang: string; pair: string };
}) {
  const slugs = pairSignSlugs(params.pair);
  const a = slugs ? getSign(slugs[0]) : undefined;
  const b = slugs ? getSign(slugs[1]) : undefined;
  if (!a || !b || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  return <MatchingPairPageContent lang={params.lang} pair={{ a, b }} slug={params.pair} />;
}
