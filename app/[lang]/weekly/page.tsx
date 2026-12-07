// app/[lang]/weekly/page.tsx — Weekly Rashifal index: 12 rashiyon ki list.
import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import RashifalPeriodIndex from "@/components/RashifalPeriodIndex";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "weekly");
}

export default function WeeklyLangPage({
  params,
}: {
  params: { lang: string };
}) {
  return <RashifalPeriodIndex lang={params.lang} period="weekly" />;
}
