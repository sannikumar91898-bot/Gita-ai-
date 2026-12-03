import type { Metadata } from "next";
import TermsPage from "../../terms/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Terms of Service",
    description: "Terms of service and refund policy for GitaTalk.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/terms` },
    openGraph: {
      title: "Terms of Service",
      description: "Terms of service and refund policy for GitaTalk.",
      url: `https://www.gitatalk.in/${params.lang}/terms`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function TermsLangPage() {
  return <TermsPage />;
}
