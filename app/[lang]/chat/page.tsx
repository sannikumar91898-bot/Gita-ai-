import type { Metadata } from "next";
import ChatPage from "../../chat/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Chat with Astrologer — First Chat FREE",
    description: "Chat live with expert astrologers on GitaTalk — love, marriage, career and more. First chat free.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/chat` },
    openGraph: {
      title: "Chat with Astrologer — First Chat FREE",
      description: "Chat live with expert astrologers on GitaTalk — love, marriage, career and more. First chat free.",
      url: `https://www.gitatalk.in/${params.lang}/chat`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ChatLangPage() {
  return <ChatPage />;
}
