// app/[lang]/daily/page.tsx — localized wrapper: /en/daily (etc.) renders the same
// daily horoscope page as /daily. Same UI, no design change; only metadata is added.
// (Previously /en/daily was a 404 because no [lang]/daily route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "daily",
    title: "Aaj Ka Rashifal | Daily Horoscope Free",
    description:
      "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.",
  });
}

export { default } from "../../daily/page";
