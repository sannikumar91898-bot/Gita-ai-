import type { Metadata } from "next";
import WalletPage from "../../wallet/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मेरा वॉलेट" : "My Wallet";
  const description = isHindi ? "अपना GitaTalk वॉलेट रिचार्ज करें और विशेषज्ञ ज्योतिषियों से बात करें। सुरक्षित UPI और कार्ड भुगतान।" : "Recharge your GitaTalk wallet and talk to expert astrologers. Secure UPI and card payments.";
  return {
    title: title,
    description: description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/wallet` },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/wallet`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function WalletLangPage() {
  return <WalletPage />;
}
