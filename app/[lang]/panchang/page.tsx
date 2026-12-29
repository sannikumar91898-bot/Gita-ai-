// app/[lang]/panchang/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import PanchangClient from './PanchangClient';
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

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
      <ToolSchema tool="panchang" lang={lang} />
      <PanchangClient />
      <ToolGuideSection tool="panchang" lang={lang} />
      <ToolPageFooter lang={lang} />
    </>
  );
}