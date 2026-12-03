/**
 * Matching page copy — worry first, then score.
 *
 * WHY THIS FILE EXISTS (overnight Matching setup, 2026-12-02):
 * - SANNI's rule: on the Matching page the user's worry comes FIRST,
 *   the 36-gun score only after it. A score without the worry feels
 *   like a verdict; a worry named back feels like being heard.
 * - The FAQ + footer that SANNI pasted ("Free Kundli Matching for
 *   Marriage", 18+ guns good, Manglik cancellation) live in the PAGE
 *   component (app/[lang]/matching/MatchingClient.tsx), never in the
 *   API route (app/api/matching/route.ts). The API route only
 *   calculates; it must never render UI copy.
 * - Language: hi / hinglish / en have full copy here. The other 7
 *   supported languages fall back to en — the same fallback the
 *   MatchingClient already uses for its UI table. No invented data:
 *   every line below is static copy, never a computed prediction.
 * - Tone (SANNI + Gita AI rule): warm, listen first, no fear, no
 *   pressure to buy, no FAIL / REJECT, no "100% guarantee", no
 *   expensive puja as the only remedy.
 */

export type MatchingWorryId =
  | "delay"
  | "family"
  | "love-arranged"
  | "manglik";

export const WORRY_IDS: MatchingWorryId[] = [
  "delay",
  "family",
  "love-arranged",
  "manglik",
];

export type MatchingCopyLang = "hi" | "hinglish" | "en";

/** The 3 languages with full copy; every other supported language falls back to "en". */
export function resolveMatchingLang(lang: string | null | undefined): MatchingCopyLang {
  if (lang === "hi" || lang === "hinglish" || lang === "en") return lang;
  return "en";
}

const WORRY_LABELS: Record<MatchingCopyLang, Record<MatchingWorryId, string>> = {
  hi: {
    delay: "शादी में देरी",
    family: "Family मानेगी या नहीं?",
    "love-arranged": "Love या Arranged?",
    manglik: "Manglik दोष?",
  },
  hinglish: {
    delay: "Shaadi me deri",
    family: "Family manegi ya nahi?",
    "love-arranged": "Love ya Arranged?",
    manglik: "Manglik dosh?",
  },
  en: {
    delay: "Delay in marriage",
    family: "Will the family agree?",
    "love-arranged": "Love or arranged?",
    manglik: "Manglik dosha?",
  },
};

export function worryLabel(id: MatchingWorryId, lang: string | null | undefined): string {
  return WORRY_LABELS[resolveMatchingLang(lang)][id];
}

export function isMatchingWorryId(value: unknown): value is MatchingWorryId {
  return (
    typeof value === "string" &&
    (WORRY_IDS as string[]).includes(value)
  );
}

const HOOK: Record<MatchingCopyLang, { title: string; sub: string; trust: string }> = {
  hi: {
    title: "शादी का फैसला लेने से पहले, एक बार दिल से जान लो — आप दोनों कितने compatible हो।",
    sub: "36 गुण मिलान + Manglik check, simple words में। कोई डर नहीं, सिर्फ साफ़ जवाब।",
    trust: "Score एक guide है, फैसला नहीं। पूरी report में क्या अच्छा है, क्या ध्यान चाहिए, और आगे क्या करना है — सब simple में मिलेगा।",
  },
  hinglish: {
    title: "Shaadi ka faisla lene se pehle, ek baar dil se jaan lo — aap dono kitne compatible ho.",
    sub: "36 gun Milan + Manglik check, simple words me. Koi darr nahi, sirf saaf jawab.",
    trust: "Score ek guide hai, faisla nahi. Poori report me kya achha hai, kya dhyaan chahiye, aur aage kya karna hai — sab simple me milega.",
  },
  en: {
    title: "Before you decide on marriage, know from the heart — how compatible are you two?",
    sub: "36-gun Milan + Manglik check, in simple words. No fear, just a clear answer.",
    trust: "The score is a guide, not a verdict. The full report shows what is good, what needs care, and what to do next — all in simple words.",
  },
};

export function matchingHook(lang: string | null | undefined): {
  title: string;
  sub: string;
  trust: string;
} {
  return HOOK[resolveMatchingLang(lang)];
}

export function worryQuestion(lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (l === "hi") return "आपको सबसे ज़्यादा किस बात की चिंता है?";
  if (l === "hinglish") return "Aapko sabse zyada kis baat ki chinta hai?";
  return "What worries you the most?";
}

