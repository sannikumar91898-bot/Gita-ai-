// app/[lang]/daily/[sign]/page.tsx — ek rashi ka page, 12 signs x 10 locales.
// English slugs har locale me wahi hain (aries...pisces).
// revalidate 86400: "aaj ki date" roz refresh ho; daily reading waise bhi
// client-side /api/daily se fresh aati hai.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SignPageContent from "@/components/SignPageContent";
import { computeDailyTransits } from "@/lib/daily-transits";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { ZODIAC_SIGNS, getSign, contentLangFor, SITE_URL } from "@/lib/seo-index-data";

export const dynamicParams = false;
export const revalidate = 86400;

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
  const cl = contentLangFor(params.lang);
  const title = cl === "hi" ? sign.metaTitleHi : sign.metaTitleEn;
  const description = cl === "hi" ? sign.metaDescHi : sign.metaDescEn;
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
  // Real planetary positions for today (astronomy-engine + Lahiri
  // ayanamsa, same engine as the Kundli chart). Computed at render /
  // revalidation time (revalidate 86400), so the section changes daily.
  const transits = computeDailyTransits();
  return <SignPageContent lang={params.lang} sign={sign} transits={transits} />;
}
