import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import FaceReadingPage from "../../face-reading/page";
import ToolGuideSection from "@/components/ToolGuideSection";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "face-reading");
}

export default function FaceReadingLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return (
    <>
      <FaceReadingPage />
      <ToolGuideSection tool="face-reading" lang={params.lang} />
    </>
  );
}
