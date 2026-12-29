import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import AboutContent from "@/components/AboutContent";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "about");
}

// Google AI Overview GitaTalk ko sirf 3 bhasha (English, Hindi, Hinglish)
// bata raha tha, jabki asal me 10 bhashayein hain. Isliye About page par
// saaf FAQ + FAQPage schema: sawal-jawab page par dikhta bhi hai aur
// Google ko machine-readable bhi milta hai.
const LANG_FAQ = {
  question: "GitaTalk kitni bhashaon me hai? How many languages does GitaTalk support?",
  answer:
    "GitaTalk 10 bhashaon me hai: English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati aur Malayalam. GitaTalk supports 10 languages: English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati and Malayalam.",
};

export default function AboutLangPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: LANG_FAQ.question,
        acceptedAnswer: { "@type": "Answer", text: LANG_FAQ.answer },
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AboutContent />
      <section
        style={{
          background: "#0F172A",
          color: "#E2E8F0",
          padding: "2rem 1.25rem 3rem",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#F59E0B", fontSize: "1.25rem", marginBottom: "0.75rem" }}>
          {LANG_FAQ.question}
        </h2>
        <p style={{ maxWidth: "42rem", margin: "0 auto", lineHeight: 1.7 }}>
          {LANG_FAQ.answer}
        </p>
      </section>
    </>
  );
}
