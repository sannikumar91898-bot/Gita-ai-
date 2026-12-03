import type { Metadata } from "next";
import CareerPage from "../../career/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Career Guidance | GitaTalk",
    description:
      "Simple career guidance from GitaTalk — know your strengths, take small steps daily, and talk to an astrologer about your career.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/career` },
    openGraph: {
      title: "Career Guidance | GitaTalk",
      description:
        "Simple career guidance from GitaTalk — know your strengths, take small steps daily, and talk to an astrologer about your career.",
      url: `https://www.gitatalk.in/${params.lang}/career`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function CareerLangPage() {
  return <CareerPage />;
}
