// app/[lang]/palmistry/page.tsx — localized wrapper: /en/palmistry (etc.) renders
// the same palmistry page as /palmistry. Same UI, no design change; only metadata
// is added. (Previously /en/palmistry was a 404 because no [lang]/palmistry
// route existed — and the sitemap lists it in all 10 locales.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "palmistry",
    title: "Free AI Palmistry | Hastrekha Reading Online",
    description:
      "Upload your palm photo and get a free AI palmistry reading — lines, mounts and guidance.",
  });
}

export { default } from "../../palmistry/page";
