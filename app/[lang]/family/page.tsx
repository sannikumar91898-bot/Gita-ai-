import type { Metadata } from "next";
import FamilyPage from "../../family/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Family & Home Astrology",
    description: "Astrology guidance for family and home — relationships, harmony and wellbeing.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/family` },
    openGraph: {
      title: "Family & Home Astrology",
      description: "Astrology guidance for family and home — relationships, harmony and wellbeing.",
      url: `https://www.gitatalk.in/${params.lang}/family`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function FamilyLangPage() {
  return <FamilyPage />;
}
