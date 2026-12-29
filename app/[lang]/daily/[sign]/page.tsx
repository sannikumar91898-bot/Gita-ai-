// app/[lang]/daily/[sign]/page.tsx — ek rashi ka page, 12 signs x 10 locales.
// English slugs har locale me wahi hain (aries...pisces).
// Daily reading server par hi banti hai aur pehle HTML me jaati hai, taaki
// Google bot ko asal rashifal text mile (client fetch par sirf "load ho raha
// hai" dikhta tha). revalidate 3600: date badalne ke baad page ek ghante ke
// andar fresh reading ke saath dobara bane; client phir bhi /api/daily se
// taaza reading laakar use update kar deta hai.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SignPageContent from "@/components/SignPageContent";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, dailyContentLangFor, SITE_URL } from "@/lib/seo-index-data";
import { buildDailyReading } from "@/lib/daily-reading";
import { currentMoonSign } from "@/vedic";

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    ZODIAC_SIGNS.map((sign) => ({ lang, sign: sign.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; sign: string };
}): Promise<Metadata> {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    return {};
  }
  const cl = dailyContentLangFor(params.lang);
  const title = cl === "mr" ? sign.metaTitleMr : cl === "hi" ? sign.metaTitleHi : sign.metaTitleEn;
  const description = cl === "mr" ? sign.metaDescMr : cl === "hi" ? sign.metaDescHi : sign.metaDescEn;
  const path = `/daily/${sign.slug}`;
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function SignLangPage({
  params,
}: {
  params: { lang: string; sign: string };
}) {
  const sign = getSign(params.sign);
  if (!sign || !SEO_LOCALES.includes(params.lang as (typeof SEO_LOCALES)[number])) {
    notFound();
  }
  const initialReading = buildDailyReading({
    sign: sign.apiName,
    lang: params.lang,
    date: new Date(),
    moonSign: currentMoonSign(new Date()).rashiName,
  });
  return <SignPageContent lang={params.lang} sign={sign} initialReading={initialReading} />;
}
