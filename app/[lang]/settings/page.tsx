import type { Metadata } from "next";
import SettingsPage from "../../settings/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Settings",
    description: "Manage your GitaTalk account settings, language, theme and notifications.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/settings` },
    openGraph: {
      title: "Settings",
      description: "Manage your GitaTalk account settings, language, theme and notifications.",
      url: `https://www.gitatalk.in/${params.lang}/settings`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function SettingsLangPage() {
  return <SettingsPage />;
}
