// app/[lang]/kundli/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import KundliClient from './KundliClient';

// 1. Dynamic SEO Metadata — title/description user ki bhasha me (10 locales),
// canonical + hreflang lib/seo-meta.ts se.
export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return localizedMeta(params.lang, "kundli");
}

// 3. Tool ke liye alag Schema (SEO)
export default function KundliPage({ params }: { params: { lang: string } }) {
  const meta = localizedMeta(params.lang, "kundli");
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Free Online Kundli",
    "url": `https://www.gitatalk.in/${params.lang}/kundli`,
    "applicationCategory": "AstrologyApplication",
    "operatingSystem": "Web",
    "description": meta.description,
    // Sirf PUBLIC jaankari — kisi user ki janm/kundli detail schema me kabhi nahi.
    "inLanguage": ["en", "hi", "hi-Latn", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <KundliClient />
    </>
  );
}