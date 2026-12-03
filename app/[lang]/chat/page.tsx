import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ChatPage from "../../chat/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "chat", { noindex: true });
}

export default function ChatLangPage() {
  return <ChatPage />;
}
