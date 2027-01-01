// app/[lang]/blog/[slug]/page.tsx — ek blog article, apni maujood locales me.
// Dono posts (Kundli + Free Astrologer Chat) isi page se render hote hain.
// Section-level generic `table` bhi render hota hai (chat article).
// generateStaticParams en+hi: baaki locale me ye route 404 deta hai
// (list page baaki locale se English article par link karta hai).
// Canonical + hreflang sirf maujood versions ke liye (en/hi/hinglish).
// FAQ: manglik-dosh-upay post ke liye SANNI ke Google People Also Ask
// research wale 4 sawal (lib/manglik-faq.ts) use hote hain — baaki posts
// apne lib/blog.ts wale faqs use karte hain. FAQPage JSON-LD bhi lagta hai.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_LOCALES, BLOG_POSTS, getBlogPost, getBlogContent, SITE_URL } from "@/lib/blog";
import type { BlogFaq, BlogLocale } from "@/lib/blog";
import { MANGLIK_FAQS } from "@/lib/manglik-faq";
import NaamRashiFinder from "@/components/NaamRashiFinder";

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
  // Naam Rashi (2026-12-29): position 12 par 0 click — chhota, saaf
  // title/description jo search shabd se seedha match kare.
  const naamMeta =
    post.slug === "naam-rashi"
      ? params.lang === "hi"
        ? {
            title: "नाम से राशि कैसे जानें? (A to Z नाम अक्षर राशि लिस्ट) | GitaTalk",
            description:
              "अपने नाम के पहले अक्षर (अ से ज्ञ / A to Z) से अपनी सही राशि जानें। जानिए मेष से मीन तक किस अक्षर की कौन सी राशि होती है और उसका स्वभाव।",
          }
        : {
            title: "Naam Rashi: Find Your Rashi by First Letter (A to Z List) | GitaTalk",
            description:
              "Find your correct rashi from the first letter of your name (A to Z). See which letter belongs to which sign, from Aries to Pisces, and its nature.",
          }
      : null;
  // Article titles lib/blog.ts me pehle se "| GitaTalk" par khatm hote hain
  // aur root layout ka template "%s | GitaTalk" hai — isliye absolute title,
  // warna "GitaTalk | GitaTalk" do baar aa jata hai.
  const pageTitle = naamMeta?.title ?? content.title;
  const pageDescription = naamMeta?.description ?? content.description;
  const metaTitle = pageTitle.endsWith("| GitaTalk")
    ? { absolute: pageTitle }
    : pageTitle;
  return {
    title: metaTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
      // Sirf maujood locales ke hreflang — hinglish-only article ka
      // x-default bhi wahi page hai, /en wala 404 nahi.
      languages: {
        ...Object.fromEntries(
          availableLocales.map((l) => [
            l === "hinglish" ? "hi-Latn" : l,
            `${SITE_URL}/${l}/blog/${post.slug}`,
          ])
        ),
        "x-default": `${SITE_URL}/${
          availableLocales.includes("en") ? "en" : availableLocales[0]
        }/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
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
  const isNaamRashiPost = post.slug === "naam-rashi";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.description,
    datePublished: post.datePublished,
    ...(isNaamRashiPost ? { dateModified: "2026-12-30" } : {}),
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

  // Naam Rashi (2026-12-29): sirf is page par Panchang jaisi shubh theme —
  // cream background, safed card, kesariya/maroon heading. Baaki blog
  // page bilkul pehle jaise rahenge.
  const isNaamRashi = post.slug === "naam-rashi";
  return (
    <main
      className={
        isNaamRashi
          ? "bg-[#FFFBF5] px-4 py-8 text-[17px] leading-8 text-[#1F2937] sm:px-5 sm:py-10 sm:text-lg sm:leading-9 [&_h1]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-snug [&_h1]:text-[#9A3412] sm:[&_h1]:text-4xl [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:text-[#9A3412] [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#7F1D1D] [&_p]:mb-5 [&_li]:mb-2 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-[#9A3412] [&_a]:underline [&_table]:mb-6 [&_table]:w-full [&_td]:p-2 [&_th]:p-2"
          : "mx-auto max-w-3xl px-5 py-10 text-[17px] leading-8 sm:text-lg sm:leading-9 [&_h1]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-snug sm:[&_h1]:text-4xl [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mb-5 [&_li]:mb-2 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:font-semibold [&_a]:text-amber-300 [&_a]:underline [&_table]:mb-6 [&_table]:w-full [&_td]:p-2 [&_th]:p-2"
      }
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <article
        className={
          isNaamRashi
            ? "mx-auto max-w-3xl rounded-3xl border border-[#FED7AA] bg-white px-5 py-8 shadow-sm sm:px-8"
            : undefined
        }
      >
        <h1>
          {post.slug === "naam-rashi"
            ? isHi
              ? "नाम से राशि कैसे जानें? (A to Z नाम अक्षर राशि लिस्ट)"
              : "Naam Rashi: Find Your Rashi by First Letter (A to Z List)"
            : content.title}
        </h1>
        <p>
          <time dateTime={post.datePublished}>{post.datePublished}</time>
          {isNaamRashi && (
            <>
              {" · "}
              {isHi ? "अपडेट: " : "Updated: "}
              <time dateTime="2026-12-30">{isHi ? "30 दिसंबर 2026" : "30 December 2026"}</time>
            </>
          )}
          {" — GitaTalk"}
        </p>
        {content.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {post.slug === "naam-rashi" && <NaamRashiFinder lang={lang} />}
        <div style={{ background: "#FFFBF5", border: "1px solid #FED7AA", borderRadius: 16, padding: 20, textAlign: "center", margin: "24px 0" }}>
          <Link href={content.ctaHref ? `/${lang}${content.ctaHref}` : `/${lang}/chat`} style={{ background: "#EA580C", color: "#FFFFFF", borderRadius: 999, padding: "14px 24px", fontWeight: 800, textDecoration: "none", minHeight: 48, display: "inline-flex", alignItems: "center" }}>
            {content.ctaPrimaryLabel ?? (isHi ? "अपनी कुंडली से सटीक उपाय पूछें (पहला सवाल FREE)" : lang === "hinglish" ? "Apni kundli se sahi upay poochhein (pehla sawal FREE)" : "Ask the right remedy from your Kundli (first question FREE)")}
          </Link>
        </div>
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
            <Link href={content.ctaHref ? `/${lang}${content.ctaHref}` : `/${lang}/kundli`}>
              {content.ctaPrimaryLabel ?? (isHi ? "अपनी फ्री AI कुंडली बनाएं" : "Make your free AI Kundli")}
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
                {isHi ? "36 गुण कुंडली मिलान" : "36 Guna Kundli Matching"}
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
