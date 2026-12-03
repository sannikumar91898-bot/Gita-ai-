import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import HealthPage from "../../health/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "स्वास्थ्य ज्योतिष" : "Health Astrology";
  const description = isHindi ? "स्वास्थ्य ज्योतिष मार्गदर्शन — नींद, आराम, सांस और रोज़ की सेहत।" : "Health astrology guidance — sleep, rest, breathing and daily wellbeing.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/health`,
      languages: hreflangForPath("/health"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/health`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function HealthLangPage() {
  return <HealthPage />;
}
