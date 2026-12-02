// app/[lang]/family/page.tsx — localized wrapper: /family redirects (via
// middleware) to /en/family, which renders the same family page as /family.
// Same UI, no design change; only metadata is added.
// (Previously /en/family was a 404 because no [lang]/family route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "family",
    title: "Family & Home Astrology",
    description:
      "Astrology guidance for family and home — relationships, harmony and wellbeing.",
  });
}

export { default } from "../../family/page";
