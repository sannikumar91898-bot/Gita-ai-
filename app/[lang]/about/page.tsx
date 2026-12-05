import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import AboutContent from "@/components/AboutContent";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "about");
}

export default function AboutLangPage() {
  return <AboutContent />;
}
