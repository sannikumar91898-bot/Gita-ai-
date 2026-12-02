// app/[lang]/wallet/page.tsx — localized wrapper: /en/wallet (etc.) renders the
// same wallet page as /wallet. Same UI, no design change; only metadata is added.
// (Previously /en/wallet was a 404 because no [lang]/wallet route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "wallet",
    title: "My Wallet",
    description:
      "Recharge your GitaTalk wallet and talk to expert astrologers. Secure UPI and card payments.",
  });
}

export { default } from "../../wallet/page";
