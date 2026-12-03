import type { Metadata } from "next";
import ProfileDashboardPage from "../../profile/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "My Profile | GitaTalk",
    description:
      "Your GitaTalk profile — Kundli, wallet, orders and settings.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/profile` },
    openGraph: {
      title: "My Profile | GitaTalk",
      description:
        "Your GitaTalk profile — Kundli, wallet, orders and settings.",
      url: `https://www.gitatalk.in/${params.lang}/profile`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ProfileLangPage() {
  return <ProfileDashboardPage />;
}
