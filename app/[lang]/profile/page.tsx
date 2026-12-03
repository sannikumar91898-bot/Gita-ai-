import type { Metadata } from "next";
import ProfileDashboardPage from "../../profile/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मेरी प्रोफाइल | GitaTalk" : "My Profile | GitaTalk";
  const description = isHindi ? "आपकी GitaTalk प्रोफाइल — कुंडली, वॉलेट, ऑर्डर और सेटिंग्स।" : "Your GitaTalk profile — Kundli, wallet, orders and settings.";
  return {
    title: title,
    description:
      description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/profile` },
    openGraph: {
      title: title,
      description:
        description,
      url: `https://www.gitatalk.in/${params.lang}/profile`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ProfileLangPage() {
  return <ProfileDashboardPage />;
}
