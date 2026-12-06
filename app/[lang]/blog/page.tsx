// app/[lang]/blog/page.tsx — blog list, 10 locales.
// Posts lib/blog.ts se aate hain (Kundli + Free Astrologer Chat).
// Article sirf en + hi me hai; baaki 8 locale ki list usi post ko
// English version par link karti hai (koi dead link nahi).
import type { Metadata } from "next";
import Link from "next/link";
import { SEO_LOCALES, hreflangForPath } from "@/lib/seo-meta";
import { contentLangFor } from "@/lib/seo-index-data";
import { BLOG_POSTS, getBlogContent, SITE_URL } from "@/lib/blog";

export const dynamicParams = false;

export async function generateStaticParams() {
  return SEO_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const cl = contentLangFor(params.lang);
  const title =
    cl === "hi"
      ? "GitaTalk Blog — फ्री AI कुंडली, फ्री ज्योतिषी चैट और राशिफल मार्गदर्शन"
      : "GitaTalk Blog — Free AI Kundli, Free Astrologer Chat & Horoscope Guidance";
  const description =
    cl === "hi"
      ? "GitaTalk ब्लॉग — फ्री AI कुंडली कैसे बनाएं, ज्योतिषी से फ्री चैट, राशिफल और ज्योतिष के बारे में सरल, ईमानदार मार्गदर्शन।"
      : "The GitaTalk blog — simple, honest guidance on free AI Kundli, free astrologer chat, horoscopes and Vedic astrology.";
  const url = `${SITE_URL}/${params.lang}/blog`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangForPath("/blog") },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
  };
}

export default function BlogListPage({ params }: { params: { lang: string } }) {
  const cl = contentLangFor(params.lang);
  const isHi = cl === "hi";
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1>{isHi ? "GitaTalk ब्लॉग" : "GitaTalk Blog"}</h1>
      <p>
        {isHi
          ? "फ्री AI कुंडली, फ्री ज्योतिषी चैट, राशिफल और वैदिक ज्योतिष के बारे में सरल, ईमानदार मार्गदर्शन — GitaTalk की अपनी टीम से।"
          : "Simple, honest guidance on free AI Kundli, free astrologer chat, horoscopes and Vedic astrology — from the GitaTalk team."}
      </p>
      <ul>
        {BLOG_POSTS.map((post) => {
          const content = getBlogContent(post, params.lang);
          // Article sirf en + hi me hai — baaki locale English article par jayein.
          // EN-only post (jaise aaj-ka-panchang) ka Hindi version hai hi nahi,
          // isliye uski list link hamesha English article par jati hai.
          const postLang = params.lang === "hi" && post.content.hi ? "hi" : "en";
          return (
            <li key={post.slug}>
              <article>
                <h2>
                  <Link href={`/${postLang}/blog/${post.slug}`}>{content.title}</Link>
                </h2>
                <p>
                  <time dateTime={post.datePublished}>{post.datePublished}</time>
                </p>
                <p>{content.description}</p>
                <p>
                  <Link href={`/${postLang}/blog/${post.slug}`}>
                    {isHi ? "पूरा लेख पढ़ें" : "Read the full article"}
                  </Link>
                </p>
              </article>
            </li>
          );
        })}
      </ul>
      <p>
        <Link href={`/${params.lang}/kundli`}>
          {isHi ? "अपनी फ्री AI कुंडली बनाएं" : "Make your free AI Kundli"}
        </Link>
        {" · "}
        <Link href={`/${params.lang}/chat`}>
          {isHi ? "ज्योतिषी से फ्री चैट" : "Free chat with an astrologer"}
        </Link>
        {" · "}
        <Link href={`/${params.lang}/daily`}>
          {isHi ? "आज का राशिफल देखें" : "See today's horoscope"}
        </Link>
      </p>
    </main>
  );
}
