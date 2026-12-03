// app/(localized)/[lang]/page.tsx
import type { Metadata } from "next";
import HomePage from "@/components/HomePage"; // 🔥 असली होमपेज इम्पोर्ट किया

const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
const BASE_URL = "https://www.gitatalk.in";

// SEO: हर भाषा के लिए उसी भाषा में title + description — पहले हर lang पर
// एक ही English title/description था, इसलिए Google Hindi पेज को English
// पेज का duplicate समझता था। Canonical + hreflang पहले जैसे ही हैं।
const HOME_META: Record<string, { title: string; description: string }> = {
  en: {
    title: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    description: "AI-powered Vedic astrology, kundli, tarot and matching.",
  },
  hi: {
    title: "GitaTalk – सर्वश्रेष्ठ AI ज्योतिषी और मुफ्त ऑनलाइन कुंडली",
    description: "AI से वैदिक ज्योतिष, कुंडली, टैरो और मिलान — सरल भाषा में, भरोसे के साथ।",
  },
  hinglish: {
    title: "GitaTalk – Best AI Jyotishi & Free Online Kundli",
    description: "AI-powered Vedic astrology, kundli, tarot aur matching — aasan bhasha mein, bharose ke saath.",
  },
  te: {
    title: "GitaTalk – ఉత్తమ AI జ్యోతిష్యుడు & ఉచిత ఆన్‌లైన్ జాతకం",
    description: "AIతో వేద జ్యోతిష్యం, జాతకం, టారో మరియు జాతక పొంతన — సులభమైన భాషలో.",
  },
  ta: {
    title: "GitaTalk – சிறந்த AI ஜோதிடர் & இலவச ஆன்லைன் ஜாதகம்",
    description: "AI மூலம் வேத ஜோதிடம், ஜாதகம், டாரோ மற்றும் பொருத்தம் — எளிய மொழியில்.",
  },
  kn: {
    title: "GitaTalk – ಅತ್ಯುತ್ತಮ AI ಜ್ಯೋತಿಷಿ ಮತ್ತು ಉಚಿತ ಆನ್‌ಲೈನ್ ಕುಂಡಲಿ",
    description: "AI ಮೂಲಕ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ, ಕುಂಡಲಿ, ಟ್ಯಾರೋ ಮತ್ತು ಹೊಂದಾಣಿಕೆ — ಸರಳ ಭಾಷೆಯಲ್ಲಿ.",
  },
  bn: {
    title: "GitaTalk – সেরা AI জ্যোতিষী ও ফ্রি অনলাইন কুণ্ডলী",
    description: "AI-চালিত বৈদিক জ্যোতিষ, কুণ্ডলী, ট্যারো ও মিলন — সহজ ভাষায়।",
  },
  mr: {
    title: "GitaTalk – सर्वोत्तम AI ज्योतिषी आणि मोफत ऑनलाइन कुंडली",
    description: "AI द्वारे वैदिक ज्योतिष, कुंडली, टॅरो आणि मिलन — सोप्या भाषेत.",
  },
  gu: {
    title: "GitaTalk – શ્રેષ્ઠ AI જ્યોતિષી અને મફત ઓનલાઇન કુંડળી",
    description: "AI દ્વારા વૈદિક જ્યોતિષ, કુંડળી, ટેરો અને મિલન — સરળ ભાષામાં.",
  },
  ml: {
    title: "GitaTalk – മികച്ച AI ജ്യോതിഷിയും സൗജന്യ ഓൺലൈൻ ജാതകവും",
    description: "AI ഉപയോഗിച്ചുള്ള വേദ ജ്യോതിഷം, ജാതകം, ടാരോ, പൊരുത്തം — ലളിതമായ ഭാഷയിൽ.",
  },
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const meta = HOME_META[lang] ?? HOME_META.en;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `${BASE_URL}/${lang}`,
      languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}`])),
    },
  };
}

export default async function LocalizedHome({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!locales.includes(lang)) return null;
  
  // 🔥 टेस्ट टेक्स्ट की जगह असली होमपेज रेंडर कर दिया
  return <HomePage lang={lang} />;
}
