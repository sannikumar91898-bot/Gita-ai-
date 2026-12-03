import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import FaceReadingPage from "../../face-reading/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मुफ्त AI चेहरा पढ़ना ऑनलाइन" : "Free AI Face Reading Online";
  const description = isHindi ? "वैदिक ज्योतिष पर आधारित मुफ्त AI फेस रीडिंग के लिए अपनी फोटो अपलोड करें।" : "Upload your photo for a free AI face reading based on Vedic astrology.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/face-reading`,
      languages: hreflangForPath("/face-reading"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/face-reading`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function FaceReadingLangPage() {
  return <FaceReadingPage />;
}
