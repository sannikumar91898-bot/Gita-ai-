// app/[lang]/matching/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import MatchingClient from './MatchingClient';
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return localizedMeta(params.lang, "matching");
}

export default function MatchingPage({ params }: { params: { lang: string } }) {
  return (
    <>
      <ToolSchema tool="matching" lang={params.lang} />
      <MatchingClient />
      <ToolGuideSection tool="matching" lang={params.lang} />
      <ToolPageFooter lang={params.lang} />
    </>
  );
}
