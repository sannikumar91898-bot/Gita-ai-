// app/[lang]/kundli/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import KundliClient from './KundliClient';
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import Link from "next/link";

// 1. Dynamic SEO Metadata — title/description user ki bhasha me (10 locales),
// canonical + hreflang lib/seo-meta.ts se.
// Title/meta override (2026-12-09): purana title ("Free Online Kundli -
// GitaTalk") me koi concrete benefit nahi tha — competitors "PDF Download,
// No Login" jaisi baatein likhte hain. Naya title/description me janam
// kundli + free PDF ka faayda hai. "No Login" NAHI likha — kundli banane ke
// liye login chahiye (guest ko login par bheja jata hai); PDF window.print()
// se free milta hai, isliye "Free PDF" sach hai. Title me "| GitaTalk"
// suffix NAHI likhna — root layout ka title template khud ek baar jodta hai.
const KUNDLI_META_OVERRIDE: Record<string, [title: string, description: string]> = {
  en: ["Free Online Kundli — Janam Kundli & Free PDF Download",
    "Make your free janam kundli online — your birth chart with planetary positions, explained simply by your AI astrologer. Download your kundli PDF free."],
  hi: ["फ्री ऑनलाइन कुंडली — जन्म कुंडली और फ्री PDF डाउनलोड",
    "अपनी जन्म कुंडली ऑनलाइन फ्री में बनाएं — ग्रह स्थिति के साथ आपका बर्थ चार्ट, AI ज्योतिषी से आसान भाषा में समझें। कुंडली PDF फ्री में डाउनलोड करें।"],
  hinglish: ["Free Online Kundli — Janam Kundli & Free PDF Download",
    "Apni janam kundli online free mein banayein — grah sthiti ke saath aapka birth chart, AI jyotishi se aasaan bhasha mein samjhein. Kundli PDF free mein download karein."],
  te: ["ఉచిత ఆన్‌లైన్ జాతకం — జన్మ జాతకం & ఉచిత PDF డౌన్‌లోడ్",
    "మీ జన్మ జాతకాన్ని ఆన్‌లైన్‌లో ఉచితంగా రూపొందించండి — గ్రహ స్థితితో మీ బర్త్ చార్ట్, AI జ్యోతిష్యుడి నుండి సులభమైన భాషలో తెలుసుకోండి. జాతక PDF ఉచితంగా డౌన్‌లోడ్ చేసుకోండి."],
  ta: ["இலவச ஆன்லைன் ஜாதகம் — ஜனன ஜாதகம் & இலவச PDF பதிவிறக்கம்",
    "உங்கள் ஜனன ஜாதகத்தை ஆன்லைனில் இலவசமாக உருவாக்குங்கள் — கிரக நிலையுடன் உங்கள் பிறப்பு ஜாதகம், AI ஜோதிடரிடமிருந்து எளிய மொழியில் அறியுங்கள். ஜாதக PDF இலவசமாக பதிவிறக்குங்கள்."],
  kn: ["ಉಚಿತ ಆನ್‌ಲೈನ್ ಕುಂಡಲಿ — ಜನ್ಮ ಕುಂಡಲಿ & ಉಚಿತ PDF ಡೌನ್‌ಲೋಡ್",
    "ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಚಿತವಾಗಿ ರಚಿಸಿ — ಗ್ರಹ ಸ್ಥಿತಿಯೊಂದಿಗೆ ನಿಮ್ಮ ಬರ್ತ್ ಚಾರ್ಟ್, AI ಜ್ಯೋತಿಷಿಯಿಂದ ಸರಳ ಭಾಷೆಯಲ್ಲಿ ತಿಳಿಯಿರಿ. ಕುಂಡಲಿ PDF ಉಚಿತವಾಗಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ."],
  bn: ["ফ্রি অনলাইন কুণ্ডলী — জন্ম কুণ্ডলী ও ফ্রি PDF ডাউনলোড",
    "আপনার জন্ম কুণ্ডলী অনলাইনে ফ্রি তৈরি করুন — গ্রহের অবস্থান সহ আপনার বার্থ চার্ট, AI জ্যোতিষীর কাছ থেকে সহজ ভাষায় জানুন। কুণ্ডলী PDF ফ্রি ডাউনলোড করুন।"],
  mr: ["मोफत ऑनलाइन कुंडली — जन्म कुंडली व मोफत PDF डाउनलोड",
    "तुमची जन्म कुंडली ऑनलाइन मोफत तयार करा — ग्रहस्थितीसह तुमचे बर्थ चार्ट, AI ज्योतिषाकडून सोप्या भाषेत जाणून घ्या. कुंडली PDF मोफत डाउनलोड करा."],
  gu: ["મફત ઓનલાઇન કુંડળી — જન્મ કુંડળી & મફત PDF ડાઉનલોડ",
    "તમારી જન્મ કુંડળી ઓનલાઇન મફત બનાવો — ગ્રહ સ્થિતિ સાથે તમારું બર્થ ચાર્ટ, AI જ્યોતિષી પાસેથી સરળ ભાષામાં જાણો. કુંડળી PDF મફત ડાઉનલોડ કરો."],
  ml: ["സൗജന്യ ഓൺലൈൻ ജാതകം — ജന്മ ജാതകം & സൗജന്യ PDF ഡൗൺലോഡ്",
    "നിങ്ങളുടെ ജന്മ ജാതകം ഓൺലൈനിൽ സൗജന്യമായി ഉണ്ടാക്കൂ — ഗ്രഹസ്ഥിതിയോടെ നിങ്ങളുടെ ബർത്ത് ചാർട്ട്, AI ജ്യോതിഷിയിൽ നിന്ന് ലളിതമായ ഭാഷയിൽ അറിയൂ. ജാതക PDF സൗജന്യമായി ഡൗൺലോഡ് ചെയ്യൂ."],
};

