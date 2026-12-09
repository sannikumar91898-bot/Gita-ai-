// app/chat/[id]/layout.tsx — /chat/<persona> (gita/kriti/devaki/gargi) ke liye
// asli title + meta + canonical, aur us jyotishi ka crawlable intro + FAQ.
// Pehle is page par root layout ka default title aata tha aur canonical tag
// missing tha — isliye GSC par impressions aane par bhi clicks nahi aate the.
// Title me "| GitaTalk" suffix NAHI likhna — root layout ka title template
// ("%s | GitaTalk") khud ek baar jod deta hai.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CHAT_PERSONA_META, isChatPersonaId } from "@/lib/chat-persona-meta";
import { ChatPersonaSeoSection } from "@/components/ChatSeoSection";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  if (!isChatPersonaId(params.id)) return {};
  const meta = CHAT_PERSONA_META[params.id];
  const url = `https://www.gitatalk.in/chat/${params.id}`;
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

export default function ChatPersonaLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { id: string };
}) {
  return (
    <>
      {children}
      <ChatPersonaSeoSection id={params.id} />
    </>
  );
}
