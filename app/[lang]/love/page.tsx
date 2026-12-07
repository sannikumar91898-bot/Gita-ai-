// app/[lang]/love/page.tsx — Love Rashifal index: 12 rashiyon ki list.
import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import RashifalPeriodIndex from "@/components/RashifalPeriodIndex";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "love");
}

export default function LoveLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return <RashifalPeriodIndex lang={params.lang} period="love" />;
}
