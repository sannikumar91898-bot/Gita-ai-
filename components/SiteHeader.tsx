// components/SiteHeader.tsx
// Shared standard header — the SAME header on every page (homepage design).
// Logo (home) + Settings + Wallet pill + Login (guests only). Theme-aware:
// dark keeps the exact homepage look; light uses the site's light tokens.
"use client";

import Link from "next/link";
import { Settings } from "lucide-react";
import { useApp } from "@/app/Providers";

const LOGIN_TEXT: Record<string, string> = {
  hi: "लॉगिन",
  hinglish: "Login",
  en: "Login",
  te: "లాగిన్",
  ta: "உள்நுழைக",
  kn: "ಲಾಗಿನ್",
  bn: "লগইন",
  mr: "लॉगिन",
  gu: "લોગિન",
  ml: "ലോഗിൻ",
};

export default function SiteHeader() {
  const { me, lang, theme } = useApp();
  const isDark = theme === "dark";
  // Guests (not logged in) are the only ones who need to SEE login:
  // logged-in users never get the button. me is null until /api/me
  // loads, so no button flashes for logged-in users.
  const isGuest = me?.user?.isGuest === true;
  const walletBalanceRupees = (me?.user?.walletBalancePaise ?? 0) / 100;

  return (
    <header
      className={`no-print sticky top-0 z-40 flex w-full items-center justify-between border-b px-4 py-3.5 backdrop-blur-md ${
        isDark
          ? "border-white/5 bg-[#070b14]/95"
          : "border-orange-100 bg-[#FEF8EF]/95"
      }`}
    >
      <Link href={`/${lang}`} className="flex items-center gap-2.5">
        <img
          src="/icon-192.png"
          alt="GitaTalk - AI Astrologer"
          width={38}
          height={38}
          decoding="async"
          className="h-[38px] w-[38px] rounded-full border border-[#ff6b00]/50 object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://ui-avatars.com/api/?name=G&background=ff6b00&color=fff";
          }}
        />
        <span
          className={`text-[20px] font-bold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          GitaTalk
        </span>
      </Link>
      <div className="flex items-center gap-2.5">
        <Link
          href={`/${lang}/settings`}
          aria-label="Settings"
          title="Settings"
          className={`rounded-full p-2.5 border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${
            isDark
              ? "bg-[#151d2c] text-slate-300 border-slate-700 hover:bg-[#1f2937]"
              : "bg-white text-[#ff6b00] border-orange-200 hover:bg-orange-50"
          }`}
        >
          <Settings size={20} aria-hidden="true" />
        </Link>

        <Link
          href={`/${lang}/wallet`}
          className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-bold border transition-colors ${
            isDark
              ? "bg-[#151d2c] text-slate-200 border-slate-700 hover:bg-[#1f2937]"
              : "bg-orange-50 text-[#ff6b00] border-orange-200 hover:bg-orange-100"
          }`}
        >
          ₹{me?.user ? walletBalanceRupees : "0"}
          <span className="ml-0.5 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#ff6b00] text-[12px] text-white">
            +
          </span>
        </Link>

        {/* Login — guests only. A new user landing on any page can see
            at once that login exists and where it is. */}
        {isGuest && (
          <Link
            href={`/${lang}/login`}
            className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-2 text-[13px] font-extrabold text-white shadow-md transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]"
          >
            {LOGIN_TEXT[lang] || "Login"}
          </Link>
        )}
      </div>
    </header>
  );
}
