// app/[lang]/compatibility/page.tsx — localized wrapper: /compatibility redirects
// (via middleware) to /en/compatibility, which renders the same compatibility
// page as /compatibility. Same UI, no design change; only metadata is added.
// (Previously /en/compatibility was a 404 because no [lang]/compatibility
// route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "compatibility",
    title: "Marriage Matching & Compatibility",
    description:
      "Kundli compatibility and marriage matching — check how well two charts align.",
  });
}

export { default } from "../../compatibility/page";
