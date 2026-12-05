// components/AboutContent.tsx — the About Us page content.
// Rendered by app/[lang]/about/page.tsx. Content = Google ka FINAL
// draft v2 (workspace/google-about-us-draft-v2-2026-12-05.md),
// SANNI-approved 2026-12-05 ~10:01 IST ("push", "haan kar do na
// bhai push") — HI + EN verbatim, sirf ye fixes/changes ke saath:
//  1. Privacy wala absolute claim HATA diya (standing rule) —
//     jagah par "aapki janm jaankari aur sawal private rehte hain"
//     (bina claim ke).
//  2. Absolute wade wale claim ko soft kiya — "sateek aur
//     nishpaksh vishleshan" (absolute wada nahi).
//  3. Location line add ki (brief se — v2 me nahi thi):
//     Sanni Thakur, Vaishali district, Bihar, India.
//  4. Vision line (SANNI, 2026-12-05 ~10:01 IST, top-one
//     positioning): "Hamara lakshya India ka #1 astrologer
//     platform banna hai" — MISSION ke roop me, fact ki tarah
//     fact ki tarah top-one claim NAHI likha; competitor ka naam
//     page par kahin NAHI hai; sirf apni khubiyan A to Z.
//  5. Ek extra bullet (SANNI ki differentiator list se):
//     24x7 AI, no per-minute meter, Lahiri + Vimshottari.
//  - Har tool chip par ek clean FREE line (SANNI, 2026-12-05):
//    FREE har tool par prominent rahe, lekin ek hi line me
//    "FREE FREE FREE" repeat nahi. Asli rule: pehli chat FREE,
//    har tool ke pehle 2 uses FREE.
// Founder ke baare me isse zyada personal detail nahi:
// no phone, no home address, no village, no email, no DOB,
// no founding date, no company registration claim.
// "Company" ka matlab GitaTalk brand/team hai — registered-company claim nahi.
"use client";

