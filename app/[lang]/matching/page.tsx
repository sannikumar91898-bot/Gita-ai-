// app/[lang]/matching/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import MatchingClient from './MatchingClient';
import ToolGuideSection from "@/components/ToolGuideSection";

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return localizedMeta(params.lang, "matching");
}

export default function MatchingPage({ params }: { params: { lang: string } }) {
  return (
    <>
      <MatchingClient />
      <ToolGuideSection tool="matching" lang={params.lang} />
    </>
  );
}
