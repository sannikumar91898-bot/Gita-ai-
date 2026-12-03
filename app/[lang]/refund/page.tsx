import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import RefundPage from "../../refund/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "refund");
}

export default function RefundLangPage() {
  return <RefundPage />;
}
