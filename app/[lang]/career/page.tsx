import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import CareerPage from "../../career/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "करियर मार्गदर्शन | GitaTalk" : "Career Guidance | GitaTalk";
  const description = isHindi ? "GitaTalk से सरल करियर मार्गदर्शन — अपनी ताकत जानें, रोज़ छोटे कदम उठाएं और करियर पर ज्योतिषी से बात करें।" : "Simple career guidance from GitaTalk — know your strengths, take small steps daily, and talk to an astrologer about your career.";
  return {
    title: title,
    description:
      description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/career`,
      languages: hreflangForPath("/career"),
    },
    openGraph: {
      title: title,
      description:
        description,
      url: `https://www.gitatalk.in/${params.lang}/career`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function CareerLangPage() {
  return <CareerPage />;
}