// Step 3 (2026-12-30): Kundli page se matching ko mazboot internal link,
// anchor me 36 Guna saaf likha hai.
const MATCHING_LINK_LABEL: Record<string, string> = {
  en: "36 Guna Kundli Matching",
  hi: "36 गुण कुंडली मिलान",
  hinglish: "36 Guna Kundli Matching",
  te: "36 గుణ జాతక పొంతన",
  ta: "36 குண ஜாதக பொருத்தம்",
  kn: "36 ಗುಣ ಜಾತಕ ಹೊಂದಾಣಿಕೆ",
  bn: "36 গুণ কুণ্ডলী মিলন",
  mr: "36 गुण कुंडली मिलन",
  gu: "36 ગુણ કુંડળી મેળ",
  ml: "36 ഗുണ ജാതക പൊരുത്തം",
};

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const base = localizedMeta(params.lang, "kundli");
  const [title, description] = KUNDLI_META_OVERRIDE[params.lang] ?? KUNDLI_META_OVERRIDE.en;
  return {
    ...base,
    title,
    description,
    ...(base.openGraph ? { openGraph: { ...base.openGraph, title, description } } : {}),
  };
}

// 3. Tool ke liye alag Schema (SEO)
export default function KundliPage({ params }: { params: { lang: string } }) {
  const meta = localizedMeta(params.lang, "kundli");
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Free Online Kundli — GitaTalk AI Astrologer",
    "url": `https://www.gitatalk.in/${params.lang}/kundli`,
    "applicationCategory": "AstrologyApplication",
    "operatingSystem": "Web",
    "isAccessibleForFree": true,
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
      "description": "First 2 uses free",
    },
    "description": meta.description,
    // Sirf PUBLIC jaankari — kisi user ki janm/kundli detail schema me kabhi nahi.
    "inLanguage": ["en", "hi", "hi-Latn", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <KundliClient />
      {(params.lang === "hi" || params.lang === "en") && (
        <section className="bg-[#FFFBF5] px-4 py-6 text-center">
          <p className="text-[#1F2937]">
            {params.lang === "hi"
              ? "जन्म समय नहीं पता? "
              : "Do not know your birth time? "}
            <Link href={`/${params.lang}/blog/naam-rashi`} className="font-semibold text-[#9A3412] underline">
              {params.lang === "hi" ? "नाम से राशि जानें" : "Find your rashi by name"}
            </Link>
          </p>
        </section>
      )}
      <section className="bg-[#FFFBF5] px-4 py-4 text-center">
        <p className="text-[#1F2937]">
          <Link href={`/${params.lang}/matching`} className="font-semibold text-[#9A3412] underline">
            {MATCHING_LINK_LABEL[params.lang] ?? MATCHING_LINK_LABEL.en}
          </Link>
        </p>
      </section>
      <ToolGuideSection tool="kundli" lang={params.lang} />
      <ToolPageFooter lang={params.lang} />
    </>
  );
}