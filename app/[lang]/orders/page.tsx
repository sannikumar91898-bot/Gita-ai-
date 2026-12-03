import type { Metadata } from "next";
import OrdersPage from "../../orders/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मेरे ऑर्डर | GitaTalk" : "My Orders | GitaTalk";
  const description = isHindi ? "अपने GitaTalk ऑर्डर और खरीदारी देखें।" : "View your GitaTalk orders and purchases.";
  return {
    title: title,
    description: description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/orders` },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/orders`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function OrdersLangPage() {
  return <OrdersPage />;
}