/** One-line reassurance by score band — never a verdict, never fear. */
export function reassuranceForScore(score: number, lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (score >= 32) {
    if (l === "hi") return "उत्तम मिलान है — दोनों की सोच और nature में बहुत अच्छी समझ दिख रही है।";
    if (l === "hinglish") return "Uttam milan hai — dono ki soch aur nature me bahut achhi samajh dikh rahi hai.";
    return "An excellent match — your thinking and nature show a very good understanding of each other.";
  }
  if (score >= 25) {
    if (l === "hi") return "बहुत अच्छा मिलान है — दोनों की सोच और nature में अच्छी understanding दिख रही है।";
    if (l === "hinglish") return "Bahut achha milan hai — dono ki soch aur nature me achhi understanding dikh rahi hai.";
    return "A very good match — your thinking and nature show a good understanding of each other.";
  }
  if (score >= 18) {
    if (l === "hi") return "अच्छा, workable मिलान है — इसी range में ज़्यादातर शादियाँ होती हैं। कुछ चीज़ें ध्यान से समझनी होंगी।";
    if (l === "hinglish") return "Achha, workable milan hai — isi range me zyadatar shaadiyaan hoti hain. Kuch cheezein dhyaan se samajhni hongi.";
    return "A good, workable match — most marriages happen in this range. A few things are worth understanding with care.";
  }
  if (l === "hi") return "Score कम है, इसका मतलब ये नहीं कि शादी नहीं हो सकती। पहले पूरा pattern और dosh cancellation देखो, फिर decide करो।";
  if (l === "hinglish") return "Score kam hai, iska matlab ye nahi ki shaadi nahi ho sakti. Pehle poora pattern aur dosh cancellation dekho, phir decide karo.";
  return "The score is low, but that does not mean marriage cannot happen. Look at the full pattern and the dosha cancellations first, then decide.";
}

/** Score band words, e.g. 27/36 → "Very Good". */
export function scoreBand(score: number, lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (score >= 32) return l === "hi" ? "उत्तम" : l === "hinglish" ? "Uttam" : "Excellent";
  if (score >= 25) return l === "hi" ? "बहुत अच्छा" : l === "hinglish" ? "Bahut Achha" : "Very Good";
  if (score >= 18) return l === "hi" ? "अच्छा" : l === "hinglish" ? "Achha" : "Good";
  if (score >= 12) return l === "hi" ? "औसत" : l === "hinglish" ? "Average" : "Average";
  return l === "hi" ? "सुधार की ज़रूरत" : l === "hinglish" ? "Sudhar ki zaroorat" : "Needs Improvement";
}

export function scoreNote(lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (l === "hi") return "18 से ऊपर acceptable माना जाता है। 36 चाहिए ही नहीं।";
  if (l === "hinglish") return "18 se upar acceptable mana jata hai. 36 chahiye hi nahi.";
  return "18 and above is considered acceptable. You do not need 36.";
}

/**
 * Each koota in one real-life line — never a bare "Bhakoot 0/7" with no
 * meaning. Planet words stay as easy English where Hindi is hard
 * (Jupiter, Mars, Venus) — the chat explains them simply.
 */
const KOOTA_PLAIN: Record<MatchingCopyLang, Record<string, string>> = {
  hi: {
    Varna: "Varna — ego और life approach का तालमेल",
    Vashya: "Vashya — एक-दूसरे को समझना और give-and-take",
    Tara: "Tara — health और fortune का तालमेल",
    Yoni: "Yoni — physical comfort और closeness",
    "Graha Maitri": "Graha Maitri — दिमाग़ की दोस्ती, बात-चीत से रिश्ता गहरा होगा",
    Gana: "Gana — stress में temperament, गुस्से में reaction",
    Bhakoot: "Bhakoot — पैसा, family और emotional stability",
    Nadi: "Nadi — health से जुड़ा तालमेल",
  },
  hinglish: {
    Varna: "Varna — ego aur life approach ka talmel",
    Vashya: "Vashya — ek dusre ko samajhna aur give-and-take",
    Tara: "Tara — health aur fortune ka talmel",
    Yoni: "Yoni — physical comfort aur closeness",
    "Graha Maitri": "Graha Maitri — dimaag ki dosti, baat-cheet se rishta gehra hoga",
    Gana: "Gana — stress me temperament, gusse me reaction",
    Bhakoot: "Bhakoot — paisa, family aur emotional stability",
    Nadi: "Nadi — health se juda talmel",
  },
  en: {
    Varna: "Varna — how your egos and approach to life match",
    Vashya: "Vashya — understanding each other, and give-and-take",
    Tara: "Tara — how health and fortune line up",
    Yoni: "Yoni — physical comfort and closeness",
    "Graha Maitri": "Graha Maitri — friendship of minds; talking things through deepens the bond",
    Gana: "Gana — temperament under stress, how you react when angry",
    Bhakoot: "Bhakoot — money, family and emotional stability",
    Nadi: "Nadi — health-related compatibility",
  },
};

