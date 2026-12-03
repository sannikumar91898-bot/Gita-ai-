import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import PalmistryPage from "../../palmistry/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मुफ्त AI हस्तरेखा | ऑनलाइन हथेली पढ़ना" : "Free AI Palmistry | Hastrekha Reading Online";
  const description = isHindi ? "अपनी हथेली की फोटो अपलोड करें और मुफ्त AI हस्तरेखा जानें — रेखाएँ, पर्वत और मार्गदर्शन।" : "Upload your palm photo and get a free AI palmistry reading — lines, mounts and guidance.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/palmistry`,
      languages: hreflangForPath("/palmistry"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/palmistry`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function PalmistryLangPage() {
  return <PalmistryPage />;
}
