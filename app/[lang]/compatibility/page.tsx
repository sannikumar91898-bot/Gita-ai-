import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import CompatibilityPage from "../../compatibility/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "विवाह मिलान और अनुकूलता" : "Marriage Matching & Compatibility";
  const description = isHindi ? "कुंडली अनुकूलता और विवाह मिलान — देखें दो कुंडलियाँ कितनी मिलती हैं।" : "Kundli compatibility and marriage matching — check how well two charts align.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/compatibility`,
      languages: hreflangForPath("/compatibility"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/compatibility`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function CompatibilityLangPage() {
  return <CompatibilityPage />;
}
