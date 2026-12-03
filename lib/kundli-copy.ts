/**
 * Kundli page copy — worry first, then the chart.
 *
 * Same pattern as lib/matching-copy.ts (commit e8a0cf35):
 * - SANNI's rule: on a tool page the user's worry comes FIRST, the
 *   result only after it. A chart without the worry feels like a
 *   verdict; a worry named back feels like being heard.
 * - FAQ + footer live in the PAGE component
 *   (app/[lang]/kundli/KundliClient.tsx), never in the API route
 *   (app/api/kundli/route.ts). The API route only calculates.
 * - Language: hi / hinglish / en have full copy here. The other 7
 *   supported languages fall back to en — the same fallback the
 *   KundliClient already uses for its UI table. No invented data:
 *   every line below is static copy, never a computed prediction.
 * - Tone (SANNI + Gita AI rule): warm, listen first, no fear, no
 *   pressure to buy, no FAIL / REJECT, no "100% guarantee", no
 *   expensive puja/gemstone as the only remedy.
 */

export type KundliWorryId = "marriage" | "career" | "money" | "health";

export const KUNDLI_WORRY_IDS: KundliWorryId[] = [
  "marriage",
  "career",
  "money",
  "health",
];

export type KundliCopyLang = "hi" | "hinglish" | "en";

/** The 3 languages with full copy; every other supported language falls back to "en". */
export function resolveKundliCopyLang(
  lang: string | null | undefined,
): KundliCopyLang {
  if (lang === "hi" || lang === "hinglish" || lang === "en") return lang;
  return "en";
}

const WORRY_LABELS: Record<KundliCopyLang, Record<KundliWorryId, string>> = {
  hi: {
    marriage: "शादी",
    career: "Career / नौकरी",
    money: "पैसा",
    health: "Health",
  },
  hinglish: {
    marriage: "Shaadi",
    career: "Career / Naukri",
    money: "Paisa",
    health: "Health",
  },
  en: {
    marriage: "Marriage",
    career: "Career / Job",
    money: "Money",
    health: "Health",
  },
};

export function kundliWorryLabel(
  id: KundliWorryId,
  lang: string | null | undefined,
): string {
  return WORRY_LABELS[resolveKundliCopyLang(lang)][id];
}

export function isKundliWorryId(value: unknown): value is KundliWorryId {
  return (
    typeof value === "string" &&
    (KUNDLI_WORRY_IDS as string[]).includes(value)
  );
}

const HOOK: Record<KundliCopyLang, { title: string; sub: string; trust: string }> = {
  hi: {
    title: "पहले अपनी चिंता बताओ — फिर कुंडली से समझो, आगे क्या करना है।",
    sub: "लग्न, चंद्र राशि, नक्षत्र और दशा — सब गणना से, simple words में। कोई डर नहीं, सिर्फ साफ़ जवाब।",
    trust: "कुंडली एक guide है, फैसला नहीं। पूरी report में क्या अच्छा है, क्या ध्यान चाहिए, और आगे क्या करना है — सब simple में मिलेगा।",
  },
  hinglish: {
    title: "Pehle apni chinta batao — phir kundli se samjho, aage kya karna hai.",
    sub: "Lagna, Moon Sign, Nakshatra aur Dasha — sab calculation se, simple words me. Koi darr nahi, sirf saaf jawab.",
    trust: "Kundli ek guide hai, faisla nahi. Poori report me kya achha hai, kya dhyaan chahiye, aur aage kya karna hai — sab simple me milega.",
  },
  en: {
    title: "First tell us your worry — then understand from your Kundli what to do next.",
    sub: "Lagna, Moon Sign, Nakshatra and Dasha — all calculated, in simple words. No fear, just a clear answer.",
    trust: "The Kundli is a guide, not a verdict. The full report shows what is good, what needs care, and what to do next — all in simple words.",
  },
};

export function kundliHook(lang: string | null | undefined): {
  title: string;
  sub: string;
  trust: string;
} {
  return HOOK[resolveKundliCopyLang(lang)];
}

export function kundliWorryQuestion(lang: string | null | undefined): string {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi") return "आपको सबसे ज़्यादा किस बात की चिंता है?";
  if (l === "hinglish") return "Aapko sabse zyada kis baat ki chinta hai?";
  return "What worries you the most?";
}

/** One-line reassurance shown before the chart — never a verdict, never fear. */
export function kundliReassurance(lang: string | null | undefined): string {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi")
    return "आपकी कुंडली गणना से बनी है — इसमें कोई अंदाज़ा नहीं है। पहले इसे आराम से देखें, फिर एक-एक करके समझते हैं।";
  if (l === "hinglish")
    return "Aapki kundli calculation se bani hai — isme koi andaza nahi hai. Pehle ise aaram se dekhein, phir ek-ek karke samajhte hain.";
  return "Your Kundli is made from calculation — nothing here is a guess. Look at it calmly first, then we will understand it one step at a time.";
}

