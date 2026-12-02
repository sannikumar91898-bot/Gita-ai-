// app/[lang]/horoscope/page.tsx — localized wrapper: /horoscope redirects (via
// middleware) to /en/horoscope, which renders the same horoscope page as
// /horoscope. Same UI, no design change; only metadata is added.
// (Previously /en/horoscope was a 404 because no [lang]/horoscope route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "horoscope",
    title: "Daily Horoscope Free",
    description:
      "Free daily horoscope for all zodiac signs — guidance, lucky colour and lucky number.",
  });
}

export { default } from "../../horoscope/page";
