import type { Metadata } from "next";
import RemediesClient from "./RemediesClient";

export const metadata: Metadata = {
  title: "AI Gemstone Recommendation by Birth Chart & Kundli (Free)",
  description:
    "Get accurate AI gemstone recommendation based on your Vedic birth chart (Kundli), Lagna, and planetary positions. Discover lucky ratna, metal, finger, and wearing day.",
  keywords: [
    "ai gemstone recommendation",
    "gemstone recommendation by birth chart",
    "ai ratna suggestion",
    "lucky stone according to kundli",
    "vedic astrology gemstone calculator",
  ],
  alternates: {
    canonical: "https://www.gitatalk.in/remedies",
  },
  openGraph: {
    title: "AI Gemstone Recommendation by Birth Chart | GitaTalk",
    description:
      "Find your auspicious Vedic gemstone using AI Kundli analysis—complete with planet, metal, finger, and wearing day.",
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
        name: "GitaTalk AI Gemstone Recommendation",
        url: "https://www.gitatalk.in/remedies",
        applicationCategory: "AstrologyApplication",
        operatingSystem: "Web",
        description:
          "AI-powered Vedic astrology gemstone recommendation based on Lagna (Ascendant) and planetary strength in your Kundli.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does AI gemstone recommendation work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our AI astrologer analyzes your Ascendant (Lagna), Moon sign, and benefic planetary positions in your Vedic Kundli to recommend the most auspicious gemstone along with the right metal, finger, and day to wear it.",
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
