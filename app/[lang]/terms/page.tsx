import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import TermsPage from "../../terms/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "terms");
}

export default function TermsLangPage() {
  return <TermsPage />;
}