/** Exactly ONE next step — from the worry first. */
export function kundliNextStepFor(
  worry: KundliWorryId | null | undefined,
  lang: string | null | undefined,
): string {
  const l = resolveKundliCopyLang(lang);
  if (worry === "marriage") {
    if (l === "hi") return "आज का एक step: अपनी कुंडली का 7th house (विवाह) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।";
    if (l === "hinglish") return "Aaj ka ek step: apni kundli ka 7th house (vivah) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.";
    return "One step for today: ask Gita ji one clear question about your 7th house (marriage) and dasha — the first chat is FREE.";
  }
  if (worry === "career") {
    if (l === "hi") return "आज का एक step: अपनी कुंडली का 10th house (career) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।";
    if (l === "hinglish") return "Aaj ka ek step: apni kundli ka 10th house (career) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.";
    return "One step for today: ask Gita ji one clear question about your 10th house (career) and dasha — the first chat is FREE.";
  }
  if (worry === "money") {
    if (l === "hi") return "आज का एक step: अपनी कुंडली का 2nd/11th house (धन) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।";
    if (l === "hinglish") return "Aaj ka ek step: apni kundli ka 2nd/11th house (dhan) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.";
    return "One step for today: ask Gita ji one clear question about your 2nd/11th house (money) and dasha — the first chat is FREE.";
  }
  if (worry === "health") {
    if (l === "hi") return "आज का एक step: अपनी कुंडली का 6th house (health) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।";
    if (l === "hinglish") return "Aaj ka ek step: apni kundli ka 6th house (health) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.";
    return "One step for today: ask Gita ji one clear question about your 6th house (health) and dasha — the first chat is FREE.";
  }
  if (l === "hi") return "आज का एक step: Gita ji से बात करके अपना सवाल साफ़ शब्दों में पूछो — पहली chat FREE है।";
  if (l === "hinglish") return "Aaj ka ek step: Gita ji se baat karke apna sawaal saaf shabdon me poochho — pehli chat FREE hai.";
  return "One step for today: ask Gita ji your question in plain words — the first chat is FREE.";
}

/** Warm advance warning — shown BEFORE the guest fills the form. Login rule unchanged. */
export function kundliLoginWarning(lang: string | null | undefined): string {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi") return "Kundli save करने और astrologer से बात करने के लिए login चाहिए। Google से 1 click में हो जाएगा। Kundli में आपको 2 free generation मिलेंगे, तीसरी बार से सिर्फ ₹2।";
  if (l === "hinglish") return "Kundli save karne aur astrologer se baat karne ke liye login chahiye. Google se 1 click me ho jayega. Kundli me aapko 2 free generation milenge, teesri baar se sirf ₹2.";
  return "Login is needed to save your Kundli and talk to an astrologer. Google sign-in takes 1 click. You get 2 free generations for Kundli, and only ₹2 from the 3rd one.";
}

export function kundliEmptyFormError(lang: string | null | undefined): string {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi") return "कृपया अपना नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें — फिर कुंडली बनाएं।";
  if (l === "hinglish") return "Kripya apna naam, janm tithi, janm samay aur janm sthan sahi bharein — phir kundli banayein.";
  return "Please fill in your name, birth date, birth time and birth place correctly — then generate your Kundli.";
}

export function kundliConsentError(lang: string | null | undefined): string {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi") return "आगे बढ़ने के लिए कृपया consent वाले box पर tick करें।";
  if (l === "hinglish") return "Aage badhne ke liye kripya consent wale box par tick karein.";
  return "Please tick the consent box to continue.";
}

/** Plain-language gloss for the hard terms on the result screen. */
export function kundliTermGloss(
  term: "lagna" | "rashi" | "nakshatra" | "dasha",
  lang: string | null | undefined,
): string {
  const l = resolveKundliCopyLang(lang);
  const table: Record<KundliCopyLang, Record<string, string>> = {
    hi: {
      lagna: "Lagna — जन्म के समय पूर्व दिशा में उदय हो रही राशि",
      rashi: "चंद्र राशि — जन्म के समय चंद्रमा जिस राशि में था",
      nakshatra: "नक्षत्र — जन्म के समय चंद्रमा जिस तारे के समूह में था",
      dasha: "दशा — अभी कौन से ग्रह का समय चल रहा है",
    },
    hinglish: {
      lagna: "Lagna — janm ke samay east me rise ho rahi rashi",
      rashi: "Moon Sign — janm ke samay Chandrama kis rashi me tha",
      nakshatra: "Nakshatra — janm ke samay Chandrama kis star group me tha",
      dasha: "Dasha — abhi kis grah ka samay chal raha hai",
    },
    en: {
      lagna: "Lagna — the sign rising in the east at your birth",
      rashi: "Moon Sign — the sign the Moon was in at your birth",
      nakshatra: "Nakshatra — the star group the Moon was in at your birth",
      dasha: "Dasha — which planet's period is running now",
    },
  };
  return table[l][term];
}

