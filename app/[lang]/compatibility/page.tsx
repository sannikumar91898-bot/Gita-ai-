import type { Metadata } from "next";
import CompatibilityPage from "../../compatibility/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Marriage Matching & Compatibility",
    description: "Kundli compatibility and marriage matching — check how well two charts align.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/compatibility` },
    openGraph: {
      title: "Marriage Matching & Compatibility",
      description: "Kundli compatibility and marriage matching — check how well two charts align.",
      url: `https://www.gitatalk.in/${params.lang}/compatibility`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function CompatibilityLangPage() {
  return <CompatibilityPage />;
}
