// lib/seo-meta.ts — har page ka title/description, Hindi + English.
// Google ko har locale URL par alag listing dikhe, duplicate na lage.
// SANNI ke rules (2026-12-03):
//  - "First Chat FREE" / "Free Chat" wording rahegi — marketing rule.
//  - per-use price display kahin nahi — koi price text nahi likhna.
import type { Metadata } from "next";

export const SEO_LOCALES = ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"] as const;

// hreflang ke liye sahi tag: hinglish ka Google code nahi hota, hi-Latn use karo.
const HREFLANG_TAG: Record<string, string> = {
  en: "en", hi: "hi", hinglish: "hi-Latn", te: "te", ta: "ta",
  kn: "kn", bn: "bn", mr: "mr", gu: "gu", ml: "ml",
};

export type SeoPage =
  | "home" | "daily" | "chat" | "kundli" | "matching" | "panchang"
  | "palmistry" | "face-reading" | "remedies" | "help" | "contact"
  | "support" | "refund" | "career" | "compatibility" | "family"
  | "health" | "premium" | "terms" | "privacy" | "login";

const PAGE_PATH: Record<SeoPage, string> = {
  home: "", daily: "/daily", chat: "/chat", kundli: "/kundli",
  matching: "/matching", panchang: "/panchang", palmistry: "/palmistry",
  "face-reading": "/face-reading", remedies: "/remedies", help: "/help",
  contact: "/contact", support: "/support", refund: "/refund",
  career: "/career", compatibility: "/compatibility", family: "/family",
  health: "/health", premium: "/premium", terms: "/terms",
  privacy: "/privacy", login: "/login",
};

