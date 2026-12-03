import type { Metadata } from "next";
import WalletPage from "../../wallet/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "My Wallet",
    description: "Recharge your GitaTalk wallet and talk to expert astrologers. Secure UPI and card payments.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/wallet` },
    openGraph: {
      title: "My Wallet",
      description: "Recharge your GitaTalk wallet and talk to expert astrologers. Secure UPI and card payments.",
      url: `https://www.gitatalk.in/${params.lang}/wallet`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function WalletLangPage() {
  return <WalletPage />;
}
