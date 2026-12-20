// app/[lang]/panchang/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import PanchangClient from './PanchangClient';
import ToolGuideSection from "@/components/ToolGuideSection";

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ lang: string }> 
}): Promise<Metadata> {
  const { lang } = await params;
  return localizedMeta(lang, "panchang");
}

export default async function PanchangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <>
      <PanchangClient />
      <ToolGuideSection tool="panchang" lang={lang} />
    </>
  );
}