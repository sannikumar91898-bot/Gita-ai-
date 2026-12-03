import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import RefundPage from "../../refund/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "रिफंड नीति" : "Refund Policy";
  const description = isHindi ? "GitaTalk वॉलेट रिचार्ज और सेवाओं के लिए रिफंड नीति।" : "Refund policy for GitaTalk wallet recharges and services.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/refund`,
      languages: hreflangForPath("/refund"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/refund`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function RefundLangPage() {
  return <RefundPage />;
}
