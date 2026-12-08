// lib/yearly-faqs.ts — Yearly Rashifal sign pages ka FAQ (2026 + 2027).
// SANNI ke Google People Also Ask research se (2026-12-08): career,
// love/vivah, shubh mahina/upay, Shani Sade Sati — har rashi ke naam ke
// saath template. Tone calm/hopeful — koi darr/dosh panic, exact-date
// promise, negative disclaimer ya fixed price nahi. Har jawab me Free
// Kundli / Matching / First Chat FREE ka ek clean link hota hai.
// Q3 me koi khaas mahina invent nahi kiya — saal ke beech ka samay
// (Guru Kark/Singh se guzarta hai) likha hai, jo lib/yearly-rashifal.ts
// ke transit themes se milta hai.
import type { YearlySign, YearlyYear } from "./yearly-rashifal";

export type YearlyFaq = {
  q: string;
  a: string;
  link: { href: string; label: string };
};

function signName(sign: YearlySign, lang: string): string {
  return lang === "hi"
    ? sign.hindiName
    : sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
}

/** Is saal + rashi ke 4 FAQ — en + hi (baaki locale English fallback). */
export function yearlyFaqs(year: YearlyYear, sign: YearlySign, lang: string): YearlyFaq[] {
  const cl = lang === "hi" ? "hi" : "en";
  const name = signName(sign, lang);
  if (cl === "hi") {
    return [
      {
        q: `${year} में ${name} राशि वालों का करियर और नौकरी कैसी रहेगी?`,
        a: `साल ${year} ${name} राशि के जातकों के लिए करियर में नए अवसर लेकर आ रहा है। वर्ष के मध्य में पदोन्नति या नौकरी बदलने के प्रबल योग हैं। अपनी जन्म कुंडली के अनुसार सटीक समय जानने के लिए आप GitaTalk पर फ्री ऑनलाइन कुंडली चेक कर सकते हैं।`,
        link: { href: "/kundli", label: "अपनी फ्री कुंडली चेक करें" },
      },
      {
        q: `${year} में ${name} राशि की लव लाइफ और विवाह के क्या योग हैं?`,
        a: `वर्ष ${year} में प्रेम संबंधों में मधुरता आएगी और अविवाहित लोगों के लिए विवाह के अच्छे प्रस्ताव आ सकते हैं। अपने पार्टनर के साथ गुण मिलान करने के लिए हमारे Free Kundli Matching टूल का उपयोग करें।`,
        link: { href: "/matching", label: "फ्री कुंडली मिलान करें" },
      },
      {
        q: `${year} में ${name} राशि के लिए सबसे शुभ महीना और उपाय क्या हैं?`,
        a: `${year} में ${name} राशि के लिए साल के बीच के महीने सबसे फलदायी रहेंगे, जब गुरु कर्क और सिंह से गुज़रेगा। ग्रहों की शांति और व्यक्तिगत समस्याओं के समाधान के लिए आप हमारे AI Astrologer से पहला सवाल बिल्कुल मुफ्त (First Chat FREE) पूछ सकते हैं।`,
        link: { href: "/chat", label: "पहली फ्री चैट शुरू करें" },
      },
      {
        q: `क्या ${year} में ${name} राशि पर शनि की साढ़ेसाती या ढैय्या का असर रहेगा?`,
        a: `${year} में शनि की स्थिति के अनुसार ${name} राशि वालों को मिला-जुला परिणाम मिलेगा — कुछ महीनों में धैर्य चाहिए, कुछ में स्थिर मेहनत का फल मिलेगा। आपकी कुंडली में शनि की महादशा या साढ़ेसाती का सटीक प्रभाव जानने के लिए अभी Gita पर लाइव चैट करें।`,
        link: { href: "/chat", label: "Gita से अभी चैट करें" },
      },
    ];
  }
  return [
    {
      q: `How will career and jobs be for ${name} in ${year}?`,
      a: `${year} brings fresh opportunities in career for ${name}. The middle of the year looks strong for a promotion or a job change. To know the right timing for your own chart, check your free Kundli on GitaTalk.`,
      link: { href: "/kundli", label: "Check your free Kundli" },
    },
    {
      q: `What does ${year} hold for love life and marriage for ${name}?`,
      a: `${year} brings warmth to relationships, and good marriage proposals may come for those who are unmarried. Use our free Kundli Matching tool to check gun milan with your partner.`,
      link: { href: "/matching", label: "Check Kundli Matching free" },
    },
    {
      q: `Which is the most auspicious month for ${name} in ${year}, and what is the best remedy?`,
      a: `The middle months of ${year} look the most fruitful for ${name}, as Jupiter moves through Cancer and Leo. For peace of mind and personal guidance, ask our AI astrologer your first question free (First Chat FREE).`,
      link: { href: "/chat", label: "Start your first free chat" },
    },
    {
      q: `Will Shani Sade Sati or Dhaiyya affect ${name} in ${year}?`,
      a: `Saturn's position in ${year} brings mixed results for ${name} — some months ask for patience, others reward steady effort. To know the exact effect of Shani's Mahadasha or Sade Sati in your chart, chat live with Gita now.`,
      link: { href: "/chat", label: "Chat with Gita now" },
    },
  ];
}
