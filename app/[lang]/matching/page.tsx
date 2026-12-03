// app/[lang]/matching/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import MatchingClient from './MatchingClient';

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return localizedMeta(params.lang, "matching");
}

export default function MatchingPage() {
  return <MatchingClient />;
}
