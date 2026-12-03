import type { Metadata } from "next";
import HelpPage from "../../help/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Help Center",
    description: "Help and FAQs for GitaTalk — login, wallet, kundli, chat and more.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/help` },
    openGraph: {
      title: "Help Center",
      description: "Help and FAQs for GitaTalk — login, wallet, kundli, chat and more.",
      url: `https://www.gitatalk.in/${params.lang}/help`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function HelpLangPage() {
  return <HelpPage />;
}
