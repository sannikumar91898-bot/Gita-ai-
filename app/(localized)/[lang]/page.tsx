// app/(localized)/[lang]/page.tsx
import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import HomePage, { type LatestPost } from "@/components/HomePage"; // 🔥 असली होमपेज इम्पोर्ट किया
import { BLOG_POSTS, getBlogContent } from "@/lib/blog";

const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

// Homepage "Latest Updates" section — newest 6 blog posts, AUTOMATIC:
// BLOG_POSTS se padhta hai, isliye jab bhi naya blog merge hota hai, wo
// khud section me aa jata hai (koi manual list nahi).
// datePublished se newest-first; ek hi date wale posts me array order
// (naya post array ke end me judta hai) tie-break karta hai.
function latestPosts(lang: string): LatestPost[] {
  const postLang = lang === "hi" ? "hi" : "en";
  return [...BLOG_POSTS]
    .map((post, index) => ({ post, index }))
    .sort((a, b) => {
      if (a.post.datePublished !== b.post.datePublished) {
        return a.post.datePublished < b.post.datePublished ? 1 : -1;
      }
      return b.index - a.index;
    })
    .slice(0, 6)
    .map(({ post }) => ({
      slug: post.slug,
      title: getBlogContent(post, lang).title,
      datePublished: post.datePublished,
      // Article sirf en + hi me hai — baaki locale English article par
      // jayein (blog list page ka wahi pattern; /te/blog/... 404 deta hai).
      href: `/${postLang}/blog/${post.slug}`,
    }));
}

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
  return <HomePage lang={lang} latestPosts={latestPosts(lang)} />;
}
