// app/[lang]/face-reading/page.tsx — localized wrapper: /en/face-reading (etc.)
// renders the same face reading page as /face-reading. Same UI, no design
// change; only metadata is added. (Previously /en/face-reading was a 404
// because no [lang]/face-reading route existed — and the sitemap lists it
// in all 10 locales.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "face-reading",
    title: "Free AI Face Reading Online",
    description:
      "Upload your photo for a free AI face reading based on Vedic astrology.",
  });
}

export { default } from "../../face-reading/page";
