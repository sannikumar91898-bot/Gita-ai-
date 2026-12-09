// app/[lang]/chat/layout.tsx — /{lang}/chat aur /{lang}/chat/<persona> ke liye
// crawlable SEO content. Bare /chat aur /chat/<id> middleware se 308 karke
// /en/chat aur /en/chat/<id> par redirect hote hain, isliye PR #158 me
// app/chat/layout.tsx me joda gaya generic intro + FAQ section Google ko
// dikhne wale page par kabhi nahi pahunchta tha. Yahi section yahan bhi
// lagaya gaya hai — chat UI same rehta hai, section chat ke neeche
// (below the fold) dikhta hai.
// Metadata yahan NAHI: /{lang}/chat/page.tsx ka generateMetadata (noindex)
// aur /{lang}/chat/[id]/layout.tsx ka per-persona metadata jaise ka taisa
// rehta hai. Koi price, koi experience claim, koi darr wali baat nahi.
import type { ReactNode } from "react";
import { ChatIntroSection } from "@/components/ChatSeoSection";

export default function ChatLangLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ChatIntroSection />
    </>
  );
}