// [Hindi title, Hindi description, English title, English description]
const PAGE_META: Record<SeoPage, [string, string, string, string]> = {
  home: ["GitaTalk – बेस्ट AI ज्योतिषी, Free Chat और फ्री ऑनलाइन कुंडली",
    "AI ज्योतिषी से Free Chat, कुंडली, राशिफल, पंचांग और मिलान — आपकी भाषा में, फ्री में।",
    "GitaTalk – Best AI Astrologer, Free Chat & Free Online Kundli",
    "Free Chat with AI astrologer, kundli, rashifal, panchang and matching."],
  daily: ["आज का राशिफल | फ्री डेली होरोस्कोप",
    "आज का राशिफल — 12 राशियों के लिए शुभ रंग, शुभ अंक और आज की सलाह, फ्री में।",
    "Aaj Ka Rashifal | Daily Horoscope Free",
    "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today."],
  chat: ["ज्योतिषी से चैट करें — First Chat FREE",
    "GitaTalk पर ज्योतिषी से Free Chat करें — प्रेम, विवाह, करियर और बहुत कुछ। First Chat FREE.",
    "Chat with Astrologer — First Chat FREE",
    "Free Chat with expert astrologers on GitaTalk — love, marriage, career and more. First Chat FREE."],
  kundli: ["ऑनलाइन कुंडली - GitaTalk",
    "अपनी जन्म कुंडली ऑनलाइन बनाएं और AI ज्योतिषी से अपने बारे में जानें।",
    "Free Online Kundli - GitaTalk",
    "Generate your birth chart online and learn about yourself from our AI astrologer."],
  matching: ["कुंडली मिलान - गुण मिलान फ्री | GitaTalk",
    "विवाह के लिए कुंडली मिलान करें — गुण, नाड़ी और दोष की पूरी जानकारी फ्री में।",
    "Free Kundli Matching - Guna Milan | GitaTalk",
    "Check kundli matching for marriage — guna, nadi and dosha, free online."],
  panchang: ["आज का पंचांग - GitaTalk",
    "आज का पंचांग, तिथि, नक्षत्र और सूर्योदय का समय देखें।",
    "Today Panchang - GitaTalk",
    "Check today Panchang, tithi, nakshatra, and sunrise timings."],
  palmistry: ["हस्तरेखा - अपनी हथेली से जानें भविष्य | GitaTalk",
    "अपनी हथेली की फोटो से हस्तरेखा जानें — जीवन, करियर और विवाह की रेखाएं।",
    "Palmistry - Know Your Future from Your Palm | GitaTalk",
    "Read your palm from a photo — life, career and marriage lines, free."],
  "face-reading": ["फेस रीडिंग - चेहरे से जानें भविष्य | GitaTalk",
    "अपने चेहरे की फोटो से फेस रीडिंग करें — व्यक्तित्व और भविष्य की झलक।",
    "Face Reading - Free Face Reading | GitaTalk",
    "Free face reading from your photo — personality and future insights."],
  remedies: ["ग्रह के अनुसार रत्न - जनरल गाइड | GitaTalk",
    "किस ग्रह से कौन सा रत्न जुड़ा है — धातु, उंगली और पहनने का दिन, जनरल जानकारी।",
    "Gemstones by Planet — General Reference (Free) | GitaTalk",
    "A general reference of which gemstone is traditionally linked to each planet, with metal, finger, and wearing day."],
  help: ["सहायता केंद्र - GitaTalk Help",
    "GitaTalk की मदद — लॉगिन, वॉलेट, कुंडली, चैट और बहुत कुछ, सवाल-जवाब के साथ।",
    "Help Center",
    "Help and FAQs for GitaTalk — login, wallet, kundli, chat and more."],
  contact: ["संपर्क करें - GitaTalk",
    "GitaTalk से संपर्क करें — सवाल, सुझाव या मदद के लिए हमसे लिखें।",
    "Contact Us",
    "Contact GitaTalk — questions, feedback or help with your account."],
  support: ["सपोर्ट - अपनी शिकायत दर्ज करें | GitaTalk",
    "भुगतान या किसी भी दिक्कत के लिए सपोर्ट टिकट बनाएं — टिकट नंबर मिलेगा।",
    "Support - Raise a Ticket | GitaTalk",
    "Raise a support ticket for payment or any issue — you get a ticket reference."],
  refund: ["रिफंड नीति - GitaTalk",
    "GitaTalk की रिफंड नीति पढ़ें — कब और कैसे रिफंड मिलता है।",
    "Refund Policy",
    "Read GitaTalk refund policy — when and how refunds work."],
  career: ["करियर - GitaTalk में काम करें",
    "GitaTalk की टीम से जुड़ें — करियर के मौके देखें।",
    "Careers at GitaTalk",
    "Join the GitaTalk team — see open roles."],
  compatibility: ["राशि मिलान - Compatibility | GitaTalk",
    "दो राशियों की जोड़ी कितनी मिलती है — compatibility फ्री में देखें।",
    "Zodiac Compatibility | GitaTalk",
    "Check compatibility between two zodiac signs, free."],
  family: ["पारिवारिक ज्योतिष - Family Horoscope | GitaTalk",
    "परिवार के लिए ज्योतिष — बच्चों, माता-पिता और घर की सुख-शांति।",
    "Family Astrology | GitaTalk",
    "Family astrology — children, parents and harmony at home."],
  health: ["स्वास्थ्य राशिफल - Health Horoscope | GitaTalk",
    "आज का स्वास्थ्य राशिफल — सेहत के लिए ग्रहों की सलाह।",
    "Health Horoscope | GitaTalk",
    "Today health horoscope — planetary guidance for your wellbeing."],
  premium: ["प्रीमियम - GitaTalk Premium",
    "GitaTalk Premium — ज्यादा सुविधाएं, एक ही जगह।",
    "GitaTalk Premium",
    "GitaTalk Premium — more features in one place."],
  terms: ["नियम और शर्तें - GitaTalk",
    "GitaTalk के नियम और शर्तें पढ़ें।",
    "Terms & Conditions",
    "Read GitaTalk terms and conditions."],
  privacy: ["गोपनीयता नीति - Privacy Policy | GitaTalk",
    "GitaTalk आपकी जानकारी कैसे इस्तेमाल करता है और कैसे सुरक्षित रखता है।",
    "Privacy Policy",
    "How GitaTalk collects, uses and protects your personal information."],
  login: ["लॉगिन करें - GitaTalk",
    "GitaTalk में लॉगिन करें — कुंडली, चैट और वॉलेट इस्तेमाल करने के लिए।",
    "Login — GitaTalk",
    "Log in to GitaTalk — kundli, chat and wallet."],
};

export function safeSeoLang(lang: string): string {
  return (SEO_LOCALES as readonly string[]).includes(lang) ? lang : "en";
}

export function hreflangAlternates(lang: string, page: SeoPage): Record<string, string> {
  return hreflangForPath(PAGE_PATH[page]);
}

/** Kisi bhi path ke liye hreflang map (alias pages jaise /palm → /palmistry ke liye). */
export function hreflangForPath(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of SEO_LOCALES) {
    out[HREFLANG_TAG[l]] = `https://www.gitatalk.in/${l}${path}`;
  }
  out["x-default"] = `https://www.gitatalk.in/en${path}`;
  return out;
}

export function localizedMeta(lang: string, page: SeoPage, opts?: { noindex?: boolean }): Metadata {
  const safe = safeSeoLang(lang);
  const [hiTitle, hiDesc, enTitle, enDesc] = PAGE_META[page];
  const isHi = safe === "hi";
  const title = isHi ? hiTitle : enTitle;
  const description = isHi ? hiDesc : enDesc;
  const url = `https://www.gitatalk.in/${safe}${PAGE_PATH[page]}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangAlternates(safe, page) },
    openGraph: { title, description, url, siteName: "GitaTalk", type: "website" },
    ...(opts?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
