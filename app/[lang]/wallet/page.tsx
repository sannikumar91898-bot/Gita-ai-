import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import WalletPage from "../../wallet/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "wallet", { noindex: true, nofollow: true });
}

export default function WalletLangPage() {
  return <WalletPage />;
}
