// app/[lang]/panchang/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import PanchangClient from './PanchangClient';

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ lang: string }> 
}): Promise<Metadata> {
  const { lang } = await params;
  return localizedMeta(lang, "panchang");
}

export default function PanchangPage() {
  return <PanchangClient />;
}