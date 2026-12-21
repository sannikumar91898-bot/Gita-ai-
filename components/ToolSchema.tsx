// components/ToolSchema.tsx — tool pages ke liye WebApplication schema.
// Sirf Google ke liye, user ko dikhta nahi. Sacchi jaankari hi: pehle 2 use
// FREE (chat: pehla chat FREE). Koi rating/star nahi — asli review abhi
// nahi hain, jhoothi AggregateRating kabhi mat lagao.
const TOOL_NAME: Record<string, Record<string, string>> = {
  matching: { en: "Free Kundli Matching (36 Guna Milan)", hi: "फ्री कुंडली मिलान (36 गुण मिलान)", hinglish: "Free Kundli Milan (36 Guna Milan)" },
  palmistry: { en: "Free AI Palmistry (Hastrekha)", hi: "फ्री AI हस्तरेखा", hinglish: "Free AI Hastrekha" },
  "face-reading": { en: "Free AI Face Reading", hi: "फ्री AI चेहरा पढ़ना", hinglish: "Free AI Chehra Padhna" },
  panchang: { en: "Today Panchang — Tithi, Nakshatra, Shubh Muhurat", hi: "आज का पंचांग — तिथि, नक्षत्र, शुभ मुहूर्त", hinglish: "Aaj Ka Panchang — Tithi, Nakshatra, Shubh Muhurat" },
  chat: { en: "Free AI Astrologer Chat", hi: "फ्री AI ज्योतिषी चैट", hinglish: "Free AI Jyotishi Chat" },
};

export default function ToolSchema({ tool, lang }: { tool: string; lang: string }) {
  const name = TOOL_NAME[tool]?.[lang] ?? TOOL_NAME[tool]?.en ?? "GitaTalk AI Astrologer";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${name} — GitaTalk AI Astrologer`,
    url: `https://www.gitatalk.in/${lang}/${tool}`,
    applicationCategory: "AstrologyApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      description: tool === "chat" ? "First chat free" : "First 2 uses free",
    },
    inLanguage: ["en", "hi", "hi-Latn", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
    provider: { "@type": "Organization", name: "GitaTalk", url: "https://www.gitatalk.in" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
