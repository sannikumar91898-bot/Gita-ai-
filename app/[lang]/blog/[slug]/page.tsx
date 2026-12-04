// app/[lang]/blog/[slug]/page.tsx — Blog article page (SEO Phase 1, PR-2 track).
// Post data: lib/blog-chat-post.ts (alag file, taaki Kundli worker ke lib/blog.ts
// se merge conflict na ho). MERGE NOTE: jab Kundli post wala PR merge ho, to
// lib/blog.ts me dono posts ko ek shared list me milao aur ye page us list se
// padhe — tab tak sirf CHAT_POST yahan se aata hai.
// Locales: en + hi full content; baaki 8 locale English fallback, page par
// saaf label ke saath (PR-1 rashi pattern). Date: 2026-12-04.
// Internal links: /{lang}/chat (primary), /{lang}/kundli, /{lang}/matching,
// /{lang}/daily. Scope lock: koi price text nahi, Wallet/Premium nahi.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getChatPost, BLOG_CHAT_POSTS } from "@/lib/blog-chat-post";
import { SEO_LOCALES } from "@/lib/seo-meta";

export function generateStaticParams() {
  return SEO_LOCALES.flatMap((lang) =>
    BLOG_CHAT_POSTS.map((post) => ({ lang, slug: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  const post = getChatPost(params.slug);
  if (!post) return {};
  const lang = params.lang === "hi" ? "hi" : "en";
  const c = post[lang];
  const canonical = `https://www.gitatalk.in/${lang}/blog/${post.slug}`;
  return {
    title: c.title,
    description: c.description,
    alternates: {
      canonical,
      languages: {
        en: `https://www.gitatalk.in/en/blog/${post.slug}`,
        hi: `https://www.gitatalk.in/hi/blog/${post.slug}`,
        "x-default": `https://www.gitatalk.in/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url: canonical,
      type: "article",
      publishedTime: post.datePublished,
    },
  };
}

export default function BlogArticlePage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const post = getChatPost(params.slug);
  if (!post) notFound();
  const lang = params.lang === "hi" ? "hi" : "en";
  const c = post[lang];
  const showFallbackNote = params.lang !== "en" && params.lang !== "hi";
  const chatHref = `/${params.lang}/chat`;
  const kundliHref = `/${params.lang}/kundli`;
  const matchingHref = `/${params.lang}/matching`;
  const dailyHref = `/${params.lang}/daily`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: c.title,
    description: c.description,
    datePublished: post.datePublished,
    author: { "@type": "Organization", name: "GitaTalk", url: "https://www.gitatalk.in" },
    publisher: { "@type": "Organization", name: "GitaTalk", url: "https://www.gitatalk.in" },
    mainEntityOfPage: `https://www.gitatalk.in/${lang}/blog/${post.slug}`,
  };

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "32px 16px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <p>
        <Link href={`/${params.lang}/blog`}>
          {lang === "hi" ? "← सभी लेख" : "← All articles"}
        </Link>
      </p>
      <h1>{c.title}</h1>
      {showFallbackNote && (
        <p>
          <em>
            This article is currently available in English and Hindi. More
            languages are coming soon.
          </em>
        </p>
      )}
      {c.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <p>
        <Link href={chatHref}>
          <strong>{c.ctaLabel} →</strong>
        </Link>
      </p>

      {c.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.bullets && (
            <ul>
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
          {s.table && (
            <table>
              <thead>
                <tr>
                  {s.table.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}

      <section>
        <h2>{lang === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}</h2>
        {c.faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>{c.ctaTitle}</h2>
        <p>{c.ctaText}</p>
        <p>
          <Link href={chatHref}>
            <strong>{c.ctaLabel} →</strong>
          </Link>
        </p>
        <p>
          {lang === "hi" ? "यह भी देखें: " : "See also: "}
          <Link href={kundliHref}>{lang === "hi" ? "फ्री कुंडली बनाएँ" : "Make your free kundli"}</Link>
          {" · "}
          <Link href={matchingHref}>{lang === "hi" ? "कुंडली मिलान" : "Kundli matching"}</Link>
          {" · "}
          <Link href={dailyHref}>{lang === "hi" ? "आज का राशिफल" : "Today's horoscope"}</Link>
        </p>
      </section>
    </main>
  );
}
