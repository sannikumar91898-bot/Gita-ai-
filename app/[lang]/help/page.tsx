import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import HelpPage from "../../help/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "सहायता केंद्र" : "Help Center";
  const description = isHindi ? "GitaTalk की सहायता और FAQs — लॉगिन, वॉलेट, कुंडली, चैट और बहुत कुछ।" : "Help and FAQs for GitaTalk — login, wallet, kundli, chat and more.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/help`,
      languages: hreflangForPath("/help"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/help`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function HelpLangPage() {
  return <HelpPage />;
}
