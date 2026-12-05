// components/SiteBottomNav.tsx
// Shared standard bottom navigation — the SAME nav on every page
// (homepage design): Home / Chat / Daily / Profile. Theme-aware.
"use client";

import Link from "next/link";
import { Home, MessageCircle, Sun, User } from "lucide-react";
import { useApp } from "@/app/Providers";

const NAV_TEXT: Record<string, Record<string, string>> = {
  hi: { home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल" },
  hinglish: { home: "Home", chat: "Chat", daily: "Daily", profile: "Profile" },
  en: { home: "Home", chat: "Chat", daily: "Daily", profile: "Profile" },
  te: { home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్" },
  ta: { home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்" },
  kn: { home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್" },
  bn: { home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল" },
  mr: { home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल" },
  gu: { home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ" },
  ml: { home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", profile: "പ്രൊഫൈൽ" },
};

export type SiteNavItem = "home" | "chat" | "daily" | "profile";

export default function SiteBottomNav({
  active = null,
}: {
  active?: SiteNavItem | null;
}) {
  const { lang, theme } = useApp();
  const isDark = theme === "dark";
  const t = NAV_TEXT[lang] || NAV_TEXT.en;

  const items: { id: SiteNavItem; href: string; label: string; Icon: typeof Home }[] = [
    { id: "home", href: `/${lang}`, label: t.home, Icon: Home },
    { id: "chat", href: `/${lang}/chat`, label: t.chat, Icon: MessageCircle },
    { id: "daily", href: `/${lang}/daily`, label: t.daily, Icon: Sun },
    { id: "profile", href: `/${lang}/profile`, label: t.profile, Icon: User },
  ];

  return (
    <nav
      className={`no-print fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t py-2 backdrop-blur-md ${
        isDark
          ? "border-white/5 bg-[#070b14]/95"
          : "border-orange-100 bg-white/95"
      }`}
    >
      {items.map(({ id, href, label, Icon }) => (
        <Link
          key={id}
          href={href}
          {...(active === id ? { "aria-current": "page" as const } : {})}
          className={`flex flex-col items-center gap-0.5 rounded px-3 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${
            active === id
              ? "text-[#ff6b00]"
              : isDark
                ? "text-slate-400 hover:text-slate-200"
                : "text-slate-500 hover:text-slate-700"
          }`}
        >
          <Icon size={18} aria-hidden="true" />
          <span className="text-[9.5px] font-bold">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
