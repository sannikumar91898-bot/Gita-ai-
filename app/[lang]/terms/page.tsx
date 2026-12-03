import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import TermsPage from "../../terms/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "सेवा की शर्तें" : "Terms of Service";
  const description = isHindi ? "GitaTalk की सेवा शर्तें और रिफंड नीति।" : "Terms of service and refund policy for GitaTalk.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/terms`,
      languages: hreflangForPath("/terms"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/terms`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function TermsLangPage() {
  return <TermsPage />;
}
