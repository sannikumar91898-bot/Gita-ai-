import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import HelpPage from "../../help/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "help");
}

export default function HelpLangPage() {
  return <HelpPage />;
}
