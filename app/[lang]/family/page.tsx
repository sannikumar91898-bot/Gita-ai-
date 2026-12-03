import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import FamilyPage from "../../family/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "family");
}

export default function FamilyLangPage() {
  return <FamilyPage />;
}
