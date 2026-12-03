// app/[lang]/remedies/page.tsx — localized wrapper: /en/remedies (etc.) renders
// the same gemstone page as /remedies. Title/description are localized
// (hi/en); canonical stays on the primary /remedies URL, as before.
// (Previously /en/remedies was a 404 because no [lang]/remedies route existed.)
import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";

export { default } from "../../remedies/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "remedies");
}
