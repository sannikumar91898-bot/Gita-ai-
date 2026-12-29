// app/daily/[sign]/page.tsx — bare /daily/<sign> (bina locale).
// /daily MAIN_ROUTES me hai, isliye bare URL middleware se pass hota hai aur
// yahan resolve hota hai. Content wahi hai jo /en/daily/<sign> par hai;
// canonical /en version par hai, taaki duplicate content na bane.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SignPageContent from "@/components/SignPageContent";
import { hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, SITE_URL } from "@/lib/seo-index-data";
import { buildDailyReading } from "@/lib/daily-reading";
import { currentMoonSign } from "@/vedic";

export const dynamicParams = false;
// Reading server HTML me jaati hai (Google ke liye); 3600 revalidate se
// date badalne par page jald fresh banta hai.
export const revalidate = 3600;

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
  const initialReading = buildDailyReading({
    sign: sign.apiName,
    lang: "en",
    date: new Date(),
    moonSign: currentMoonSign(new Date()).rashiName,
  });
  return <SignPageContent lang="en" sign={sign} initialReading={initialReading} />;
}
