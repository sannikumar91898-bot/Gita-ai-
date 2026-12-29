import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import FaceReadingPage from "../../face-reading/page";
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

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
      <ToolSchema tool="face-reading" lang={params.lang} />
      <FaceReadingPage hideFooter />
      <ToolGuideSection tool="face-reading" lang={params.lang} />
      <ToolPageFooter lang={params.lang} />
    </>
  );
}
