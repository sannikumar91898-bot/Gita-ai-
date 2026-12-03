import type { Metadata } from "next";
import PrivacyPage from "../../privacy/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Privacy Policy",
    description: "How GitaTalk collects, uses and protects your personal information.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/privacy-policy` },
    openGraph: {
      title: "Privacy Policy",
      description: "How GitaTalk collects, uses and protects your personal information.",
      url: `https://www.gitatalk.in/${params.lang}/privacy-policy`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function PrivacyPolicyLangPage() {
  return <PrivacyPage />;
}
