// app/(localized)/[lang]/page.tsx
import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import HomePage from "@/components/HomePage"; // 🔥 असली होमपेज इम्पोर्ट किया

const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  // Title/description lib/seo-meta.ts se — ek hi jagah, 10 locales.
  // (Pehle yahan alag HOME_META table thi; ab dono jagah ek hi shabd hain,
  // isliye homepage ka live-verified Marathi title bilkul waisa ka waisa hai.)
  return localizedMeta(lang, "home");
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!locales.includes(lang)) return null;

  // 🔥 टेस्ट टेक्स्ट की जगह असली होमपेज रेंडर कर दिया
  return <HomePage lang={lang} />;
}
