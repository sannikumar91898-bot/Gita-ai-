import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import OrdersPage from "../../orders/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "orders", { noindex: true, nofollow: true });
}

export default function OrdersLangPage() {
  return <OrdersPage />;
}
