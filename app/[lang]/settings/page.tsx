import type { Metadata } from "next";
import SettingsPage from "../../settings/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "सेटिंग्स" : "Settings";
  const description = isHindi ? "अपनी GitaTalk अकाउंट सेटिंग्स, भाषा, थीम और नोटिफिकेशन संभालें।" : "Manage your GitaTalk account settings, language, theme and notifications.";
  return {
    title: title,
    description: description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/settings` },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/settings`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function SettingsLangPage() {
  return <SettingsPage />;
}
