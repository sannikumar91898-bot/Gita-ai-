// components/PopularGuides.tsx — homepage internal-linking section.
// Google ko homepage se seedha sabse mazboot evergreen page tak raasta milta
// hai (indexing priority). Sirf hi/en/hinglish me dikhta hai taaki baaki
// bhashaon me galat bhasha ke label na aayein (language purity).
import Link from "next/link";

type GuideLink = { href: string; hi: string; en: string; hinglish: string };

const GUIDES: GuideLink[] = [
  { href: "/kundli", hi: "मुफ़्त ऑनलाइन कुंडली", en: "Free Online Kundli", hinglish: "Free Online Kundli" },
  { href: "/matching", hi: "कुंडली मिलान — 36 गुण", en: "Kundli Matching — 36 Guna", hinglish: "Kundli Matching — 36 Guna" },
  { href: "/palmistry", hi: "हस्तरेखा देखें", en: "Palmistry Reading", hinglish: "Hastrekha dekhein" },
  { href: "/face-reading", hi: "चेहरा वाचन", en: "Face Reading", hinglish: "Face Reading" },
  { href: "/chat/gita", hi: "गीता से बात करें — पहली चैट FREE", en: "Chat with Gita — First Chat FREE", hinglish: "Gita se baat karein — First Chat FREE" },
  { href: "/chat/kriti", hi: "आचार्य कृति से कुंडली समझें", en: "Understand Your Kundli with Acharya Kriti", hinglish: "Acharya Kriti se Kundli samjhein" },
  { href: "/daily", hi: "आज का राशिफल", en: "Today's Rashifal", hinglish: "Aaj ka Rashifal" },
  { href: "/panchang", hi: "आज का पंचांग", en: "Today's Panchang", hinglish: "Aaj ka Panchang" },
  { href: "/remedies", hi: "सरल उपाय", en: "Simple Remedies", hinglish: "Saral Upay" },
  { href: "/yearly-2027", hi: "2027 का वार्षिक राशिफल", en: "Yearly Horoscope 2027", hinglish: "2027 ka Varshik Rashifal" },
  { href: "/blog/kundli-matching-guna-milan-explained", hi: "गुण मिलान कैसे समझें", en: "Kundli Matching Guna Milan Explained", hinglish: "Guna Milan kaise samjhein" },
  { href: "/blog/manglik-dosh-upay", hi: "मांगलिक दोष के उपाय", en: "Manglik Dosh Remedies", hinglish: "Manglik Dosh ke Upay" },
  { href: "/blog/shani-sade-sati", hi: "शनि साढ़े साती", en: "Shani Sade Sati", hinglish: "Shani Sade Sati" },
  { href: "/blog/when-will-i-get-married", hi: "शादी कब होगी?", en: "When Will I Get Married?", hinglish: "Shadi kab hogi?" },
  { href: "/blog/free-ai-kundli-online", hi: "फ्री AI कुंडली कैसे बनाएं", en: "How to Make a Free AI Kundli", hinglish: "Free AI Kundli kaise banayein" },
  { href: "/blog/talk-to-astrologer-for-free", hi: "ज्योतिषी से मुफ़्त बात", en: "Talk to an Astrologer for Free", hinglish: "Jyotishi se free baat" },
  { href: "/matching/aries-leo", hi: "मेष–सिंह मिलान", en: "Aries–Leo Matching", hinglish: "Mesh–Singh Matching" },
  { href: "/matching/taurus-virgo", hi: "वृषभ–कन्या मिलान", en: "Taurus–Virgo Matching", hinglish: "Vrishabh–Kanya Matching" },
  { href: "/matching/cancer-scorpio", hi: "कर्क–वृश्चिक मिलान", en: "Cancer–Scorpio Matching", hinglish: "Kark–Vrishchik Matching" },
  { href: "/matching/gemini-libra", hi: "मिथुन–तुला मिलान", en: "Gemini–Libra Matching", hinglish: "Mithun–Tula Matching" },
  { href: "/yearly-2027/aries", hi: "मेष 2027 राशिफल", en: "Aries Horoscope 2027", hinglish: "Mesh 2027 Rashifal" },
  { href: "/yearly-2027/taurus", hi: "वृषभ 2027 राशिफल", en: "Taurus Horoscope 2027", hinglish: "Vrishabh 2027 Rashifal" },
  { href: "/yearly-2027/gemini", hi: "मिथुन 2027 राशिफल", en: "Gemini Horoscope 2027", hinglish: "Mithun 2027 Rashifal" },
  { href: "/yearly-2027/cancer", hi: "कर्क 2027 राशिफल", en: "Cancer Horoscope 2027", hinglish: "Kark 2027 Rashifal" },
  { href: "/daily/aries", hi: "मेष आज का राशिफल", en: "Aries Daily Horoscope", hinglish: "Mesh Aaj ka Rashifal" },
  { href: "/daily/leo", hi: "सिंह आज का राशिफल", en: "Leo Daily Horoscope", hinglish: "Singh Aaj ka Rashifal" },
  { href: "/gemstone/aries", hi: "मेष राशि का रत्न", en: "Gemstone for Aries", hinglish: "Mesh Rashi ka Ratna" },
  { href: "/blog", hi: "सभी मार्गदर्शक लेख", en: "All Astrology Guides", hinglish: "Saare Guide Articles" },
  { href: "/about", hi: "हमारी कहानी", en: "Our Story", hinglish: "Hamari Kahani" },
];

