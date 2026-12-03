import type { Metadata } from "next";
import ContactPage from "../../contact/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Contact Us",
    description: "Contact GitaTalk support for help with your account, orders or readings.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/contact` },
    openGraph: {
      title: "Contact Us",
      description: "Contact GitaTalk support for help with your account, orders or readings.",
      url: `https://www.gitatalk.in/${params.lang}/contact`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ContactLangPage() {
  return <ContactPage />;
}
