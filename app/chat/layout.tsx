// app/chat/layout.tsx — bare /chat aur /chat/<persona> ke liye metadata +
// crawlable SEO content. Chat pages "use client" hain, isliye title/meta/
// canonical aur neeche wala intro + FAQ section yahin server side se aata hai.
// Title me "| GitaTalk" suffix NAHI likhna — root layout ka title template
// ("%s | GitaTalk") khud ek baar jod deta hai.
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ChatIntroSection } from "@/components/ChatSeoSection";

export const metadata: Metadata = {
  title: "Talk to Astrologer — First Chat FREE",
  description:
    "Ask Gita, your AI astrologer, about love, marriage, career or health — calm, clear answers in your language. First chat free.",
  alternates: { canonical: "https://www.gitatalk.in/chat" },
  openGraph: {
    title: "Talk to Astrologer — First Chat FREE",
    description:
      "Ask Gita, your AI astrologer, about love, marriage, career or health — calm, clear answers in your language. First chat free.",
    url: "https://www.gitatalk.in/chat",
    siteName: "GitaTalk",
    type: "website",
  },
};

// Sirf chat pages ke liye: keyboard khulne par layout viewport bhi sikude
// ("resizes-content"), taaki 100dvh wala chat layout input box ko keyboard
// ke upar rakhe. Default "resizes-visual" par browser input dikhane ke liye
// poore page ko scroll kar deta tha — wahi mobile par dikhne wala jump tha.
// Baaki pages ka viewport (root layout) nahi badalta.
export const viewport: Viewport = {
  interactiveWidget: "resizes-content",
};

export default function ChatLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ChatIntroSection />
    </>
  );
}
