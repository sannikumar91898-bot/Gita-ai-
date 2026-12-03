import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import DailyPage from "../../daily/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "daily");
}

export default function DailyLangPage() {
  return <DailyPage />;
}