export function kootaPlain(name: string, lang: string | null | undefined): string {
  return KOOTA_PLAIN[resolveMatchingLang(lang)][name] ?? name;
}

/** Exactly ONE next step — from the worry first, then the weakest koota. */
export function nextStepFor(
  worry: MatchingWorryId | null | undefined,
  weakestKoota: string | null | undefined,
  lang: string | null | undefined,
): string {
  const l = resolveMatchingLang(lang);
  if (worry === "manglik") {
    if (l === "hi") return "आज का एक step: पहले Manglik cancellation check करो — बिना cancellation देखे कोई फैसला मत लो।";
    if (l === "hinglish") return "Aaj ka ek step: pehle Manglik cancellation check karo — bina cancellation dekhe koi faisla mat lo.";
    return "One step for today: check the Manglik cancellation first — do not decide before seeing it.";
  }
  if (worry === "family") {
    if (l === "hi") return "आज का एक step: दोनों families के साथ पैसा और रहने को लेकर एक साफ़ बात-चीत करो।";
    if (l === "hinglish") return "Aaj ka ek step: dono families ke saath paisa aur rehne ko lekar ek saaf baat-cheet karo.";
    return "One step for today: have one clear conversation with both families about money and living arrangements.";
  }
  if (worry === "delay") {
    if (l === "hi") return "आज का एक step: शादी के लिए एक साफ़ timeline पर दोनों families से बात करो — देरी का कारण समझना ही पहला step है।";
    if (l === "hinglish") return "Aaj ka ek step: shaadi ke liye ek saaf timeline par dono families se baat karo — deri ka kaaran samajhna hi pehla step hai.";
    return "One step for today: talk with both families about a clear timeline for the marriage — understanding the reason for the delay is the first step.";
  }
  if (worry === "love-arranged") {
    if (l === "hi") return "आज का एक step: एक-दूसरे की expectations — शादी के बाद रहना, काम और family — पर खुलकर बात करो।";
    if (l === "hinglish") return "Aaj ka ek step: ek dusre ki expectations — shaadi ke baad rehna, kaam aur family — par khulkar baat karo.";
    return "One step for today: talk openly about each other's expectations — living arrangements, work and family after marriage.";
  }
  if (weakestKoota) {
    const plain = kootaPlain(weakestKoota, lang);
    if (l === "hi") return `आज का एक step: सबसे कमज़ोर गुण (${plain}) पर बात-चीत से काम करो — समझ ही सबसे बड़ा उपाय है।`;
    if (l === "hinglish") return `Aaj ka ek step: sabse kamzor guna (${plain}) par baat-cheet se kaam karo — samajh hi sabse bada upay hai.`;
    return `One step for today: work on the weakest guna together by talking it through (${plain}) — understanding is the biggest remedy.`;
  }
  if (l === "hi") return "आज का एक step: Gita ji से बात करके अपना सवाल साफ़ शब्दों में पूछो — पहली chat FREE है।";
  if (l === "hinglish") return "Aaj ka ek step: Gita ji se baat karke apna sawaal saaf shabdon me poochho — pehli chat FREE hai.";
  return "One step for today: ask Gita ji your question in plain words — the first chat is FREE.";
}

/** Warm advance warning — shown BEFORE the guest fills the form. Login rule unchanged. */
export function loginWarning(lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (l === "hi") return "Result save करने और astrologer से बात करने के लिए login चाहिए। Google से 1 click में हो जाएगा। Matching में आपको 2 free generation मिलेंगे, तीसरी बार से सिर्फ ₹2।";
  if (l === "hinglish") return "Result save karne aur astrologer se baat karne ke liye login chahiye. Google se 1 click me ho jayega. Matching me aapko 2 free generation milenge, teesri baar se sirf ₹2.";
  return "Login is needed to save your result and talk to an astrologer. Google sign-in takes 1 click. You get 2 free generations for Matching, and only ₹2 from the 3rd one.";
}

