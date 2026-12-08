// lib/manglik-faq.ts — Manglik Dosh article ka FAQ (SANNI ke Google
// People Also Ask research se, 2026-12-08). lib/blog.ts ke manglik post
// ke faqs ko page par override karta hai (app/[lang]/blog/[slug]/page.tsx
// dekho) — blog.ts ki 9,900 lines me edit karne ke bajay ye alag file
// hai, taaki PAA sawal saaf dikhen. EN: SANNI ke sawalon ka English
// version. HI: SANNI ke apne Hindi sawal (khud se translate nahi).
// Q1 me ghar article body se milaye gaye hain (1, 2, 4, 7, 8, 12) taaki
// intro se contradiction na ho. Tone calm/hopeful — koi darr nahi, koi
// fixed price nahi. Har jawab me Free Kundli / Matching / First Chat
// FREE ka ek clean link hota hai.
import type { BlogFaq } from "./blog";

export type FaqWithLink = BlogFaq & { link: { href: string; label: string } };

export const MANGLIK_FAQS: Record<"en" | "hi", FaqWithLink[]> = {
  en: [
    {
      q: "How do I check Manglik Dosh in my Kundli?",
      a: "Manglik Dosh is formed when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house of the birth chart. Put your birth date and time in GitaTalk's free Kundli tool and check your Manglik Dosh in 10 seconds.",
      link: { href: "/kundli", label: "Check your free Kundli" },
    },
    {
      q: "Can a Manglik boy or girl marry a non-Manglik?",
      a: "Yes — if the dosha is cancelled in the chart, or if Mars's effect eases after about 28 years of age, marriage is possible. Before the wedding, do get a Kundli matching check with Acharya Kriti for the right guidance.",
      link: { href: "/matching", label: "Check Kundli Matching free" },
    },
    {
      q: "What are the most effective and simple remedies for Manglik Dosh?",
      a: "Tuesday fast, Hanuman Chalisa, and Mangal Shanti Puja are considered the most effective remedies. To know which remedy will work fastest for your chart, start a free chat now.",
      link: { href: "/chat", label: "Start your first free chat" },
    },
    {
      q: "What is Partial Manglik Dosh?",
      a: "When Mars sits in one of the dosha houses but a benefic planet like Jupiter aspects it, it is called partial Manglik Dosh, which settles with simple remedies.",
      link: { href: "/kundli", label: "Check your free Kundli" },
    },
  ],
  hi: [
    {
      q: "कुंडली में मांगलिक दोष कैसे चेक करें?",
      a: "जब जन्म कुंडली के पहले, दूसरे, चौथे, सातवें, आठवें या बारहवें भाव में मंगल ग्रह स्थित होता है, तो मांगलिक दोष बनता है। आप अपनी जन्म तिथि और समय डालकर GitaTalk के Free Kundli टूल से 10 सेकंड में अपना मांगलिक दोष चेक कर सकते हैं।",
      link: { href: "/kundli", label: "अपनी फ्री कुंडली चेक करें" },
    },
    {
      q: "क्या मांगलिक लड़का या लड़की गैर-मांगलिक (Non-Manglik) से शादी कर सकते हैं?",
      a: "हाँ, यदि कुंडली में मंगल दोष का परिहार हो रहा हो या 28 वर्ष की आयु के बाद मंगल का प्रभाव कम हो जाए, तो विवाह संभव है। शादी से पहले सटीक सलाह के लिए Acharya Kriti से कुंडली मिलान ज़रूर करवाएँ।",
      link: { href: "/matching", label: "फ्री कुंडली मिलान करें" },
    },
    {
      q: "मांगलिक दोष खत्म करने के सबसे असरदार और सरल उपाय क्या हैं?",
      a: "मांगलिक दोष के प्रभाव को कम करने के लिए मंगलवार का व्रत, हनुमान चालीसा का पाठ और मंगल शांति पूजा सबसे प्रभावी माने जाते हैं। आपकी कुंडली के अनुसार कौन सा उपाय सबसे तेज़ काम करेगा, यह जानने के लिए अभी फ्री चैट शुरू करें।",
      link: { href: "/chat", label: "पहली फ्री चैट शुरू करें" },
    },
    {
      q: "आंशिक मांगलिक दोष (Partial Manglik Dosh) क्या होता है?",
      a: "जब मंगल ग्रह कुंडली के निर्धारित भावों में हो लेकिन उस पर शुभ ग्रहों (जैसे बृहस्पति) की दृष्टि हो, तो इसे आंशिक मांगलिक दोष कहते हैं, जो सामान्य उपाय से शांत हो जाता है।",
      link: { href: "/kundli", label: "अपनी फ्री कुंडली चेक करें" },
    },
  ],
};
