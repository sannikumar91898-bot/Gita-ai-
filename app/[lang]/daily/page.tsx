import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import DailyPage from "../../daily/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "आज का राशिफल | मुफ्त दैनिक राशिफल" : "Aaj Ka Rashifal | Daily Horoscope Free";
  const description = isHindi ? "सभी 12 राशियों का मुफ्त दैनिक राशिफल — शुभ रंग, शुभ अंक और आज का मार्गदर्शन।" : "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/daily`,
      languages: hreflangForPath("/daily"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/daily`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function DailyLangPage() {
  return <DailyPage />;
}
