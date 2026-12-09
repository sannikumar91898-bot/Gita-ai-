// app/[lang]/chat/[id]/layout.tsx — /{lang}/chat/<persona> ke liye metadata
// (canonical + asli title/meta) aur us jyotishi ka crawlable intro + FAQ.
// Ye page sirf bare /chat/<persona> page ko re-export karta tha — isliye
// is par bhi root layout ka default title aata tha, canonical missing tha.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CHAT_PERSONA_META, isChatPersonaId } from "@/lib/chat-persona-meta";
import { ChatPersonaSeoSection } from "@/components/ChatSeoSection";

export async function generateMetadata({
  params,
}: {
  params: { lang: string; id: string };
}): Promise<Metadata> {
  if (!isChatPersonaId(params.id)) return {};
  const meta = CHAT_PERSONA_META[params.id];
  const url = `https://www.gitatalk.in/${params.lang}/chat/${params.id}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

export default function ChatPersonaLangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { lang: string; id: string };
}) {
  return (
    <>
      {children}
      <ChatPersonaSeoSection id={params.id} />
    </>
  );
}