/** FAQ + footer — in the Page, never in the API route. */
export function kundliFaq(lang: string | null | undefined): {
  introTitle: string;
  introBody: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  copyright: string;
  disclaimer: string;
} {
  const l = resolveKundliCopyLang(lang);
  if (l === "hi") {
    return {
      introTitle: "Free Online Kundli — अपनी जन्म कुंडली बनाएं",
      introBody:
        "जन्म कुंडली आपके जन्म के समय ग्रहों की स्थिति का नक्शा है — लग्न, चंद्र राशि, नक्षत्र और दशा। GitaTalk की कुंडली गणना से बनती है, अंदाज़े से नहीं। अपनी कुंडली बनाएं और समझें कि आपके ग्रह क्या कह रहे हैं।",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqs: [
        {
          q: "कुंडली बनाने के लिए क्या चाहिए?",
          a: "सिर्फ तीन चीज़ें — जन्म तिथि, जन्म समय और जन्म स्थान। जन्म समय सही हो तो लग्न और दशा सटीक बनते हैं; अगर समय पता नहीं है, तो 12:00 PM मान लिया जाता है और कुंडली पर साफ़ लिखा जाता है।",
        },
        {
          q: "क्या कुंडली में बताई गई बातें पक्की होती हैं?",
          a: "ज्योतिष के हिसाब से हाँ — कुंडली में जो योग बनता है, उसके अनुसार ऐसा ही होता है। ग्रहों की स्थिति से समय और दिशा साफ़ दिखती है, और दशा बताती है कि वह समय कब आएगा।",
        },
        {
          q: "पहली कुंडली free है?",
          a: "हाँ — login के बाद हर tool की तरह कुंडली की भी पहली 2 generation free हैं, तीसरी बार से सिर्फ ₹2।",
        },
      ],
      copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
      disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    };
  }
  if (l === "hinglish") {
    return {
      introTitle: "Free Online Kundli — Apni Janam Kundli Banayein",
      introBody:
        "Janam Kundli aapke janm ke samay grahon ki sthiti ka naksha hai — Lagna, Moon Sign, Nakshatra aur Dasha. GitaTalk ki kundli calculation se banti hai, andaze se nahi. Apni kundli banayein aur samjhein aapke grah kya keh rahe hain.",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqs: [
        {
          q: "Kundli banane ke liye kya chahiye?",
          a: "Sirf teen cheezein — janm tithi, janm samay aur janm sthan. Janm samay sahi ho to Lagna aur Dasha accurate bante hain; agar samay pata nahi hai, to 12:00 PM maan liya jata hai aur kundli par saaf likha jata hai.",
        },
        {
          q: "Kya kundli me batayi gayi baatein pakki hoti hain?",
          a: "Jyotish ke hisab se haan — kundli me jo yog banta hai, uske hisab se aisa hi hota hai. Grahon ki sthiti se samay aur disha saaf dikhti hai, aur dasha batati hai ki woh samay kab aayega.",
        },
        {
          q: "Pehli kundli free hai?",
          a: "Haan — login ke baad har tool ki tarah kundli ki bhi pehli 2 generation free hain, teesri baar se sirf ₹2.",
        },
      ],
      copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
      disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    };
  }
  return {
    introTitle: "Free Online Kundli — Generate Your Birth Chart",
    introBody:
      "A birth chart is a map of the planets at the moment of your birth — Lagna, Moon Sign, Nakshatra and Dasha. GitaTalk's Kundli is made from calculation, not from guessing. Generate your Kundli and understand what your planets are saying.",
    faqTitle: "Frequently Asked Questions (FAQs)",
    faqs: [
      {
        q: "What do I need to generate a Kundli?",
        a: "Only three things — birth date, birth time and birth place. With the correct birth time, the Lagna and Dasha are accurate; if the time is unknown, 12:00 PM is assumed and written clearly on the Kundli.",
      },
      {
        q: "How reliable are the things in a Kundli?",
        a: "As per astrology, yes — what the yog in your Kundli says is what happens. The planets show the timing and direction clearly, and the dasha shows when that time comes.",
      },
      {
        q: "Is the first Kundli free?",
        a: "Yes — after login, like every tool, the first 2 Kundli generations are free, and only ₹2 from the 3rd one.",
      },
    ],
    copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
    disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
  };
}
