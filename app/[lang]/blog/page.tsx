// app/[lang]/blog/page.tsx — Blog list page (SEO Phase 1, PR-2 track).
// MERGE NOTE: Kundli article wala worker bhi lib/blog.ts par kaam kar raha hai.
// Jab uska PR merge ho, to list me uske posts bhi jodo — tab tak ye list sirf
// lib/blog-chat-post.ts se padhti hai (lib/blog.ts base branch me abhi nahi hai).
// Scope lock: koi price text nahi, Wallet/Premium nahi.
import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_CHAT_POSTS } from "@/lib/blog-chat-post";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { SITE_URL } from "@/lib/seo-index-data";

export function generateStaticParams() {
  return SEO_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const isHi = params.lang === "hi";
  const title = isHi
    ? "GitaTalk Blog — ज्योतिष, कुंडली और Free Chat | GitaTalk"
    : "GitaTalk Blog — Astrology, Kundli and Free Chat | GitaTalk";
  const description = isHi
    ? "GitaTalk ब्लॉग — ज्योतिष, कुंडली और फ्री चैट पर साफ और ईमानदार लेख। पहली चैट FREE।"
    : "The GitaTalk blog — clear, honest articles on astrology, kundli and free chat. First chat FREE.";
  const path = "/blog";
  const url = `${SITE_URL}/${params.lang}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath(path) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

const UI = {
  en: {
    heading: "GitaTalk Blog",
    sub: "Clear, honest articles on astrology, kundli and free chat — written by GitaTalk, for you.",
    read: "Read article",
    fallbackNote: "",
  },
  hi: {
    heading: "GitaTalk ब्लॉग",
    sub: "ज्योतिष, कुंडली और फ्री चैट पर साफ और ईमानदार लेख — GitaTalk की ओर से, आपके लिए।",
    read: "लेख पढ़ें",
    fallbackNote: "",
  },
} as const;

export default function BlogListPage({ params }: { params: { lang: string } }) {
  const lang = params.lang === "hi" ? "hi" : "en";
  const ui = UI[lang];
  const showFallbackNote = params.lang !== "en" && params.lang !== "hi";
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 16px" }}>
      <h1>{ui.heading}</h1>
      <p>{ui.sub}</p>
      {showFallbackNote && (
        <p>
          <em>
            This article is currently available in English and Hindi. More
            languages are coming soon.
          </em>
        </p>
      )}
      {BLOG_CHAT_POSTS.map((post) => {
        const c = post[lang];
        return (
          <article key={post.slug} style={{ marginTop: 32 }}>
            <h2>
              <Link href={`/${params.lang}/blog/${post.slug}`}>{c.title}</Link>
            </h2>
            <p>{c.description}</p>
            <p>
              <Link href={`/${params.lang}/blog/${post.slug}`}>{ui.read} →</Link>
            </p>
          </article>
        );
      })}
    </main>
  );
}
