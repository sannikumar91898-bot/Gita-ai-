import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import FaceReadingPage from "../../face-reading/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "face-reading");
}

export default function FaceReadingLangPage() {
  return <FaceReadingPage />;
}
