import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import FamilyPage from "../../family/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "परिवार और घर का ज्योतिष" : "Family & Home Astrology";
  const description = isHindi ? "परिवार और घर के लिए ज्योतिष मार्गदर्शन — रिश्ते, सामंजस्य और सुख-शांति।" : "Astrology guidance for family and home — relationships, harmony and wellbeing.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/family`,
      languages: hreflangForPath("/family"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/family`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function FamilyLangPage() {
  return <FamilyPage />;
}
