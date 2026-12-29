import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import PalmistryPage from "../../palmistry/page";
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "palmistry");
}

export default function PalmistryLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return (
    <>
      <ToolSchema tool="palmistry" lang={params.lang} />
      <PalmistryPage hideFooter />
      <ToolGuideSection tool="palmistry" lang={params.lang} />
      <ToolPageFooter lang={params.lang} />
    </>
  );
}
