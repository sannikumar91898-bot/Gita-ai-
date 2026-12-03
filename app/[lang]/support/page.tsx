import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import SupportPage from "../../support/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "support");
}

export default function SupportLangPage() {
  return <SupportPage />;
}
