import type { Metadata } from "next";
import FaceReadingPage from "../../face-reading/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Free AI Face Reading Online",
    description: "Upload your photo for a free AI face reading based on Vedic astrology.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/face-reading` },
    openGraph: {
      title: "Free AI Face Reading Online",
      description: "Upload your photo for a free AI face reading based on Vedic astrology.",
      url: `https://www.gitatalk.in/${params.lang}/face-reading`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function FaceReadingLangPage() {
  return <FaceReadingPage />;
}
