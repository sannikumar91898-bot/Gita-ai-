"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/app/Providers"; // 🔥 Context इम्पोर्ट किया

export default function BottomNav() {
  const pathname = usePathname();
  const { lang } = useApp(); // 🔥 ग्लोबल स्टेट से भाषा ली

  // 🔥 भाषा के हिसाब से लेबल्स का डिक्शनरी
  const labels: Record<string, Record<string, string>> = {
    hi: { home: "होम", chat: "चैट", daily: "राशिफल", kundli: "कुंडली", profile: "प्रोफाइल" },
    hinglish: { home: "Home", chat: "Chat", daily: "Daily", kundli: "Kundli", profile: "Profile" },
    en: { home: "Home", chat: "Chat", daily: "Daily", kundli: "Kundli", profile: "Profile" },
    te: { home: "హోమ్", chat: "చాట్", daily: "డైలీ", kundli: "కుండలి", profile: "ప్రొఫైల్" },
    ta: { home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", kundli: "ஜாதகம்", profile: "சுயவிவரம்" },
    kn: { home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", kundli: "ಕುಂಡಲಿ", profile: "ಪ್ರೊಫೈಲ್" },
    bn: { home: "হোম", chat: "চ্যাট", daily: "দৈনিক", kundli: "কুণ্ডলী", profile: "প্রোফাইল" },
    mr: { home: "होम", chat: "चॅट", daily: "दैनिक", kundli: "कुंडली", profile: "प्रोफाइल" },
    gu: { home: "હોમ", chat: "ચેટ", daily: "દૈનિક", kundli: "કુંડળી", profile: "પ્રોફાઇલ" },
    ml: { home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", kundli: "കുണ്ഡലി", profile: "പ്രൊഫൈൽ" },
  };

  // फॉलबैक के साथ ट्रांसलेशन फंक्शन
  const t = (key: string) => labels[lang || "hi"]?.[key] || labels["en"][key];

  // 🔥 अब लेबल्स डायनामिक हैं
  const items = [
    { href: "/", label: t("home"), emoji: "🏠" },
    { href: "/#astrologers", label: t("chat"), emoji: "💬" },
    { href: "/daily", label: t("daily"), emoji: "🌟" },
    { href: "/kundli", label: t("kundli"), emoji: "📜" },
    { href: "/profile", label: t("profile"), emoji: "👤" },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-orange-100 bg-white px-1 py-2"
    >
      {items.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : item.href === "/#astrologers"
              ? false
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 py-1 ${
              active ? "text-orange-600" : "text-gray-500"
            }`}
          >
            <span className="text-xl" aria-hidden="true">
              {item.emoji}
            </span>
            <span className="text-[10px] font-medium">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
