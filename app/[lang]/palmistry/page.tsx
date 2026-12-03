import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import PalmistryPage from "../../palmistry/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "palmistry");
}

export default function PalmistryLangPage() {
  return <PalmistryPage />;
}
