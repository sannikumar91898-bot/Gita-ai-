// components/AboutContent.tsx — the About Us page content.
// Rendered by app/[lang]/about/page.tsx. EN + HI full content;
// other locales see the English version (same pattern as the
// Privacy Policy page, which is English for all locales).
// Content direction — SANNI, 2026-12-05 (voice call):
//  - "Maine banaya, mera naam": GitaTalk ko Sanni Thakur ne banaya —
//    founder pehle, phir mission poora badhiya se.
//  - GitaTalk ek AI Astrologer hai, insaan NAHI — lekin jawab dene aur
//    samajhne me insaan astrologer se behtar; jawab real Vedic astrology
//    ke according (Lahiri ayanamsha, Vimshottari Dasha).
//  - Differentiators POSITIVE framing me: no fear-selling, no forced
//    payment deduction, no per-minute meter, sabse aasan istemal,
//    real response. Dusron ki burai karke nahi, sirf apni achhai.
//  - Price: koi specific price nahi, superlative claim bhi nahi — sirf FREE-first line.
// Founder: Sanni Thakur, Vaishali district, Bihar, India — SANNI ne
// 2026-12-05 ko khud bataya. Isse zyada personal detail nahi:
// no phone, no home address, no village, no email, no DOB,
// no founding date, no company registration claim.
"use client";

import { ArrowLeft, Sparkles, Info, Orbit, User, HeartHandshake, Mail, Languages } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/app/Providers";

type AboutCopy = {
  heroTitle: string;
  heroSub: string;
  badgeCalc: string;
  badgeFear: string;
  badgeLang: string;
  s1Title: string;
  s1Body: string;
  toolsTitle: string;
  s2Title: string;
  s2Body: string;
  s3Title: string;
  s3Body: string;
  s4Title: string;
  s4Body: string;
  freeLine: string;
  contactTitle: string;
  contactBody: string;
  contactCta: string;
};

