// app/[lang]/palm/page.tsx — localized wrapper: /palm redirects (via middleware)
// to /en/palm, which renders the palmistry page (short URL for palmistry).
// Same UI as /palmistry, no design change; canonical points to /palmistry
// so the two URLs do not compete in search.
// (Previously /en/palm was a 404 because no [lang]/palm route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "palm",
    canonicalRoute: "palmistry",
    title: "Free AI Palmistry | Hastrekha Reading Online",
    description:
      "Upload your palm photo and get a free AI palmistry reading — lines, mounts and guidance.",
  });
}

export { default } from "../../palmistry/page";
