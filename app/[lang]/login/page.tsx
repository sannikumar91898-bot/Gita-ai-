import type { Metadata } from "next";
import LoginPage from "../../login/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Login | GitaTalk",
    description:
      "Login to GitaTalk with Google, Email or Phone OTP — save your Kundli, wallet and chat history.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/login` },
    openGraph: {
      title: "Login | GitaTalk",
      description:
        "Login to GitaTalk with Google, Email or Phone OTP — save your Kundli, wallet and chat history.",
      url: `https://www.gitatalk.in/${params.lang}/login`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function LoginLangPage() {
  return <LoginPage />;
}
