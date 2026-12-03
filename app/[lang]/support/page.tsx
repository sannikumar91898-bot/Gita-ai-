import type { Metadata } from "next";
import SupportPage from "../../support/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Support | GitaTalk",
    description:
      "Contact GitaTalk support — report a problem or share feedback.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/support` },
    openGraph: {
      title: "Support | GitaTalk",
      description:
        "Contact GitaTalk support — report a problem or share feedback.",
      url: `https://www.gitatalk.in/${params.lang}/support`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function SupportLangPage() {
  return <SupportPage />;
}