const HEADINGS: Record<string, string> = {
  hi: "लोकप्रिय मार्गदर्शक और टूल्स",
  en: "Popular Guides & Tools",
  hinglish: "Popular Guides & Tools",
};

export default function PopularGuides({
  lang,
  isDark,
}: {
  lang: string;
  isDark?: boolean;
}) {
  if (!HEADINGS[lang]) return null;
  const label = (g: GuideLink) =>
    lang === "hi" ? g.hi : lang === "hinglish" ? g.hinglish : g.en;
  return (
    <section
      aria-label={HEADINGS[lang]}
      className={`w-full rounded-[1.5rem] border p-5 ${
        isDark ? "border-slate-800/80 bg-[#151d2c]" : "border-orange-100 bg-white shadow-sm"
      }`}
    >
      <h2
        className={`text-[15px] font-black ${
          isDark ? "text-slate-100" : "text-slate-800"
        }`}
      >
        {HEADINGS[lang]}
      </h2>
      <nav className="mt-3 flex flex-wrap gap-2">
        {GUIDES.map((g) => (
          <>
          <Link
            key={g.href}
            href={`/${lang}${g.href}`}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors hover:text-[#ff6b00] ${
              isDark
                ? "border-slate-700 text-slate-300"
                : "border-orange-200 text-slate-600"
            }`}
          >
            {label(g)}
          </Link>
          {/* Palmistry article sirf hi/en me hai — hinglish par 404 hoga */}
          {g.href === "/palmistry" && (lang === "hi" || lang === "en") && (
            <Link
              href={`/${lang}/blog/palmistry-lines-explained`}
              className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors hover:text-[#ff6b00] ${
                isDark
                  ? "border-slate-700 text-slate-300"
                  : "border-orange-200 text-slate-600"
              }`}
            >
              {lang === "hi" ? "हस्तरेखा की मुख्य रेखाएँ समझें" : "Palm Lines Explained"}
            </Link>
          )}
          </>
        ))}
        {/* Naam Rashi article sirf hi/en me hai — hinglish par 404 hoga */}
        {(lang === "hi" || lang === "en") && (
          <Link
            href={`/${lang}/blog/naam-rashi`}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors hover:text-[#ff6b00] ${
              isDark
                ? "border-slate-700 text-slate-300"
                : "border-orange-200 text-slate-600"
            }`}
          >
            {lang === "hi" ? "नाम से राशि जानें" : "Find Rashi by Name"}
          </Link>
        )}
        {/* Hinglish long-tail article — sirf hinglish homepage par */}
        {lang === "hinglish" && (
          <Link
            href="/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain"
            className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors hover:text-[#ff6b00] ${
              isDark
                ? "border-slate-700 text-slate-300"
                : "border-orange-200 text-slate-600"
            }`}
          >
            28 Guna Milan — Shadi Kar Sakte Hain?
          </Link>
        )}
      </nav>
    </section>
  );
}
