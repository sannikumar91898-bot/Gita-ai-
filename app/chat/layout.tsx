// app/chat/layout.tsx — bare /chat aur /chat/<persona> ke liye metadata +
// crawlable SEO content. Chat pages "use client" hain, isliye title/meta/
// canonical aur neeche wala intro + FAQ section yahin server side se aata hai.
// Title me "| GitaTalk" suffix NAHI likhna — root layout ka title template
// ("%s | GitaTalk") khud ek baar jod deta hai.
import type { Metadata } from "next";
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

export default function ChatLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ChatIntroSection />
    </>
  );
}
