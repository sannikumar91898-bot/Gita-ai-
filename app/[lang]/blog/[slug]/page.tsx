successfully downloaded text file (SHA: 4c8ad54c47f222d92cd806c70b74f9c8b6c9e3f8)
// app/[lang]/blog/[slug]/page.tsx — ek blog article, sirf en + hi.
// Dono posts (Kundli + Free Astrologer Chat) isi page se render hote hain.
// Section-level generic `table` bhi render hota hai (chat article).
// generateStaticParams en+hi: baaki locale me ye route 404 deta hai
// (list page baaki locale se English article par link karta hai).
// Canonical + hreflang sirf maujood versions (en, hi) ke liye.
// FAQ: manglik-dosh-upay post ke liye SANNI ke Google People Also Ask
// research wale 4 sawal (lib/manglik-faq.ts) use hote hain — baaki posts
// apne lib/blog.ts wale faqs use karte hain. FAQPage JSON-LD bhi lagta hai.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_LOCALES, BLOG_POSTS, getBlogPost, getBlogContent, SITE_URL } from "@/lib/blog";
import type { BlogFaq, BlogLocale } from "@/lib/blog";
import { MANGLIK_FAQS } from "@/lib/manglik-faq";

type PageFaq = BlogFaq & { link?: { href: string; label: string } };

export const dynamicParams = false;

export async function generateStaticParams() {
  // EN-only post (jaise aaj-ka-panchang) sirf apni maujood locales me banta hai.
  return BLOG_POSTS.flatMap((post) =>
    (post.locales ?? BLOG_LOCALES).map((lang) => ({ lang, slug: post.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: { lang: string; slug: string };
}): Promise<Metadata> {
  const post = getBlogPost(params.slug);
  const availableLocales: BlogLocale[] = post?.locales ?? BLOG_LOCALES;
  if (!post || !availableLocales.includes(params.lang as BlogLocale)) {
    return {};
  }
  const content = getBlogContent(post, params.lang);
  const url = `${SITE_URL}/${params.lang}/blog/${post.slug}`;
  // Article titles lib/blog.ts me pehle se "| GitaTalk" par khatm hote hain
  // aur root layout ka template "%s | GitaTalk" hai — isliye absolute title,
  // warna "GitaTalk | GitaTalk" do baar aa jata hai.
  const metaTitle = content.title.endsWith("| GitaTalk")
    ? { absolute: content.title }
    : content.title;
  return {
    title: metaTitle,
    description: content.description,
    alternates: {
      canonical: url,
      languages: {
        ...(availableLocales.includes("en")
          ? { en: `${SITE_URL}/en/blog/${post.slug}` }
          : {}),
        ...(availableLocales.includes("hi")
          ? { hi: `${SITE_URL}/hi/blog/${post.slug}` }
          : {}),
        "x-default": `${SITE_URL}/en/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.description,
      url,
      siteName: "GitaTalk",
      type: "article",
    },
  };
}

export default function BlogArticlePage({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const post = getBlogPost(params.slug);
  // EN-only post ka doosri locale wala URL 404 deta hai (dynamicParams false).
  const available = post?.locales ?? BLOG_LOCALES;
  if (!post || !available.includes(params.lang as (typeof BLOG_LOCALES)[number])) {
    notFound();
  }
  const lang = params.lang;
  const content = getBlogContent(post, lang);
  const isHi = lang === "hi";
  const url = `${SITE_URL}/${lang}/blog/${post.slug}`;
  // Manglik Dosh article: SANNI ke People Also Ask wale 4 sawal; baaki
  // posts apne lib/blog.ts wale faqs use karte hain.
  const faqs: PageFaq[] =
    post.slug === "manglik-dosh-upay"
      ? MANGLIK_FAQS[lang as BlogLocale]
      : content.faqs;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.description,
    datePublished: post.datePublished,
    author: { "@type": "Organization", name: "GitaTalk", url: SITE_URL },
    publisher: { "@type": "Organization", name: "GitaTalk", url: SITE_URL },
    mainEntityOfPage: url,
    inLanguage: lang,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <article>
        <h1>{content.title}</h1>
        <p>
          <time dateTime={post.datePublished}>{post.datePublished}</time>
          {" — GitaTalk"}
        </p>
        {content.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p>
          <Link href={`/${lang}/kundli`}>
            {isHi ? "अपनी फ्री AI कुंडली बनाएं" : "Make your free AI Kundli"}
          </Link>
        </p>
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
            {section.table && (
              <table>
                <thead>
                  <tr>
                    {section.table.headers.map((h, i) => (
                      <th key={i}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, i) => (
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
        {content.comparison && (
          <section>
            <h2>{content.comparison.heading}</h2>
            <p>{content.comparison.intro}</p>
            <table>
              <thead>
                <tr>
                  {content.comparison.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.comparison.rows.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row">{row.aspect}</th>
                    <td>{row.aiKundli}</td>
                    <td>{row.pandit}</td>
                    <td>{row.sunSign}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        <section>
          <h2>{isHi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently asked questions"}</h2>
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
              {faq.link && (
                <p>
                  <Link href={`/${lang}${faq.link.href}`}>{faq.link.label}</Link>
                </p>
              )}
            </div>
          ))}
        </section>
        <section>
          <h2>{content.ctaTitle}</h2>
          <p>{content.ctaText}</p>
          <p>
            <Link href={`/${lang}/kundli`}>
              {isHi ? "अपनी फ्री AI कुंडली बनाएं" : "Make your free AI Kundli"}
            </Link>
            {" · "}
            <Link href={`/${lang}/chat`}>
              {content.ctaLabel ?? (isHi ? "पहली फ्री चैट शुरू करें" : "Start your first free chat")}
            </Link>
          </p>
        </section>
        <nav aria-label={isHi ? "संबंधित पेज" : "Related pages"}>
          <h2>{isHi ? "आगे पढ़ें" : "Keep reading"}</h2>
          <ul>
            <li>
              <Link href={`/${lang}/kundli`}>
                {isHi ? "फ्री AI कुंडली टूल" : "Free AI Kundli tool"}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/chat`}>
                {isHi ? "ज्योतिषी से फ्री चैट" : "Free chat with an astrologer"}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/matching`}>
                {isHi ? "कुंडली मिलान देखें" : "Check Kundli matching"}
              </Link>
            </li>
            <li>
              <Link href={`/${lang}/daily`}>
                {isHi ? "आज का राशिफल देखें" : "See today's horoscope"}
              </Link>
            </li>
            {(lang === "hi" || lang === "hinglish") &&
              post.slug !== "28-guna-milan-shadi-kar-sakte-hain" && (
                <li>
                  <Link href="/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain">
                    {isHi
                      ? "28 गुण मिलान है क्या शादी कर सकते हैं?"
                      : "28 Guna Milan Hai Kya Shadi Kar Sakte Hain?"}
                  </Link>
                </li>
              )}
            {content.relatedLinks?.map((link) => (
              <li key={link.href}>
                <Link href={`/${lang}${link.href}`}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}
