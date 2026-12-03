import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import ContactPage from "../../contact/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "संपर्क करें" : "Contact Us";
  const description = isHindi ? "अपने अकाउंट, ऑर्डर या रीडिंग में मदद के लिए GitaTalk सपोर्ट से संपर्क करें।" : "Contact GitaTalk support for help with your account, orders or readings.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/contact`,
      languages: hreflangForPath("/contact"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/contact`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ContactLangPage() {
  return <ContactPage />;
}
