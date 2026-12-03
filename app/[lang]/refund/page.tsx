import type { Metadata } from "next";
import RefundPage from "../../refund/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Refund Policy",
    description: "Refund policy for GitaTalk wallet recharges and services.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/refund` },
    openGraph: {
      title: "Refund Policy",
      description: "Refund policy for GitaTalk wallet recharges and services.",
      url: `https://www.gitatalk.in/${params.lang}/refund`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function RefundLangPage() {
  return <RefundPage />;
}
