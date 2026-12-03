import type { Metadata } from "next";
import PalmistryPage from "../../palmistry/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Free AI Palmistry | Hastrekha Reading Online",
    description: "Upload your palm photo and get a free AI palmistry reading — lines, mounts and guidance.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/palmistry` },
    openGraph: {
      title: "Free AI Palmistry | Hastrekha Reading Online",
      description: "Upload your palm photo and get a free AI palmistry reading — lines, mounts and guidance.",
      url: `https://www.gitatalk.in/${params.lang}/palmistry`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function PalmistryLangPage() {
  return <PalmistryPage />;
}