const CONTENT: Record<"en" | "hi", AboutCopy> = {
  en: {
    heroTitle: "About Us",
    heroSub: "Vedic astrology, in your language — without fear.",
    badgeCalc: "Real Astronomical Calculation",
    badgeFear: "No Fear, No Pressure",
    badgeLang: "10 Languages",
    s1Title: "1. What is GitaTalk?",
    s1Body:
      "GitaTalk is a human-like AI Vedic astrology website. You can get a Free Kundli, chat with an AI astrologer, read your Daily Rashifal, check Kundli Matching, Panchang, Remedies, Palmistry and Face Reading — in 10 languages, any time of day.",
    toolsTitle: "What you can do on GitaTalk",
    s2Title: "2. Who made GitaTalk?",
    s2Body:
      "GitaTalk was built by Sanni Thakur, from Vaishali district, Bihar, India.",
    s3Title: "3. How does it work?",
    s3Body:
      "GitaTalk is an AI astrologer — not a human. But it listens, understands and answers better than a human astrologer: it understands your question in your own words and replies any time, day or night. Your kundli is calculated from real astronomical positions — using the astronomy-engine ephemeris, the Lahiri ayanamsha and the Vimshottari Dasha timeline. Every answer follows real Vedic astrology — as guidance and possibility, never as a fixed prediction. Our astrologers — Gita (Tarot & Love), Acharya Kriti (Vedic & Kundli), Dr Devaki Shastri (Vedic, KP & Celebrity) and Gargi Maa (Spiritual & Vastu) — are human-like AI astrologers, not real people.",
    s4Title: "4. Our mission",
    s4Body:
      "To bring accurate, fear-free and easy-to-understand astrology to everyone. GitaTalk is made to be the easiest to use — no fear-selling, no per-minute meter, no forced payments. You get a real, clear response to your question, and a small next step you can take.",
    freeLine: "First Chat FREE — and the first 2 uses of every tool FREE.",
    contactTitle: "Questions?",
    contactBody:
      "If you have a question about GitaTalk, write to us — we are here to help.",
    contactCta: "Contact Us",
  },
  hi: {
    heroTitle: "हमारे बारे में",
    heroSub: "वैदिक ज्योतिष, आपकी भाषा में — बिना डर के।",
    badgeCalc: "असली खगोलीय गणना",
    badgeFear: "बिना डर, बिना दबाव",
    badgeLang: "10 भाषाएँ",
    s1Title: "1. GitaTalk क्या है?",
    s1Body:
      "GitaTalk एक human-like AI वैदिक ज्योतिष वेबसाइट है। यहाँ आप फ्री कुंडली बना सकते हैं, AI ज्योतिषी से चैट कर सकते हैं, दैनिक राशिफल पढ़ सकते हैं, कुंडली मिलान, पंचांग, उपाय, हस्तरेखा और चेहरा पढ़ना (Face Reading) देख सकते हैं — 10 भाषाओं में, दिन के किसी भी समय।",
    toolsTitle: "GitaTalk पर आप क्या कर सकते हैं",
    s2Title: "2. GitaTalk किसने बनाया?",
    s2Body:
      "GitaTalk को सन्नी ठाकुर ने बनाया है — वे बिहार के वैशाली जिले, भारत से हैं।",
    s3Title: "3. यह कैसे काम करता है?",
    s3Body:
      "GitaTalk एक AI ज्योतिषी है — इंसान नहीं। लेकिन सुनने, समझने और जवाब देने में यह इंसान ज्योतिषी से बेहतर है: यह आपके सवाल को आपके अपने शब्दों में समझकर, दिन-रात किसी भी समय जवाब देता है। आपकी कुंडली असली खगोलीय स्थितियों से बनती है — astronomy-engine ephemeris, लाहिरी अयनांश और विंशोत्तरी दशा की समय-रेखा से। हर जवाब असली वैदिक ज्योतिष के अनुसार होता है — मार्गदर्शन और संभावना के रूप में, पक्की भविष्यवाणी के रूप में कभी नहीं। हमारे ज्योतिषी — गीता (टैरो और प्रेम), आचार्य कृति (वैदिक और कुंडली), डॉ. देवकी शास्त्री (वैदिक, KP और सेलिब्रिटी) और गार्गी माँ (आध्यात्मिक और वास्तु) — human-like AI ज्योतिषी हैं, असली इंसान नहीं।",
    s4Title: "4. हमारा मिशन",
    s4Body:
      "सही, डर-मुक्त और समझने में आसान ज्योतिष सब तक पहुँचाना। GitaTalk को सबसे आसान बनाया गया है — न डर बेचना, न प्रति-मिनट मीटर, न जबरदस्ती भुगतान। आपको अपने सवाल का असली, साफ जवाब मिलता है, और एक छोटा अगला कदम जो आप उठा सकते हैं।",
    freeLine: "पहली चैट FREE — और हर टूल के पहले 2 उपयोग FREE।",
    contactTitle: "कोई सवाल है?",
    contactBody:
      "GitaTalk के बारे में कोई सवाल हो तो हमें लिखें — हम मदद के लिए यहाँ हैं।",
    contactCta: "संपर्क करें",
  },
};

// Har tool chip par ek clean FREE line — EN + HI (SANNI, 2026-12-05):
// FREE har tool par prominent rahe, lekin ek hi line me "FREE FREE FREE"
// repeat nahi. Ye wahi sach hai jo site par hai: pehli chat FREE,
// har tool ke pehle 2 uses FREE.
const TOOLS: { en: string; hi: string; href: string }[] = [
  { en: "Free Kundli", hi: "फ्री कुंडली", href: "/kundli" },
  { en: "Free Chat", hi: "फ्री चैट", href: "/chat" },
  { en: "Free Daily Rashifal", hi: "फ्री दैनिक राशिफल", href: "/daily" },
  { en: "Free Matching", hi: "फ्री कुंडली मिलान", href: "/matching" },
  { en: "Free Panchang", hi: "फ्री पंचांग", href: "/panchang" },
  { en: "Free Remedies", hi: "फ्री उपाय", href: "/remedies" },
  { en: "Free Palmistry", hi: "फ्री हस्तरेखा", href: "/palmistry" },
  { en: "Free Face Reading", hi: "फ्री फेस रीडिंग", href: "/face-reading" },
];

