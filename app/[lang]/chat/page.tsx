import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ChatPage from "../../chat/page";
import ToolSchema from "@/components/ToolSchema";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "chat", { noindex: true });
}

export default function ChatLangPage({ params }: { params: { lang: string } }) {
  return (
    <>
      <ToolSchema tool="chat" lang={params.lang} />
      <ChatPage />
    </>
  );
}
