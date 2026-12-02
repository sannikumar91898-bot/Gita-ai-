// app/[lang]/refund/page.tsx — localized wrapper: /refund redirects (via
// middleware) to /en/refund, which renders the same refund page as /refund.
// Same UI, no design change; only metadata is added.
// (Previously /en/refund was a 404 because no [lang]/refund route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "refund",
    title: "Refund Policy",
    description: "Refund policy for GitaTalk wallet recharges and services.",
  });
}

export { default } from "../../refund/page";
