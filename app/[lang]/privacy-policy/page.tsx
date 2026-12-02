// app/[lang]/privacy-policy/page.tsx — localized wrapper: /privacy-policy
// redirects (via middleware) to /en/privacy-policy, which renders the same
// privacy page as /privacy. Same UI, no design change; only metadata is added.
// (Previously /en/privacy-policy was a 404 — 8 footer/profile links point to
// /privacy-policy — because no [lang]/privacy-policy route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How GitaTalk collects, uses and protects your personal information.",
  });
}

export { default } from "../../privacy/page";
