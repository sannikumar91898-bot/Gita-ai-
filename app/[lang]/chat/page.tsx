import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";
import ChatPage from "../../chat/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "ज्योतिषी से चैट करें — पहली चैट FREE" : "Chat with Astrologer — First Chat FREE";
  const description = isHindi ? "GitaTalk पर विशेषज्ञ ज्योतिषियों से लाइव चैट करें — प्रेम, विवाह, करियर और बहुत कुछ। पहली चैट मुफ्त।" : "Chat live with expert astrologers on GitaTalk — love, marriage, career and more. First chat free.";
  return {
    title: title,
    description: description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/chat`,
      languages: hreflangForPath("/chat"),
    },
    openGraph: {
      title: title,
      description: description,
      url: `https://www.gitatalk.in/${params.lang}/chat`,
      siteName: "GitaTalk",
      type: "website",
    },
    // /chat login-gated shell hai — Google index me nahi aana chahiye.
    robots: { index: false, follow: true },
  };
}

export default function ChatLangPage() {
  return <ChatPage />;
}
