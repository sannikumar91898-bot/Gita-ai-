// lib/localized-meta.ts — shared SEO metadata for localized ([lang]) wrapper pages.
// These wrappers re-export the existing bare pages (same UI, no design change);
// this helper only adds a title, description and canonical URL per locale.
import type { Metadata } from "next";

export function localizedMetadata({
  lang,
  route,
  title,
  description,
  canonicalRoute,
}: {
  lang: string;
  route: string;
  title: string;
  description: string;
  /** Override the canonical URL's route (e.g. /palm canonicalises to /palmistry). */
  canonicalRoute?: string;
}): Metadata {
  const canonical = `https://www.gitatalk.in/${lang}/${canonicalRoute ?? route}`;
  const url = `https://www.gitatalk.in/${lang}/${route}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}
