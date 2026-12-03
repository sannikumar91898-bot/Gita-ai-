import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import SupportPage from "../../support/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "सपोर्ट | GitaTalk" : "Support | GitaTalk";
  const description = isHindi ? "GitaTalk सपोर्ट से संपर्क करें — कोई समस्या बताएं या सुझाव दें।" : "Contact GitaTalk support — report a problem or share feedback.";
  return {
    title: title,
    description:
      description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/support`,
      languages: hreflangForPath("/support"),
    },
    openGraph: {
      title: title,
      description:
        description,
      url: `https://www.gitatalk.in/${params.lang}/support`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function SupportLangPage() {
  return <SupportPage />;
}
