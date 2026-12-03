import type { Metadata } from "next";
import HealthPage from "../../health/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Health Astrology",
    description: "Health astrology guidance — sleep, rest, breathing and daily wellbeing.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/health` },
    openGraph: {
      title: "Health Astrology",
      description: "Health astrology guidance — sleep, rest, breathing and daily wellbeing.",
      url: `https://www.gitatalk.in/${params.lang}/health`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function HealthLangPage() {
  return <HealthPage />;
}
