import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import PrivacyContent from "@/components/PrivacyContent";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "गोपनीयता नीति" : "Privacy Policy";
  const description = isHindi
    ? "GitaTalk आपकी निजी जानकारी कैसे लेता है, इस्तेमाल करता है और सुरक्षित रखता है।"
    : "How GitaTalk collects, uses and protects your personal information.";
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/privacy-policy`,
      languages: hreflangForPath("/privacy-policy"),
    },
    openGraph: {
      title,
      description,
      url: `https://www.gitatalk.in/${params.lang}/privacy-policy`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function PrivacyPolicyLangPage() {
  return <PrivacyContent />;
}
