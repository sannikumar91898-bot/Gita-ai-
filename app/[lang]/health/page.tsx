import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import HealthPage from "../../health/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "health");
}

export default function HealthLangPage() {
  return <HealthPage />;
}
