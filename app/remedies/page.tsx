import type { Metadata } from "next";
import RemediesClient from "./RemediesClient";

// Honest relabel (2026-12-03 tools fix, Option A): this page is a
// GENERAL planet–gemstone reference table. It takes no birth data and
// computes nothing, so it must not claim to be an "AI recommendation
// by Birth Chart & Kundli" or "accurate … based on Lagna and planetary
// strength". The page itself now says so plainly. A real personal
// recommendation (Option B, birth-data + computeChart) is a separate
// decision for SANNI — it is NOT shipped here.
export const metadata: Metadata = {
  title: "Gemstones by Planet — General Reference (Free) | GitaTalk",
  description:
    "A general reference of which gemstone is traditionally linked to each planet, with metal, finger, and wearing day. Not a personal recommendation — no birth details are used on this page.",
  keywords: [
    "gemstone by planet",
    "ratna reference",
    "vedic gemstone guide",
    "lucky stone by planet",
  ],
  alternates: {
    canonical: "https://www.gitatalk.in/remedies",
  },
  openGraph: {
    title: "Gemstones by Planet — General Reference | GitaTalk",
    description:
      "A general planet–gemstone reference: stone, metal, finger, and wearing day. For a personal recommendation, chat with our astrologer with your Kundli.",
    url: "https://www.gitatalk.in/remedies",
    type: "website",
  },
};

export default function RemediesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "GitaTalk Gemstone Reference",
        url: "https://www.gitatalk.in/remedies",
        applicationCategory: "AstrologyApplication",
        operatingSystem: "Web",
        description:
          "A general reference of gemstones traditionally linked to each Vedic planet, with metal, finger, and wearing day. Not a personal recommendation.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does gemstone recommendation work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A personal gemstone recommendation needs your birth chart: the Ascendant (Lagna), Moon sign, and benefic planetary positions. This page is only a general reference — for a personal recommendation, chat with our astrologer with your Kundli details.",
            },
          },
          {
            "@type": "Question",
            name: "Which gemstone is auspicious according to my Kundli?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Auspicious gemstones are selected based on the Lord of your Ascendant (1st house), 5th house, or 9th house. Avoid wearing gemstones of malefic planets without consulting an astrologer.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <RemediesClient />
    </>
  );
}
