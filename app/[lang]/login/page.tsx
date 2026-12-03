import type { Metadata } from "next";
import LoginPage from "../../login/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "लॉगिन | GitaTalk" : "Login | GitaTalk";
  const description = isHindi ? "Google, ईमेल या फोन OTP से GitaTalk में लॉगिन करें — अपनी कुंडली, वॉलेट और चैट हिस्ट्री सहेजें।" : "Login to GitaTalk with Google, Email or Phone OTP — save your Kundli, wallet and chat history.";
  return {
    title: title,
    description:
      description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/login` },
    openGraph: {
      title: title,
      description:
        description,
      url: `https://www.gitatalk.in/${params.lang}/login`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function LoginLangPage() {
  return <LoginPage />;
}
