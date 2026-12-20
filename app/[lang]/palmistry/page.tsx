import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import PalmistryPage from "../../palmistry/page";
import ToolGuideSection from "@/components/ToolGuideSection";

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
      <PalmistryPage />
      <ToolGuideSection tool="palmistry" lang={params.lang} />
    </>
  );
}