import { ArrowLeft, Sparkles, Info, Orbit, User, HeartHandshake, Mail, Languages, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/app/Providers";

type WhyBullet = { title: string; body: string };

type AboutCopy = {
  heroTitle: string;
  heroSub: string;
  badgeCalc: string;
  badgeFear: string;
  badgeLang: string;
  aboutTitle: string;
  aboutBody: string;
  missionTitle: string;
  missionBody: string;
  visionLine: string;
  whyTitle: string;
  whyBullets: WhyBullet[];
  servicesTitle: string;
  servicesBody: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  freeLine: string;
  contactTitle: string;
  contactBody: string;
  contactCta: string;
};

const CONTENT: Record<"en" | "hi", AboutCopy> = {
  en: {
    heroTitle: "About GitaTalk",
    heroSub: "A modern, reliable AI-powered Vedic Astrology platform.",
    badgeCalc: "Real Astronomical Calculation",
    badgeFear: "No Fear, No Pressure",
    badgeLang: "10 Languages",
    aboutTitle: "About GitaTalk",
    aboutBody:
      "GitaTalk (gitatalk.in) is a modern, reliable AI-powered Vedic Astrology platform founded by Sanni Thakur. It was created with a clear vision: to make authentic, accurate, and easy-to-understand astrological guidance accessible to everyone without fear, confusion, or hidden charges. Sanni Thakur is from Vaishali district, Bihar, India.",
    missionTitle: "Our Mission",
    missionBody:
      "Today, many people face misleading practices, fear-based predictions, and unnecessary financial charges in the name of astrology. GitaTalk was built to put an end to these unfair practices and keep astrology simple, transparent, and accessible for every individual.",
    visionLine:
      "Our goal is to become India's #1 astrology platform — a place where everyone gets accurate, easy and fear-free astrology guidance.",
    whyTitle: "How GitaTalk Delivers Better Insights Than a Traditional Consultation",
    whyBullets: [
      {
        title: "Fast, Unbiased, and Accurate Analysis",
        body: "Unlike human consultations that may take time or carry personal bias, GitaTalk's AI analyzes your birth chart, planetary positions, and dashas in seconds to deliver clear, practical, and realistic answers.",
      },
      {
        title: "Rooted in Authentic Vedic Astrology",
        body: "Our AI is trained on genuine Vedic Astrology principles, the KP System, Tarot, and Vastu. We strictly stand against superstition or fear-mongering.",
      },
      {
        title: "First Chat FREE & Complete Transparency",
        body: "There are no hidden fees or unexpected payment deductions on GitaTalk. You can start your First Chat FREE with complete peace of mind.",
      },
      {
        title: "Privacy",
        body: "Your birth details and personal questions remain private.",
      },
      {
        title: "24x7 AI, No Per-Minute Meter",
        body: "GitaTalk's AI answers any time, day or night — no clock-based charging, no waiting. Calculations follow the Lahiri ayanamsha and Vimshottari Dasha.",
      },
    ],
    servicesTitle: "What We Offer",
    servicesBody:
      "On GitaTalk, you can access free online Kundli generation, Kundli Matching (Guna Milan), Daily Horoscopes, Panchang, Palmistry, Gemstone recommendations, Face Reading, and instant AI chat consultations for career, marriage, and life guidance.",
    disclaimerTitle: "Disclaimer",
    disclaimerBody:
      "The insights provided on GitaTalk are based on traditional Vedic calculations and AI technology for guidance purposes only. They should not be considered a substitute for professional medical, legal, or financial advice.",
    freeLine: "First Chat FREE — and the first 2 uses of every tool FREE.",
    contactTitle: "Questions?",
    contactBody:
      "If you have a question about GitaTalk, write to us — we are here to help.",
    contactCta: "Contact Us",
  },
  hi: {
    heroTitle: "हमारे बारे में",
    heroSub: "एक आधुनिक और भरोसेमंद AI-आधारित वैदिक ज्योतिष प्लेटफ़ॉर्म।",
    badgeCalc: "असली खगोलीय गणना",
    badgeFear: "बिना डर, बिना दबाव",
    badgeLang: "10 भाषाएँ",
    aboutTitle: "हमारे बारे में (About GitaTalk)",
    aboutBody:
      "GitaTalk (gitatalk.in) भारत का एक आधुनिक और भरोसेमंद AI-आधारित वैदिक ज्योतिष (AI Vedic Astrology) प्लेटफ़ॉर्म है। इसकी स्थापना Sanni Thakur द्वारा इस उद्देश्य से की गई है कि हर व्यक्ति को बिना किसी डर, भ्रम या छिपे हुए शुल्क के सही और सटीक ज्योतिषीय मार्गदर्शन मिल सके। सन्नी ठाकुर, बिहार के वैशाली जिले, भारत से हैं।",
    missionTitle: "हमारा मकसद (Our Mission)",
    missionBody:
      "आज के समय में ज्योतिष के नाम पर कई जगह लोगों को डराया जाता है और महंगे उपायों के नाम पर अनचाहे पैसे खर्च करवाए जाते हैं। GitaTalk की शुरुआत इसी समस्या को खत्म करने और ज्योतिष को सबसे आसान, पारदर्शी और हर आम इंसान की पहुँच में लाने के लिए की गई है।",
    visionLine:
      "हमारा लक्ष्य भारत का #1 ज्योतिष प्लेटफ़ॉर्म बनना है — ऐसा प्लेटफ़ॉर्म जहाँ हर व्यक्ति को सही, आसान और डर-मुक्त ज्योतिष मिले।",
    whyTitle: "GitaTalk एक Human Astrologer से बेहतर कैसे है?",
    whyBullets: [
      {
        title: "सटीक और निष्पक्ष विश्लेषण",
        body: "जहाँ एक सामान्य मानव ज्योतिषी को कुंडली देखने में समय लग सकता है या मानवीय चूक हो सकती है, वहीं GitaTalk का AI सेकंडों में आपकी कुंडली के हर भाव, ग्रह और दशा का गहराई से विश्लेषण कर आपको स्पष्ट और व्यावहारिक (Real) जवाब देता है।",
      },
      {
        title: "पारंपरिक वैदिक सिद्धांतों पर आधारित",
        body: "हमारा AI सिस्टम पारंपरिक वैदिक ज्योतिष, केपी सिस्टम (KP System), टैरो और वास्तु की वास्तविक गणनाओं के आधार पर मार्गदर्शन देता है। यह किसी भी तरह के अंधविश्वास या डर को बढ़ावा नहीं देता।",
      },
      {
        title: "First Chat FREE और पूरी पारदर्शिता",
        body: "यहाँ आपसे कोई छिपा हुआ शुल्क या अनचाहा पेमेंट नहीं लिया जाता। आप अपनी पहली चैट बिल्कुल मुफ़्त (First Chat FREE) शुरू कर सकते हैं।",
      },
      {
        title: "गोपनीयता (Privacy)",
        body: "आपकी जन्म जानकारी और सवाल private रहते हैं।",
      },
      {
        title: "24x7 AI, बिना प्रति-मिनट मीटर",
        body: "GitaTalk का AI दिन-रात किसी भी समय जवाब देता है — न घड़ी देखकर चार्ज, न इंतज़ार। गणना लाहिरी अयनांश और विंशोत्तरी दशा के अनुसार होती है।",
      },
    ],
    servicesTitle: "हमारी प्रमुख सेवाएं",
    servicesBody:
      "GitaTalk पर आप मुफ्त ऑनलाइन कुंडली, कुंडली मिलान (Guna Milan), दैनिक राशिफल (Daily Horoscope), पंचांग, हस्तरेखा (Palmistry), रत्न सुझाव (Gemstone), फेस रीडिंग और करियर, विवाह या जीवन से जुड़े किसी भी सवाल के लिए तुरंत मार्गदर्शन प्राप्त कर सकते हैं।",
    disclaimerTitle: "अस्वीकरण (Disclaimer)",
    disclaimerBody:
      "GitaTalk पर दी जाने वाली जानकारी पारंपरिक वैदिक गणनाओं और AI तकनीक पर आधारित मार्गदर्शन के लिए है। इसे किसी भी चिकित्सीय, कानूनी या वित्तीय पेशेवर सलाह का विकल्प न माना जाए।",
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
  const iconChip = isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]";
  const headingClass = `text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`;
  const bodyClass = `text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`;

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

          {/* About */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Info size={20} />
              </div>
              <h2 className={headingClass}>{c.aboutTitle}</h2>
            </div>
            <p className={bodyClass}>{c.aboutBody}</p>
          </section>

          {/* Mission + vision */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <HeartHandshake size={20} />
              </div>
              <h2 className={headingClass}>{c.missionTitle}</h2>
            </div>
            <p className={bodyClass}>{c.missionBody}</p>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 font-bold ${isDark ? "text-orange-300" : "text-orange-700"}`}>
              {c.visionLine}
            </p>
          </section>

          {/* Why GitaTalk */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Sparkles size={20} />
              </div>
              <h2 className={headingClass}>{c.whyTitle}</h2>
            </div>
            <ul className="pl-1 sm:pl-14 space-y-3">
              {c.whyBullets.map((b) => (
                <li key={b.title} className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                  <strong className="text-[#ff6b00]">• {b.title}: </strong>
                  {b.body}
                </li>
              ))}
            </ul>
          </section>

          {/* Services + FREE tool chips */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Orbit size={20} />
              </div>
              <h2 className={headingClass}>{c.servicesTitle}</h2>
            </div>
            <p className={bodyClass}>{c.servicesBody}</p>
            <div className="pl-1 sm:pl-14 pt-1">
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

          {/* Disclaimer */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <ShieldCheck size={20} />
              </div>
              <h2 className={headingClass}>{c.disclaimerTitle}</h2>
            </div>
            <p className={bodyClass}>{c.disclaimerBody}</p>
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
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Mail size={20} />
              </div>
              <h2 className={headingClass}>{c.contactTitle}</h2>
            </div>
            <p className={bodyClass}>{c.contactBody}</p>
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
