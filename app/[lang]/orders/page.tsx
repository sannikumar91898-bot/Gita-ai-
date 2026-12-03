import type { Metadata } from "next";
import OrdersPage from "../../orders/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "My Orders | GitaTalk",
    description: "View your GitaTalk orders and purchases.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/orders` },
    openGraph: {
      title: "My Orders | GitaTalk",
      description: "View your GitaTalk orders and purchases.",
      url: `https://www.gitatalk.in/${params.lang}/orders`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function OrdersLangPage() {
  return <OrdersPage />;
}
