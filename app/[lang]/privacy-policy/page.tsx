import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import PrivacyContent from "@/components/PrivacyContent";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "privacy");
}

export default function PrivacyPolicyLangPage() {
  return <PrivacyContent />;
}
