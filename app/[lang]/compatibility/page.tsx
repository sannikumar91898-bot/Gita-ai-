import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import CompatibilityPage from "../../compatibility/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "compatibility");
}

export default function CompatibilityLangPage() {
  return <CompatibilityPage />;
}
