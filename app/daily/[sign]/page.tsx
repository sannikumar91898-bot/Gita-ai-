// app/daily/[sign]/page.tsx — bare /daily/<sign> (bina locale).
// /daily MAIN_ROUTES me hai, isliye bare URL middleware se pass hota hai aur
// yahan resolve hota hai. Content wahi hai jo /en/daily/<sign> par hai;
// canonical /en version par hai, taaki duplicate content na bane.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SignPageContent from "@/components/SignPageContent";
import { computeDailyTransits } from "@/lib/daily-transits";
import { hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";

export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  return ZODIAC_SIGNS.map((sign) => ({ sign: sign.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { sign: string };
}): Promise<Metadata> {
  const sign = getSign(params.sign);
  if (!sign) return {};
  const path = `/daily/${sign.slug}`;
  const url = `${SITE_URL}/en${path}`;
  return {
    title: sign.metaTitleEn,
    description: sign.metaDescEn,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: {
      title: sign.metaTitleEn,
      description: sign.metaDescEn,
      url,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function SignBarePage({ params }: { params: { sign: string } }) {
  const sign = getSign(params.sign);
  if (!sign) notFound();
  // Same real transits as the locale pages (see app/[lang]/daily/[sign]).
  const transits = computeDailyTransits();
  return <SignPageContent lang="en" sign={sign} transits={transits} />;
}