export function emptyFormError(lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (l === "hi") return "कृपया दोनों का नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें — फिर मिलान करें।";
  if (l === "hinglish") return "Kripya dono ka naam, janm tithi, janm samay aur janm sthan sahi bharein — phir milan karein.";
  return "Please fill in both names, birth dates, birth times and birth places correctly — then match.";
}

/** Place lookup failed (not an empty form): the city name itself could not be found. */
export function placeNotFoundError(lang: string | null | undefined): string {
  const l = resolveMatchingLang(lang);
  if (l === "hi") return "जन्म स्थान नहीं मिला — कृपया शहर का नाम सही लिखें या सुझावों में से चुनें, फिर मिलान करें।";
  if (l === "hinglish") return "Janm sthan nahi mila — kripya sheher ka naam sahi likhein ya suggestions me se chunein, phir milan karein.";
  return "We could not find that birth place — please check the city spelling or pick it from the suggestions, then match.";
}

/** FAQ + footer — SANNI's exact content, in the Page, never in the API route. */
export function matchingFaq(lang: string | null | undefined): {
  introTitle: string;
  introBody: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerNote: string;
  copyright: string;
  disclaimer: string;
} {
  const l = resolveMatchingLang(lang);
  if (l === "hi") {
    return {
      introTitle: "Free Kundli Matching for Marriage",
      introBody:
        "विवाह जीवन का सबसे महत्वपूर्ण निर्णय है। कुंडली मिलान (Gun Milan) में 36 गुणों का मिलान किया जाता है जिसमें वर्ण, वश्य, तारा, योनि, ग्रह मैत्री, गण, भकूट और नाड़ी शामिल हैं। GitaTalk के AI ज्योतिषी से मुफ्त कुंडली मिलान करें और जानें कि आपका और आपके पार्टनर का मिलान कैसा है।",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqs: [
        {
          q: "कितने गुणों का मिलान शादी के लिए अच्छा माना जाता है?",
          a: "36 में से 18 या उससे अधिक गुणों का मिलान शादी के लिए अच्छा माना जाता है। लेकिन कम गुण होने पर भी कुंडली में दोष कटने (Cancellation) से रिश्ता मजबूत हो सकता है।",
        },
        {
          q: "क्या मांगलिक दोष कट सकता है?",
          a: "हाँ, अगर दोनों पार्टनर मांगलिक हैं या कुंडली में गुरु/शनि की दृष्टि है, तो मांगलिक दोष का प्रभाव कट जाता है।",
        },
      ],
      footerNote: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
      copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
      disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    };
  }
  if (l === "hinglish") {
    return {
      introTitle: "Free Kundli Matching for Marriage",
      introBody:
        "Vivah jeevan ka sabse mahatvapurna nirnay hai. Kundli Milan (Gun Milan) me 36 gunon ka milan kiya jata hai — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot aur Nadi. GitaTalk ke AI Jyotishi se muft Kundli Milan karein aur jaanein aapka aur aapke partner ka milan kaisa hai.",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqs: [
        {
          q: "Kitne gunon ka milan shaadi ke liye achha mana jata hai?",
          a: "36 me se 18 ya usse adhik gunon ka milan shaadi ke liye achha mana jata hai. Lekin kam gun hone par bhi kundli me dosh katne (Cancellation) se rishta mazboot ho sakta hai.",
        },
        {
          q: "Kya Manglik dosh kat sakta hai?",
          a: "Haan, agar dono partner Manglik hain ya kundli me Guru/Shani ki drishti hai, to Manglik dosh ka prabhav kat jata hai.",
        },
      ],
      footerNote: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
      copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
      disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    };
  }
  return {
    introTitle: "Free Kundli Matching for Marriage",
    introBody:
      "Marriage is the most important decision of life. In Kundli Milan (Gun Milan), 36 gunas are matched — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot and Nadi. Do a free Kundli Milan with GitaTalk's AI astrologer and know how you and your partner match.",
    faqTitle: "Frequently Asked Questions (FAQs)",
    faqs: [
      {
        q: "How many gunas matching is considered good for marriage?",
        a: "A match of 18 or more out of 36 gunas is considered good for marriage. Even with fewer gunas, the relationship can become strong if a dosha is cancelled (Cancellation) in the Kundli.",
      },
      {
        q: "Can Manglik Dosha be cancelled?",
        a: "Yes — if both partners are Manglik, or if Guru/Shani aspects are present in the Kundli, the effect of Manglik Dosha is cancelled.",
      },
    ],
    footerNote: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
    disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
  };
}
