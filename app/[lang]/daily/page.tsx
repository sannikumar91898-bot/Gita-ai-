import type { Metadata } from "next";
import DailyPage from "../../daily/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Aaj Ka Rashifal | Daily Horoscope Free",
    description: "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/daily` },
    openGraph: {
      title: "Aaj Ka Rashifal | Daily Horoscope Free",
      description: "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.",
      url: `https://www.gitatalk.in/${params.lang}/daily`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function DailyLangPage() {
  return <DailyPage />;
}