export default function AboutContent() {
  const { theme, lang } = useApp();
  const isDark = theme === "dark";
  const c = lang === "hi" ? CONTENT.hi : CONTENT.en;

  const pageClass = isDark ? "bg-[#070B14] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800/80 bg-[#151D2C]/90 shadow-xl" : "border-orange-100 bg-white shadow-lg";

  return (
    <main className={`min-h-[100dvh] w-full px-4 pb-24 pt-5 font-sans ${pageClass}`}>
      <div className="mx-auto max-w-3xl space-y-6">

        {/* HERO HEADER */}
        <header className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#FF6B00] via-[#E65A00] to-[#B90000] p-6 shadow-xl flex items-center gap-4">
          <div className="absolute right-0 top-0 w-[200px] h-[200px] opacity-20 pointer-events-none mix-blend-screen">
            <Sparkles size={200} className="text-white" />
          </div>
          <Link href={`/${lang}`} className="relative z-10 rounded-xl bg-white/20 backdrop-blur-sm p-2.5 text-white hover:bg-white/30 transition-colors">
            <ArrowLeft size={22} />
          </Link>
          <div className="relative z-10 flex-1">
            <h1 className="text-[22px] font-black tracking-tight text-white flex items-center gap-2">
              {c.heroTitle} <Sparkles size={20} className="text-amber-200" />
            </h1>
            <p className="text-[13px] font-medium text-orange-100 mt-0.5">{c.heroSub}</p>
          </div>
        </header>

        {/* TRUST BADGES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className={`flex items-center gap-2 p-3 rounded-xl border ${isDark ? "border-emerald-500/20 bg-emerald-500/10" : "border-emerald-200 bg-emerald-50"}`}>
            <Orbit size={16} className="text-emerald-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>{c.badgeCalc}</span>
          </div>
          <div className={`flex items-center gap-2 p-3 rounded-xl border ${isDark ? "border-amber-500/20 bg-amber-500/10" : "border-amber-200 bg-amber-50"}`}>
            <HeartHandshake size={16} className="text-amber-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-amber-400" : "text-amber-700"}`}>{c.badgeFear}</span>
          </div>
          <div className={`flex items-center gap-2 p-3 rounded-xl border sm:col-span-1 col-span-2 ${isDark ? "border-blue-500/20 bg-blue-500/10" : "border-blue-200 bg-blue-50"}`}>
            <Languages size={16} className="text-blue-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-blue-400" : "text-blue-700"}`}>{c.badgeLang}</span>
          </div>
        </div>

        {/* MAIN CONTENT CARD */}
        <div className={`rounded-[1.5rem] border p-5 sm:p-7 space-y-7 ${cardClass}`}>

          {/* Section 1 — What is GitaTalk */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"}`}>
                <Info size={20} />
              </div>
              <h2 className={`text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                {c.s1Title}
              </h2>
            </div>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {c.s1Body}
            </p>
            <div className="pl-1 sm:pl-14 pt-1">
              <p className={`text-[12px] font-bold mb-2 ${isDark ? "text-slate-400" : "text-gray-500"}`}>{c.toolsTitle}</p>
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={`/${lang}${tool.href}`}
                    className={`text-[12px] font-bold px-3 py-1.5 rounded-full border transition-colors ${isDark ? "border-orange-500/30 bg-orange-500/10 text-orange-300 hover:bg-orange-500/20" : "border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100"}`}
                  >
                    {lang === "hi" ? tool.hi : tool.en}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2 — Founder */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"}`}>
                <User size={20} />
              </div>
              <h2 className={`text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                {c.s2Title}
              </h2>
            </div>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {c.s2Body}
            </p>
          </section>

          {/* Section 3 — How it works */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"}`}>
                <Orbit size={20} />
              </div>
              <h2 className={`text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                {c.s3Title}
              </h2>
            </div>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {c.s3Body}
            </p>
          </section>

          {/* Section 4 — Mission */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"}`}>
                <HeartHandshake size={20} />
              </div>
              <h2 className={`text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                {c.s4Title}
              </h2>
            </div>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {c.s4Body}
            </p>
          </section>

          {/* FREE LINE */}
          <div className={`rounded-2xl border p-4 text-center ${isDark ? "border-orange-500/30 bg-orange-500/10" : "border-orange-200 bg-orange-50"}`}>
            <p className={`text-[14px] font-black ${isDark ? "text-orange-300" : "text-orange-700"}`}>
              {c.freeLine}
            </p>
          </div>

          {/* CONTACT CTA */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"}`}>
                <Mail size={20} />
              </div>
              <h2 className={`text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`}>
                {c.contactTitle}
              </h2>
            </div>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
              {c.contactBody}
            </p>
            <div className="pl-1 sm:pl-14">
              <Link
                href={`/${lang}/contact`}
                className="inline-block rounded-xl bg-[#FF6B00] px-5 py-2.5 text-[13px] font-black text-white shadow-lg hover:bg-[#E65A00] transition-colors"
              >
                {c.contactCta} →
              </Link>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
