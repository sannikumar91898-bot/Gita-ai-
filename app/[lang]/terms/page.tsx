// app/[lang]/terms/page.tsx — localized wrapper: /terms redirects (via
// middleware) to /en/terms, which renders the same terms page as /terms.
// Same UI, no design change; only metadata is added.
// (Previously /en/terms was a 404 — and the sitemap lists it — because no
// [lang]/terms route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "terms",
    title: "Terms of Service",
    description: "Terms of service and refund policy for GitaTalk.",
  });
}

export { default } from "../../terms/page";
