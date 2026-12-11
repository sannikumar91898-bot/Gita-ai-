// app/[lang]/chat/layout.tsx — /{lang}/chat aur /{lang}/chat/<persona> ke liye
// layout. Chat UI same rehta hai.
// NOTE (2026-12-11, SANNI): generic intro + FAQ section (ChatIntroSection,
// PR #158 me lagaya gaya tha) yahan se hataya gaya — chat box ke neeche
// extra lagta tha, users ko uski zaroorat nahi. /{lang}/chat noindex hai,
// isliye SEO loss zero hai. Persona pages (/chat/gita etc.) ka apna
// ChatPersonaSeoSection untouched rehta hai — wo alag layout se aata hai.
// Metadata yahan NAHI: /{lang}/chat/page.tsx ka generateMetadata (noindex)
// aur /{lang}/chat/[id]/layout.tsx ka per-persona metadata jaise ka taisa
// rehta hai. Koi price, koi experience claim, koi darr wali baat nahi.
import type { ReactNode } from "react";

export default function ChatLangLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
