// lib/matching-pairs.ts — Kundli Matching sign-pair pages (sitemap 992 → ~1500,
// phir 15,000 target ke hisse ke roop me 10 locales tak expand).
// 12x12 = 144 ordered pairs: pehli rashi var (ladka), dusri kanya (ladki)
// — Guna Milan me kram ka matlab hota hai, isliye Mesh-Kanya aur
// Kanya-Mesh alag page hain. Asli vishesh content 78 unordered jodiyon ka
// hai (en + hi); ulta kram wahi content disha wale section ke saath dikhata
// hai (lib/matching-pair-sections.ts, sab 10 bhasha).
// naam + facts usi bhasha me aur guidance English fallback (daily /
// rashifal-periods wala pattern). Tone: calm/hopeful — koi darr, dosh panic,
// guarantee, exact-date promise ya fixed price nahi. Ek hi clean FREE line.
// Disclaimer: ye sun-sign based general compatibility hai; asli Guna Milan
// ke liye dono ki poori kundli (janm tithi, samay, sthan) chahiye.
//
// Score element-compat se derive hota hai:
//   same element = 5 (same-sign thoda neeche, 4–5, kyunki do ek jaise
//     swabhaav bhi takra sakte hain); Fire–Air aur Earth–Water = 4–5;
//   Fire–Earth aur Air–Water = 2–3; Fire–Water aur Earth–Air = 2–3.
//   Shared ruler (jaise dono Mars ya dono Venus) score ko ek upar le jaata hai.

import { matchingPairMeta } from "./pair-title-meta";
// Har pair ka strengths / watchOut / guidance genuinely distinct hai —
// sirf naam badal kar copy-paste nahi kiya gaya.
// Ye file self-contained hai (@/ alias import nahi) taaki standalone
// tsc test compile (node:test) bina Next ke chale — rashifal-periods.ts
// wala pattern.

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
export type PairSign = { slug: string; hindiName: string };

export type PairContent = {
  /** 1–5 — element-compat se derive (upar matrix dekho). */
  score: number;
  /** 2 vakya — is jodi ki khaas taakat, dono signs ke traits se. */
  strengths: string;
  /** 1–2 vakya — kis baat par dhyaan dena hai, darr ke bina. */
  watchOut: string;
  /** 2 vakya — shaant, hopeful margdarshan. */
  guidance: string;
};

type PairContentLang = { en: PairContent; hi: PairContent };

/** ZODIAC_SIGNS (lib/seo-index-data.ts) ka order — pair slug isi order me banta hai. */
export const PAIR_SIGN_ORDER = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
] as const;

/** 144 pair slugs: ordered pairs 12x12 (var rashi pehle, kanya rashi baad me). */
function buildPairSlugs(): string[] {
  const out: string[] = [];
  for (let i = 0; i < PAIR_SIGN_ORDER.length; i++) {
    for (let j = 0; j < PAIR_SIGN_ORDER.length; j++) {
      out.push(`${PAIR_SIGN_ORDER[i]}-${PAIR_SIGN_ORDER[j]}`);
    }
  }
  return out;
}

export const PAIR_SLUGS: string[] = buildPairSlugs();

/** Pair slug ko uske do sign slugs me tode — galat slug ho to undefined. Ulta kram valid hai (144). */
export function pairSignSlugs(slug: string): [string, string] | undefined {
  const parts = slug.split("-");
  if (parts.length !== 2) return undefined;
  const [a, b] = parts;
  const ia = PAIR_SIGN_ORDER.indexOf(a as (typeof PAIR_SIGN_ORDER)[number]);
  const ib = PAIR_SIGN_ORDER.indexOf(b as (typeof PAIR_SIGN_ORDER)[number]);
  if (ia === -1 || ib === -1) return undefined;
  if (slug !== `${a}-${b}`) return undefined;
  return [a, b];
}

/** Index page ki ek clean FREE line — en + hi. */
export const PAIR_FREE_LINE: { en: string; hi: string } = {
  en: "Checking sun-sign compatibility is completely FREE — pick any two signs and read their match.",
  hi: "सूर्य-राशि मिलान देखना बिल्कुल FREE है — कोई भी दो राशियाँ चुनें और उनका मिलान पढ़ें।",
};

/** Har pair page par dikhne wala disclaimer — en + hi. */
export const PAIR_DISCLAIMER: { en: string; hi: string } = {
  en: "This is general sun-sign compatibility, not a prediction about your relationship. For real Guna Milan, your full kundli — birth date, time and place of both people — matters far more than sun signs alone.",
  hi: "यह सूर्य-राशि पर आधारित सामान्य मिलान है, आपके रिश्ते की भविष्यवाणी नहीं। असली गुण मिलान के लिए दोनों की पूरी कुंडली — जन्म तिथि, समय और स्थान — सिर्फ सूर्य राशि से कहीं ज़्यादा मायने रखती है।",
};

/** Index page (/matching-pairs) ka meta — en + hi (baaki locale me English). */
export const MATCHING_PAIRS_INDEX_META: Record<"en" | "hi", { title: string; description: string }> = {
  en: {
    title: "Kundli Matching by Sign | Free Sun-Sign Compatibility – GitaTalk",
    description:
      "Free sun-sign compatibility for all 144 sign pairs (12 x 12) — strengths, watch-outs and calm guidance. General guidance; for real Guna Milan, your full kundli matters.",
  },
  hi: {
    title: "राशि से कुंडली मिलान | फ्री सूर्य-राशि मिलान – GitaTalk",
    description:
      "सभी 78 राशि-जोड़ियों का मुफ्त सूर्य-राशि मिलान — खूबियाँ, ध्यान देने वाली बातें और शांत मार्गदर्शन। सामान्य मार्गदर्शन; असली गुण मिलान के लिए पूरी कुंडली ज़रूरी है।",
  },
};

export const PAIR_CONTENT: Record<string, PairContentLang> = {
  "aries-taurus": {
    en: {
      score: 3,
      strengths:
        "Aries brings energy and a clear first step; Taurus brings patience and steady follow-through. Together you can start boldly and finish properly — Aries opens the door, Taurus builds the home behind it.",
      watchOut:
        "Aries wants speed and Taurus wants time, so the same decision can feel rushed to one and slow to the other. Aries' blunt words can also land harder than intended on Taurus, who remembers tone for a long time.",
      guidance:
        "Agree on the pace before you agree on the plan — one quick decision a week, the rest at Taurus' steady speed. When you disagree, let Taurus name the worry and Aries name the next step; that pair of answers usually solves it.",
    },
    hi: {
      score: 3,
      strengths:
        "मेष ऊर्जा और साफ पहला कदम लाता है; वृषभ धैर्य और स्थिर निभाव लाता है। साथ में आप साहस से शुरू करके ठीक से पूरा कर सकते हैं — मेष दरवाज़ा खोलता है, वृषभ उसके पीछे घर बनाता है।",
      watchOut:
        "मेष को गति चाहिए और वृषभ को समय, इसलिए एक ही फैसला एक को जल्दबाज़ी और दूसरे को धीमा लग सकता है। मेष के सीधे शब्द भी वृषभ को ज़्यादा चुभ सकते हैं, क्योंकि वृषभ लहज़ा लंबे समय तक याद रखता है।",
      guidance:
        "योजना से पहले गति पर सहमत हों — हफ्ते में एक तेज़ फैसला, बाकी वृषभ की स्थिर गति से। जब असहमति हो, तो वृषभ चिंता बताए और मेष अगला कदम; इन दो जवाबों से आमतौर पर हल निकल आता है।",
    },
  },
  "aries-gemini": {
    en: {
      score: 4,
      strengths:
        "Two quick minds that love a new idea — Aries gives Gemini's curiosity a direction, and Gemini gives Aries' energy fresh words and plans. Conversation never runs dry, and boredom rarely gets a chance.",
      watchOut:
        "Both of you move fast, so promises can be made before either of you has thought them through. Aries can grow impatient when Gemini keeps changing the plan, and Gemini can feel crowded when Aries wants an answer now.",
      guidance:
        "Keep one shared plan written down, and change it only together. Give every big idea one quiet day before you act on it — the idea that still excites you tomorrow is the one worth chasing.",
    },
    hi: {
      score: 4,
      strengths:
        "दो तेज़ दिमाग जिन्हें नया विचार पसंद है — मेष मिथुन की जिज्ञासा को दिशा देता है, और मिथुन मेष की ऊर्जा को नए शब्द और योजनाएँ देता है। बातचीत कभी खत्म नहीं होती, और ऊब को मौका ही नहीं मिलता।",
      watchOut:
        "आप दोनों तेज़ चलते हैं, इसलिए वादे सोचने से पहले हो सकते हैं। मेष अधीर हो सकता है जब मिथुन योजना बदलता रहे, और मिथुन को घुटन लग सकती है जब मेष तुरंत जवाब चाहे।",
      guidance:
        "एक साझा योजना लिखकर रखें, और उसे सिर्फ साथ में बदलें। हर बड़े विचार को करने से पहले एक शांत दिन दें — जो विचार कल भी उत्साहित करे, वही पीछा करने लायक है।",
    },
  },
  "aries-cancer": {
    en: {
      score: 2,
      strengths:
        "Aries brings courage that helps Cancer act on feelings, and Cancer brings warmth that softens Aries' edges. When Aries protects and Cancer nurtures, the home feels both brave and safe.",
      watchOut:
        "Aries speaks straight and fast, while Cancer feels deeply and remembers words; a rushed sentence can hurt more than Aries meant. Cancer may also withdraw just when Aries wants a clear answer, and both can feel unheard.",
      guidance:
        "Slow the hard conversations down — say the honest thing once, calmly, and give Cancer time to answer. Aries can show care by doing one small protective thing a day, and Cancer can show trust by saying the worry out loud.",
    },
    hi: {
      score: 2,
      strengths:
        "मेष साहस लाता है जो कर्क को भावनाओं पर काम करने में मदद करता है, और कर्क गर्मजोशी लाता है जो मेष के किनारों को नरम करती है। जब मेष रक्षा करे और कर्क देखभाल, तो घर बहादुर भी लगता है और सुरक्षित भी।",
      watchOut:
        "मेष सीधा और तेज़ बोलता है, जबकि कर्क गहराई से महसूस करता है और शब्द याद रखता है; जल्दबाज़ी में कहा गया वाक्य मेष के इरादे से ज़्यादा चोट पहुँचा सकता है। कर्क पीछे हट सकता है ठीक तब जब मेष को साफ जवाब चाहिए, और दोनों को अनसुना लग सकता है।",
      guidance:
        "मुश्किल बातचीत धीरे करें — ईमानदार बात एक बार, शांति से कहें, और कर्क को जवाब देने का समय दें। मेष रोज़ एक छोटा सुरक्षात्मक काम करके देखभाल दिखा सकता है, और कर्क चिंता ज़ोर से कहकर भरोसा दिखा सकता है।",
    },
  },
  "aries-leo": {
    en: {
      score: 5,
      strengths:
        "Two fire signs who genuinely enjoy each other's light — Aries admires Leo's warmth and generosity, Leo admires Aries' courage and honesty. You cheer each other on, celebrate loudly, and rarely compete over small things.",
      watchOut:
        "Both of you like to lead, so the same room can hold two captains. Aries' bluntness can bruise Leo's pride, and Leo's need for appreciation can feel like pressure to Aries.",
      guidance:
        "Take turns leading — one of you decides the plan, the other decides the celebration. Praise each other in plain words every day; with two fire signs, a little appreciation goes a very long way.",
    },
    hi: {
      score: 5,
      strengths:
        "दो अग्नि राशियाँ जो एक-दूसरे की रोशनी का सच में आनंद लेती हैं — मेष सिंह की गर्मजोशी और उदारता की कद्र करता है, सिंह मेष के साहस और ईमानदारी की। आप एक-दूसरे को प्रोत्साहित करते हैं, ज़ोर से जश्न मनाते हैं, और छोटी बातों पर शायद ही होड़ करते हैं।",
      watchOut:
        "आप दोनों नेतृत्व करना पसंद करते हैं, इसलिए एक ही कमरे में दो कप्तान हो सकते हैं। मेष की स्पष्टता सिंह के गर्व को चोट पहुँचा सकती है, और सिंह की सराहना की चाह मेष को दबाव लग सकती है।",
      guidance:
        "बारी-बारी से नेतृत्व करें — एक योजना तय करे, दूसरा जश्न। हर दिन एक-दूसरे की सादे शब्दों में तारीफ़ करें; दो अग्नि राशियों के साथ थोड़ी सराहना बहुत दूर तक जाती है।",
    },
  },
  "aries-virgo": {
    en: {
      score: 3,
      strengths:
        "Aries brings the bold first step and Virgo brings the careful plan that makes it work. Aries keeps Virgo from overthinking, and Virgo keeps Aries from rushing past the details that matter.",
      watchOut:
        "Virgo's corrections can feel like criticism to Aries, who wants to move, not revise. And Aries' speed can feel careless to Virgo, who sees every flaw in a half-finished job.",
      guidance:
        "Divide the work by strength — Aries starts, Virgo refines, and neither redoes the other's part. When Virgo points out a flaw, hear it as care for the result, not as doubt about you.",
    },
    hi: {
      score: 3,
      strengths:
        "मेष साहसी पहला कदम लाता है और कन्या सावधानी भरी योजना लाती है जो उसे कामयाब बनाती है। मेष कन्या को ज़्यादा सोचने से रोकता है, और कन्या मेष को उन बारीकियों से आगे बढ़ने से रोकती है जो मायने रखती हैं।",
      watchOut:
        "कन्या की सुधार वाली बातें मेष को आलोचना लग सकती हैं, जिसे चलना है, दोहराना नहीं। और मेष की गति कन्या को लापरवाह लग सकती है, जो आधे-अधूरे काम की हर खामी देखती है।",
      guidance:
        "काम ताकत के हिसाब से बाँटें — मेष शुरू करे, कन्या निखारे, और कोई दूसरे का हिस्सा दोबारा न करे। जब कन्या खामी बताए, तो उसे नतीजे की परवाह समझें, अपने पर शक नहीं।",
    },
  },
  "aries-libra": {
    en: {
      score: 4,
      strengths:
        "Aries brings direction and Libra brings fairness — one decides, the other makes sure both sides feel heard. Aries loves Libra's charm and calm, and Libra loves Aries' honesty and courage.",
      watchOut:
        "Aries decides fast and Libra decides slowly, so Aries can feel held back while Libra feels pushed. Libra's wish to keep the peace can also look like avoidance to Aries, who would rather have the honest argument.",
      guidance:
        "Give decisions a clear deadline that suits you both — Libra gets time to weigh, Aries gets an answer on time. When you disagree, say the kind version of the honest thing; Libra hears tone first, Aries hears truth first.",
    },
    hi: {
      score: 4,
      strengths:
        "मेष दिशा लाता है और तुला निष्पक्षता लाती है — एक फैसला करता है, दूसरा ध्यान रखता है कि दोनों पक्षों को सुना हुआ लगे। मेष को तुला का आकर्षण और शांति पसंद है, और तुला को मेष की ईमानदारी और साहस।",
      watchOut:
        "मेष तेज़ फैसला करता है और तुला धीरे, इसलिए मेष को रुकावट और तुला को दबाव लग सकता है। तुला की शांति बनाए रखने की चाह मेष को टालमटोल लग सकती है, जो ईमानदार बहस पसंद करता है।",
      guidance:
        "फैसलों को साफ समय-सीमा दें जो दोनों को सूट करे — तुला को सोचने का समय मिले, मेष को समय पर जवाब। जब असहमति हो, तो ईमानदार बात का दयालु संस्करण कहें; तुला पहले लहज़ा सुनता है, मेष पहले सच।",
    },
  },
  "aries-scorpio": {
    en: {
      score: 3,
      strengths:
        "Both ruled by Mars, you share a rare intensity — neither of you does things halfway. Aries brings open courage and Scorpio brings deep focus, so together you can face hard things without flinching.",
      watchOut:
        "Two strong wills can turn a small disagreement into a contest. Aries says everything at once, while Scorpio holds feelings back until they run deep — and silence from Scorpio can feel like distance to Aries.",
      guidance:
        "Keep competition outside the relationship — compete with the problem, never with each other. When Scorpio goes quiet, give space first and ask once, gently; Scorpio's trust grows when patience is shown, not demanded.",
    },
    hi: {
      score: 3,
      strengths:
        "दोनों मंगल के अधीन, आपमें दुर्लभ तीव्रता साझा है — आपमें से कोई भी काम आधा नहीं करता। मेष खुला साहस लाता है और वृश्चिक गहरी एकाग्रता, इसलिए साथ में आप मुश्किल चीज़ों का बिना झिझक सामना कर सकते हैं।",
      watchOut:
        "दो मज़बूत इच्छाएँ छोटी असहमति को भी मुकाबला बना सकती हैं। मेष सब कुछ एक साथ कह देता है, जबकि वृश्चिक भावनाएँ तब तक रोके रखता है जब तक वे गहरी न हो जाएँ — और वृश्चिक की खामोशी मेष को दूरी लग सकती है।",
      guidance:
        "मुकाबला रिश्ते के बाहर रखें — समस्या से मुकाबला करें, एक-दूसरे से कभी नहीं। जब वृश्चिक शांत हो जाए, तो पहले जगह दें और एक बार धीरे से पूछें; वृश्चिक का भरोसा तब बढ़ता है जब धैर्य दिखाया जाए, माँगा नहीं।",
    },
  },
  "aries-sagittarius": {
    en: {
      score: 5,
      strengths:
        "Two fire signs with the same love of freedom and honest talk — Aries brings the first step, Sagittarius brings the big horizon. You laugh easily, forgive quickly, and keep each other's spirits high.",
      watchOut:
        "Both of you promise fast and think later, so big plans can outrun the budget or the calendar. Aries wants action now, Sagittarius wants to explore first, and neither loves finishing the small details.",
      guidance:
        "Pick one adventure at a time and finish it before starting the next. Write down the practical half of every plan — who pays, when, how — and the fun half will take care of itself.",
    },
    hi: {
      score: 5,
      strengths:
        "दो अग्नि राशियाँ जिनमें आज़ादी और ईमानदार बातचीत का एक जैसा प्रेम है — मेष पहला कदम लाता है, धनु बड़ा क्षितिज। आप आसानी से हँसते हैं, जल्दी माफ करते हैं, और एक-दूसरे का हौसला ऊँचा रखते हैं।",
      watchOut:
        "आप दोनों तेज़ वादा करते हैं और बाद में सोचते हैं, इसलिए बड़ी योजनाएँ बजट या कैलेंडर से आगे निकल सकती हैं। मेष को अभी काम चाहिए, धनु को पहले घूमना है, और किसी को भी छोटी बारीकियाँ पूरी करना पसंद नहीं।",
      guidance:
        "एक बार में एक ही रोमांच चुनें और अगला शुरू करने से पहले उसे पूरा करें। हर योजना का व्यावहारिक आधा हिस्सा लिख लें — कौन भुगतान करेगा, कब, कैसे — और मज़ेदार आधा खुद सँभल जाएगा।",
    },
  },
  "aries-capricorn": {
    en: {
      score: 3,
      strengths:
        "Aries brings the spark and Capricorn brings the structure — an idea from Aries becomes a real plan in Capricorn's hands. Aries admires Capricorn's patience, and Capricorn admires Aries' courage to begin.",
      watchOut:
        "Aries wants movement today and Capricorn wants a plan that lasts for years, so each can feel the other is missing the point. Capricorn's caution can feel like doubt to Aries, and Aries' speed can feel reckless to Capricorn.",
      guidance:
        "Agree on one short goal and one long goal, and let each of you own one. Celebrate the small win now, and trust Capricorn's slow building for the bigger one later.",
    },
    hi: {
      score: 3,
      strengths:
        "मेष चिंगारी लाता है और मकर संरचना — मेष का विचार मकर के हाथों में असली योजना बन जाता है। मेष मकर के धैर्य की कद्र करता है, और मकर मेष के शुरू करने के साहस की।",
      watchOut:
        "मेष को आज हलचल चाहिए और मकर को सालों तक चलने वाली योजना, इसलिए हर एक को लग सकता है कि दूसरा मुद्दा ही नहीं समझ रहा। मकर की सावधानी मेष को शक लग सकती है, और मेष की गति मकर को लापरवाही।",
      guidance:
        "एक छोटा लक्ष्य और एक लंबा लक्ष्य तय करें, और हर एक एक का मालिक बने। छोटी जीत का अभी जश्न मनाएँ, और बड़ी जीत के लिए मकर के धीरे बनने पर भरोसा रखें।",
    },
  },
  "aries-aquarius": {
    en: {
      score: 4,
      strengths:
        "Aries brings energy to Aquarius' original ideas, and Aquarius gives Aries' drive a bigger purpose. You both love freedom, honest talk, and trying something new — boredom is the one thing this pair rarely meets.",
      watchOut:
        "Both of you guard your independence, so closeness can feel like a negotiation. Aquarius can drift into ideas while Aries wants action, and Aries' bluntness can feel cold to Aquarius, who needs warmth with honesty.",
      guidance:
        "Build one shared project that is truly yours — an idea Aquarius dreams and Aries starts. Check in with one honest feeling a day, not just ideas; feelings are the part this pair forgets to share.",
    },
    hi: {
      score: 4,
      strengths:
        "मेष कुंभ के मौलिक विचारों को ऊर्जा देता है, और कुंभ मेष की लगन को बड़ा मकसद देता है। आप दोनों को आज़ादी, ईमानदार बातचीत और कुछ नया आज़माना पसंद है — ऊब इस जोड़ी से शायद ही मिलती है।",
      watchOut:
        "आप दोनों अपनी स्वतंत्रता की रक्षा करते हैं, इसलिए नज़दीकी सौदेबाज़ी लग सकती है। कुंभ विचारों में खो सकता है जबकि मेष को काम चाहिए, और मेष की स्पष्टता कुंभ को ठंडी लग सकती है, जिसे ईमानदारी के साथ गर्मजोशी चाहिए।",
      guidance:
        "एक साझा प्रोजेक्ट बनाएँ जो सच में आपका हो — विचार कुंभ का, शुरुआत मेष की। हर दिन एक ईमानदार भावना साझा करें, सिर्फ विचार नहीं; भावनाएँ ही वह हिस्सा हैं जो यह जोड़ी साझा करना भूल जाती है।",
    },
  },
  "aries-pisces": {
    en: {
      score: 2,
      strengths:
        "Aries brings courage that helps Pisces act on dreams, and Pisces brings gentleness that softens Aries' sharp edges. Aries protects, Pisces understands — and that combination can feel quietly complete.",
      watchOut:
        "Aries is direct and Pisces is delicate, so a blunt sentence can wound more than Aries ever meant. Pisces may go quiet instead of saying no, and Aries can mistake that silence for agreement.",
      guidance:
        "Soften the delivery, not the truth — Aries can say the honest thing kindly, and Pisces can practise one clear no a week. One calm conversation a day, without rushing, keeps this pair close.",
    },
    hi: {
      score: 2,
      strengths:
        "मेष साहस लाता है जो मीन को सपनों पर काम करने में मदद करता है, और मीन नरमी लाता है जो मेष के तीखे किनारों को नरम करती है। मेष रक्षा करता है, मीन समझता है — और यह मेल चुपचाप पूरा लग सकता है।",
      watchOut:
        "मेष सीधा है और मीन नाज़ुक, इसलिए सीधा वाक्य मेष के इरादे से ज़्यादा चोट पहुँचा सकता है। मीन ना कहने के बजाय शांत हो सकता है, और मेष उस खामोशी को सहमति समझ सकता है।",
      guidance:
        "लहज़ा नरम करें, सच नहीं — मेष ईमानदार बात दयालुता से कह सकता है, और मीन हफ्ते में एक बार साफ ना कहना सीख सकता है। रोज़ एक शांत बातचीत, बिना जल्दबाज़ी के, इस जोड़ी को करीब रखती है।",
    },
  },
  "taurus-gemini": {
    en: {
      score: 2,
      strengths:
        "Taurus brings steadiness that gives Gemini's ideas a home, and Gemini brings lightness that keeps Taurus from settling into routine. Taurus enjoys Gemini's talk, and Gemini enjoys Taurus' calm reliability.",
      watchOut:
        "Taurus wants routine and Gemini wants variety, so the same week can feel dull to one and chaotic to the other. Gemini's quick changes can feel unreliable to Taurus, and Taurus' slow pace can feel boring to Gemini.",
      guidance:
        "Keep one steady ritual together — a meal, a walk, a Sunday — and let the rest of the week stay flexible. When Gemini has a new idea, Taurus can ask one practical question; when Taurus wants rest, Gemini can bring the conversation home.",
    },
    hi: {
      score: 2,
      strengths:
        "वृषभ स्थिरता लाता है जो मिथुन के विचारों को घर देती है, और मिथुन हल्कापन लाता है जो वृषभ को दिनचर्या में जमने से रोकता है। वृषभ को मिथुन की बातचीत पसंद है, और मिथुन को वृषभ की शांत भरोसेमंदता।",
      watchOut:
        "वृषभ को दिनचर्या चाहिए और मिथुन को विविधता, इसलिए एक ही हफ्ता एक को उबाऊ और दूसरे को अस्त-व्यस्त लग सकता है। मिथुन के तेज़ बदलाव वृषभ को अविश्वसनीय लग सकते हैं, और वृषभ की धीमी गति मिथुन को उबाऊ।",
      guidance:
        "एक स्थिर रस्म साथ रखें — खाना, सैर, रविवार — और बाकी हफ्ता लचीला रहने दें। जब मिथुन के पास नया विचार हो, तो वृषभ एक व्यावहारिक सवाल पूछ सकता है; जब वृषभ को आराम चाहिए, तो मिथुन बातचीत को घर ले आ सकता है।",
    },
  },
  "taurus-cancer": {
    en: {
      score: 5,
      strengths:
        "Two signs that love home, comfort and loyalty — Taurus brings steady care and Cancer brings deep feeling. You understand each other's need for safety without explaining it, and trust grows quietly between you.",
      watchOut:
        "Both of you hold on tightly, so a small worry can turn into a long silence. Taurus can seem stubborn when Cancer needs reassurance, and Cancer can seem moody when Taurus needs plain words.",
      guidance:
        "Say the reassuring thing out loud, even when it feels obvious — both of you need to hear it. One shared meal a day, eaten slowly together, does more for this pair than any long discussion.",
    },
    hi: {
      score: 5,
      strengths:
        "दो राशियाँ जिन्हें घर, सुकून और वफ़ादारी पसंद है — वृषभ स्थिर देखभाल लाता है और कर्क गहरी भावना। आप एक-दूसरे की सुरक्षा की ज़रूरत को बिना समझाए समझते हैं, और भरोसा चुपचाप बढ़ता है।",
      watchOut:
        "आप दोनों कसकर थामते हैं, इसलिए छोटी चिंता लंबी खामोशी बन सकती है। वृषभ ज़िद्दी लग सकता है जब कर्क को भरोसा चाहिए, और कर्क मूडी लग सकता है जब वृषभ को सादे शब्द चाहिए।",
      guidance:
        "भरोसे वाली बात ज़ोर से कहें, भले ही वह साफ लगे — आप दोनों को उसे सुनना ज़रूरी है। रोज़ एक साझा खाना, धीरे-धीरे साथ खाना, इस जोड़ी के लिए लंबी चर्चा से ज़्यादा करता है।",
    },
  },
  "taurus-leo": {
    en: {
      score: 3,
      strengths:
        "Taurus brings loyalty and Leo brings warmth — both of you love comfort, beauty and being appreciated. Taurus admires Leo's generosity, and Leo admires Taurus' steadiness; together you build a life that feels good to live in.",
      watchOut:
        "Both of you are fixed signs who hold your ground, so neither likes to give in first. Leo wants praise and Taurus shows love quietly, so Leo can feel unappreciated while Taurus feels taken for granted.",
      guidance:
        "Trade appreciation in each other's language — Leo says it warmly, Taurus shows it steadily — and name it when you notice it. When you disagree, let the practical question decide: what works best for us both, not who is right.",
    },
    hi: {
      score: 3,
      strengths:
        "वृषभ वफ़ादारी लाता है और सिंह गर्मजोशी — आप दोनों को सुकून, सुंदरता और सराहा जाना पसंद है। वृषभ सिंह की उदारता की कद्र करता है, और सिंह वृषभ की स्थिरता की; साथ में आप ऐसा जीवन बनाते हैं जो जीने में अच्छा लगे।",
      watchOut:
        "आप दोनों स्थिर राशियाँ हैं जो अपनी बात पर अडिग रहती हैं, इसलिए कोई भी पहले झुकना पसंद नहीं करता। सिंह को तारीफ़ चाहिए और वृषभ प्यार चुपचाप दिखाता है, इसलिए सिंह को अनदेखा और वृषभ को हल्के में लिया हुआ लग सकता है।",
      guidance:
        "एक-दूसरे की भाषा में सराहना करें — सिंह गर्मजोशी से कहे, वृषभ स्थिरता से दिखाए — और जब देखें तो उसका नाम लें। जब असहमति हो, तो व्यावहारिक सवाल फैसला करे: हम दोनों के लिए क्या सबसे अच्छा है, कौन सही है यह नहीं।",
    },
  },
  "taurus-virgo": {
    en: {
      score: 5,
      strengths:
        "Two earth signs who speak the same practical language — Taurus brings patience and Virgo brings care for detail. You build slowly and well, keep promises, and trust each other because the work always gets done.",
      watchOut:
        "Both of you can worry quietly instead of saying it, and small criticisms can pile up unspoken. Virgo's wish to improve everything can feel like never being good enough to Taurus, who values rest and contentment.",
      guidance:
        "Keep one evening a week free of fixing and planning — just rest together. When Virgo sees a flaw, fix it together once, then let it go; Taurus' calm is what keeps this pair happy.",
    },
    hi: {
      score: 5,
      strengths:
        "दो पृथ्वी राशियाँ जो एक ही व्यावहारिक भाषा बोलती हैं — वृषभ धैर्य लाता है और कन्या बारीकी की परवाह। आप धीरे और अच्छी तरह बनाते हैं, वादे निभाते हैं, और एक-दूसरे पर भरोसा करते हैं क्योंकि काम हमेशा पूरा होता है।",
      watchOut:
        "आप दोनों कहने के बजाय चुपचाप चिंता कर सकते हैं, और छोटी आलोचनाएँ बिना कहे जमा हो सकती हैं। कन्या की सब कुछ सुधारने की चाह वृषभ को यह लगवा सकती है कि वह कभी काफी अच्छा नहीं है, जबकि वृषभ आराम और संतोष को महत्व देता है।",
      guidance:
        "हफ्ते में एक शाम ठीक करने और योजना बनाने से मुक्त रखें — बस साथ आराम करें। जब कन्या खामी देखे, तो उसे एक बार साथ ठीक करें, फिर छोड़ दें; वृषभ का सुकून ही इस जोड़ी को खुश रखता है।",
    },
  },
  "taurus-libra": {
    en: {
      score: 3,
      strengths:
        "Both ruled by Venus, you share a love of beauty, comfort and peace — Taurus brings steady warmth and Libra brings grace and fairness. A shared meal, a beautiful home, a calm evening: you enjoy the same simple pleasures.",
      watchOut:
        "Taurus decides slowly and Libra decides even more slowly, so decisions can drift for weeks. Taurus can seem stubborn to Libra, and Libra's wish to please everyone can feel like no clear answer to Taurus.",
      guidance:
        "Give every decision a gentle deadline and decide together, not alone. One of you names the practical need, the other names the fair middle — and the answer usually sits between them.",
    },
    hi: {
      score: 3,
      strengths:
        "दोनों शुक्र के अधीन, आपमें सुंदरता, सुकून और शांति का साझा प्रेम है — वृषभ स्थिर गर्मजोशी लाता है और तुला गरिमा व निष्पक्षता। साझा खाना, सुंदर घर, शांत शाम: आप एक ही साधारण सुखों का आनंद लेते हैं।",
      watchOut:
        "वृषभ धीरे फैसला करता है और तुला उससे भी धीरे, इसलिए फैसले हफ्तों तक टल सकते हैं। वृषभ तुला को ज़िद्दी लग सकता है, और तुला की सबको खुश करने की चाह वृषभ को कोई साफ जवाब न लग सकती है।",
      guidance:
        "हर फैसले को नरम समय-सीमा दें और साथ फैसला करें, अकेले नहीं। एक व्यावहारिक ज़रूरत बताए, दूसरा निष्पक्ष बीच का रास्ता — और जवाब आमतौर पर उनके बीच ही होता है।",
    },
  },
  "taurus-scorpio": {
    en: {
      score: 4,
      strengths:
        "Opposite signs that complete each other — Taurus brings calm stability and Scorpio brings depth and loyalty. Taurus trusts Scorpio's intensity, Scorpio trusts Taurus' steadiness, and both of you mean it when you commit.",
      watchOut:
        "Both of you hold on hard — to opinions, to grudges, to plans — so a disagreement can last longer than it should. Scorpio's need to know everything can feel like pressure to Taurus, who needs space to decide.",
      guidance:
        "Say the hard thing once, honestly, and then let it settle — neither of you needs to win it. Share one quiet evening a week with no big talks, just being together; that is where this pair rebuilds trust.",
    },
    hi: {
      score: 4,
      strengths:
        "आमने-सामने की राशियाँ जो एक-दूसरे को पूरा करती हैं — वृषभ शांत स्थिरता लाता है और वृश्चिक गहराई व वफ़ादारी। वृषभ वृश्चिक की तीव्रता पर भरोसा करता है, वृश्चिक वृषभ की स्थिरता पर, और आप दोनों जब वचन देते हैं तो उसका मतलब होता है।",
      watchOut:
        "आप दोनों कसकर थामते हैं — राय, शिकवे, योजनाएँ — इसलिए असहमति ज़रूरत से ज़्यादा लंबी चल सकती है। वृश्चिक की सब कुछ जानने की चाह वृषभ को दबाव लग सकती है, जिसे फैसला करने के लिए जगह चाहिए।",
      guidance:
        "मुश्किल बात एक बार, ईमानदारी से कहें, फिर उसे ठहरने दें — किसी को भी उसे जीतने की ज़रूरत नहीं। हफ्ते में एक शांत शाम साथ बिताएँ, बिना बड़ी बातों के, बस साथ रहकर; वहीं यह जोड़ी भरोसा फिर से बनाती है।",
    },
  },
  "taurus-sagittarius": {
    en: {
      score: 3,
      strengths:
        "Taurus brings grounding and Sagittarius brings hope — Taurus keeps the home steady while Sagittarius brings stories, laughter and a wider view. Taurus admires Sagittarius' honesty, and Sagittarius admires Taurus' reliability.",
      watchOut:
        "Taurus wants routine and Sagittarius wants freedom, so plans can pull in opposite directions. Sagittarius' blunt honesty can feel rough to Taurus, and Taurus' caution can feel like a cage to Sagittarius.",
      guidance:
        "Plan the adventure and the homecoming together — Sagittarius picks the destination, Taurus packs the practical details. One honest conversation about money each month prevents most of this pair's arguments.",
    },
    hi: {
      score: 3,
      strengths:
        "वृषभ ज़मीन देता है और धनु उम्मीद लाता है — वृषभ घर को स्थिर रखता है जबकि धनु कहानियाँ, हँसी और बड़ा नज़रिया लाता है। वृषभ धनु की ईमानदारी की कद्र करता है, और धनु वृषभ की भरोसेमंदता की।",
      watchOut:
        "वृषभ को दिनचर्या चाहिए और धनु को आज़ादी, इसलिए योजनाएँ विपरीत दिशाओं में खिंच सकती हैं। धनु की सीधी ईमानदारी वृषभ को कठोर लग सकती है, और वृषभ की सावधानी धनु को पिंजरा।",
      guidance:
        "रोमांच और घर वापसी की योजना साथ बनाएँ — धनु मंज़िल चुने, वृषभ व्यावहारिक तैयारी करे। महीने में एक ईमानदार पैसे की बातचीत इस जोड़ी के ज़्यादातर झगड़ों को रोक देती है।",
    },
  },
  "taurus-capricorn": {
    en: {
      score: 4,
      strengths:
        "Two earth signs who build for the long term — Taurus brings patience and comfort, Capricorn brings planning and ambition. You trust each other's word, keep promises, and grow steadily together.",
      watchOut:
        "Both of you can work so hard that rest gets forgotten, and feelings can go unspoken for weeks. Capricorn's focus on the future can feel distant to Taurus, who wants warmth today.",
      guidance:
        "Protect one evening a week for rest and each other — no work talk, just a shared meal. Say one warm thing a day; this pair shows love through work, but words still matter.",
    },
    hi: {
      score: 4,
      strengths:
        "दो पृथ्वी राशियाँ जो लंबे समय के लिए बनाती हैं — वृषभ धैर्य और सुकून लाता है, मकर योजना और महत्वाकांक्षा। आप एक-दूसरे के वचन पर भरोसा करते हैं, वादे निभाते हैं, और साथ धीरे-धीरे बढ़ते हैं।",
      watchOut:
        "आप दोनों इतनी मेहनत कर सकते हैं कि आराम भूल जाए, और भावनाएँ हफ्तों तक बिना कहे रह जाएँ। मकर का भविष्य पर ध्यान वृषभ को दूर लग सकता है, जिसे आज गर्मजोशी चाहिए।",
      guidance:
        "हफ्ते में एक शाम आराम और एक-दूसरे के लिए बचाएँ — काम की बात नहीं, बस साझा खाना। रोज़ एक गर्म बात कहें; यह जोड़ी प्यार काम से दिखाती है, पर शब्द भी मायने रखते हैं।",
    },
  },
  "taurus-aquarius": {
    en: {
      score: 2,
      strengths:
        "Taurus brings warmth and steadiness that grounds Aquarius' big ideas, and Aquarius brings fresh thinking that keeps Taurus curious. Taurus enjoys Aquarius' originality, and Aquarius respects Taurus' honesty.",
      watchOut:
        "Taurus wants routine and Aquarius wants freedom, so the same day can feel like a cage to one and a comfort to the other. Aquarius can seem distant when thinking, and Taurus can seem stubborn when Aquarius wants change.",
      guidance:
        "Agree on the few things that stay fixed — home, money, promises — and let the rest stay open. When Aquarius shares an idea, Taurus can listen fully before judging; when Taurus needs routine, Aquarius can keep one ritual steady.",
    },
    hi: {
      score: 2,
      strengths:
        "वृषभ गर्मजोशी और स्थिरता लाता है जो कुंभ के बड़े विचारों को ज़मीन देती है, और कुंभ ताज़ा सोच लाता है जो वृषभ को जिज्ञासु रखता है। वृषभ को कुंभ की मौलिकता पसंद है, और कुंभ वृषभ की ईमानदारी का सम्मान करता है।",
      watchOut:
        "वृषभ को दिनचर्या चाहिए और कुंभ को आज़ादी, इसलिए एक ही दिन एक को पिंजरा और दूसरे को सुकून लग सकता है। कुंभ सोचते हुए दूर लग सकता है, और वृषभ ज़िद्दी लग सकता है जब कुंभ को बदलाव चाहिए।",
      guidance:
        "उन कुछ चीज़ों पर सहमत हों जो तय रहेंगी — घर, पैसा, वादे — और बाकी सब खुला रहने दें। जब कुंभ विचार साझा करे, तो वृषभ पहले पूरी तरह सुने, फिर आँके; जब वृषभ को दिनचर्या चाहिए, तो कुंभ एक रस्म स्थिर रखे।",
    },
  },
  "taurus-pisces": {
    en: {
      score: 4,
      strengths:
        "Taurus brings steady ground and Pisces brings gentle imagination — Taurus makes Pisces feel safe, Pisces makes Taurus feel inspired. You share a love of comfort, music, good food and quiet evenings together.",
      watchOut:
        "Taurus wants clear plans and Pisces prefers to flow, so money and schedules can drift. Pisces can agree just to keep the peace, and Taurus can miss the feelings hiding behind that yes.",
      guidance:
        "Keep money simple and written down — one page, reviewed together each month. Ask Pisces how they feel, not just what they think; Pisces answers feelings first, and Taurus listens best that way.",
    },
    hi: {
      score: 4,
      strengths:
        "वृषभ स्थिर ज़मीन लाता है और मीन नरम कल्पना — वृषभ मीन को सुरक्षित महसूस कराता है, मीन वृषभ को प्रेरित महसूस कराता है। आपमें सुकून, संगीत, अच्छा खाना और साथ शांत शामों का साझा प्रेम है।",
      watchOut:
        "वृषभ को साफ योजनाएँ चाहिए और मीन बहना पसंद करता है, इसलिए पैसा और समय-सारणी भटक सकती है। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और वृषभ उस हाँ के पीछे छिपी भावनाओं को नहीं देख पाता।",
      guidance:
        "पैसा सरल और लिखा हुआ रखें — एक पेज, हर महीने साथ समीक्षा करें। मीन से पूछें कि वह कैसा महसूस करता है, सिर्फ क्या सोचता है यह नहीं; मीन पहले भावनाएँ बताता है, और वृषभ उसी तरह सबसे अच्छा सुनता है।",
    },
  },
  "gemini-cancer": {
    en: {
      score: 3,
      strengths:
        "Gemini brings lightness and talk, Cancer brings warmth and care — Gemini keeps Cancer laughing, Cancer gives Gemini a home to return to. Gemini admires Cancer's loyalty, and Cancer admires Gemini's quick, bright mind.",
      watchOut:
        "Gemini talks through feelings fast and Cancer feels them deeply, so a light joke can land as a hurt. Cancer needs reassurance and Gemini needs variety, and each can feel the other is asking for too much.",
      guidance:
        "Slow down for one real conversation a day — Gemini listens fully, Cancer says the feeling plainly. One shared ritual, like an evening meal together, gives this pair the steadiness Cancer needs and the closeness Gemini enjoys.",
    },
    hi: {
      score: 3,
      strengths:
        "मिथुन हल्कापन और बातचीत लाता है, कर्क गर्मजोशी और देखभाल — मिथुन कर्क को हँसाता है, कर्क मिथुन को लौटने के लिए घर देता है। मिथुन कर्क की वफ़ादारी की कद्र करता है, और कर्क मिथुन के तेज़, चमकदार दिमाग की।",
      watchOut:
        "मिथुन भावनाओं पर तेज़ी से बात करता है और कर्क उन्हें गहराई से महसूस करता है, इसलिए हल्का मज़ाक भी चोट पहुँचा सकता है। कर्क को भरोसा चाहिए और मिथुन को विविधता, और हर एक को लग सकता है कि दूसरा ज़्यादा माँग रहा है।",
      guidance:
        "रोज़ एक असली बातचीत के लिए धीरे हों — मिथुन पूरी तरह सुने, कर्क भावना सादे शब्दों में कहे। एक साझा रस्म, जैसे साथ शाम का खाना, इस जोड़ी को वह स्थिरता देती है जो कर्क को चाहिए और वह नज़दीकी जो मिथुन को पसंद है।",
    },
  },
  "gemini-leo": {
    en: {
      score: 4,
      strengths:
        "Two bright, warm signs — Gemini brings words and ideas, Leo brings warmth and applause. Gemini loves Leo's generosity, Leo loves Gemini's wit, and together you make every room livelier.",
      watchOut:
        "Both of you love attention, so the spotlight can become a quiet contest. Gemini's playful teasing can bruise Leo's pride, and Leo's need for praise can feel like pressure to Gemini.",
      guidance:
        "Cheer for each other in public and tease gently in private. Give Leo one sincere compliment a day, and give Gemini one new idea to play with — this pair runs on warmth and words.",
    },
    hi: {
      score: 4,
      strengths:
        "दो चमकदार, गर्म राशियाँ — मिथुन शब्द और विचार लाता है, सिंह गर्मजोशी और तालियाँ। मिथुन को सिंह की उदारता पसंद है, सिंह को मिथुन की हाज़िरजवाबी, और साथ में आप हर कमरे को ज़्यादा जीवंत बना देते हैं।",
      watchOut:
        "आप दोनों को ध्यान पसंद है, इसलिए सुर्खियाँ चुपचाप होड़ बन सकती हैं। मिथुन की चंचल छेड़छाड़ सिंह के गर्व को चोट पहुँचा सकती है, और सिंह की तारीफ़ की चाह मिथुन को दबाव लग सकती है।",
      guidance:
        "एक-दूसरे की सार्वजनिक रूप से सराहना करें और निजी तौर पर हल्के से छेड़ें। सिंह को रोज़ एक सच्ची तारीफ़ दें, और मिथुन को खेलने के लिए एक नया विचार — यह जोड़ी गर्मजोशी और शब्दों पर चलती है।",
    },
  },
  "gemini-virgo": {
    en: {
      score: 3,
      strengths:
        "Both ruled by Mercury, you share a quick mind — Gemini brings ideas and Virgo brings the care to make them work. Gemini admires Virgo's craft, and Virgo admires Gemini's curiosity; together you learn fast and fix things well.",
      watchOut:
        "Both of you think a lot and can overthink together, turning a small worry into a long analysis. Virgo's corrections can feel like nitpicking to Gemini, and Gemini's scattered plans can feel careless to Virgo.",
      guidance:
        "Write the plan down together — one page, three steps — and stop analysing once it is written. When Virgo corrects a detail, Gemini can hear the care in it; when Gemini jumps ahead, Virgo can ask one question, not ten.",
    },
    hi: {
      score: 3,
      strengths:
        "दोनों बुध के अधीन, आपमें तेज़ दिमाग साझा है — मिथुन विचार लाता है और कन्या उन्हें कामयाब बनाने की देखभाल। मिथुन कन्या के हुनर की कद्र करता है, और कन्या मिथुन की जिज्ञासा की; साथ में आप तेज़ी से सीखते हैं और चीज़ें अच्छी तरह ठीक करते हैं।",
      watchOut:
        "आप दोनों बहुत सोचते हैं और साथ में ज़्यादा सोच सकते हैं, छोटी चिंता को लंबा विश्लेषण बना सकते हैं। कन्या की सुधार वाली बातें मिथुन को नुक्ताचीनी लग सकती हैं, और मिथुन की बिखरी योजनाएँ कन्या को लापरवाह।",
      guidance:
        "योजना साथ लिख लें — एक पेज, तीन कदम — और लिखने के बाद विश्लेषण बंद कर दें। जब कन्या बारीकी सुधारे, तो मिथुन उसमें परवाह सुन सकता है; जब मिथुन आगे भागे, तो कन्या दस सवालों के बजाय एक सवाल पूछ सकती है।",
    },
  },
  "gemini-libra": {
    en: {
      score: 5,
      strengths:
        "Two air signs who think and talk in the same language — Gemini brings curiosity and Libra brings fairness. Conversation flows easily, decisions feel shared, and you both love beauty, ideas and good company.",
      watchOut:
        "Both of you can talk around a decision instead of making it, and plans can stay as pleasant ideas. Libra's wish to please can hide a real opinion, and Gemini's quick changes can leave Libra unsure where you stand.",
      guidance:
        "End every long talk with one small decision and a date for it. Say the real opinion kindly — Libra, name what you want; Gemini, stay with one plan until it is done.",
    },
    hi: {
      score: 5,
      strengths:
        "दो वायु राशियाँ जो एक ही भाषा में सोचती और बोलती हैं — मिथुन जिज्ञासा लाता है और तुला निष्पक्षता। बातचीत आसानी से बहती है, फैसले साझा लगते हैं, और आप दोनों को सुंदरता, विचार और अच्छी कंपनी पसंद है।",
      watchOut:
        "आप दोनों फैसला करने के बजाय उसके बारे में बात करते रह सकते हैं, और योजनाएँ सुखद विचार ही रह सकती हैं। तुला की सबको खुश करने की चाह असली राय छिपा सकती है, और मिथुन के तेज़ बदलाव तुला को अनिश्चित कर सकते हैं कि आप कहाँ खड़े हैं।",
      guidance:
        "हर लंबी बातचीत का अंत एक छोटे फैसले और उसकी तारीख से करें। असली राय दयालुता से कहें — तुला, जो चाहते हैं उसका नाम लें; मिथुन, एक योजना पूरी होने तक उसी पर टिके रहें।",
    },
  },
  "gemini-scorpio": {
    en: {
      score: 3,
      strengths:
        "Gemini brings lightness and Scorpio brings depth — Gemini opens the conversation, Scorpio gives it meaning. Scorpio admires Gemini's quick mind, and Gemini admires Scorpio's focus and loyalty.",
      watchOut:
        "Gemini shares everything lightly and Scorpio shares slowly, so trust can feel uneven. Scorpio's intensity can feel heavy to Gemini, and Gemini's casual talk can feel shallow to Scorpio.",
      guidance:
        "Let Scorpio set the pace of deep talks, and let Gemini keep the everyday light. One honest, unhurried conversation a week builds the trust this pair needs.",
    },
    hi: {
      score: 3,
      strengths:
        "मिथुन हल्कापन लाता है और वृश्चिक गहराई — मिथुन बातचीत खोलता है, वृश्चिक उसे अर्थ देता है। वृश्चिक मिथुन के तेज़ दिमाग की कद्र करता है, और मिथुन वृश्चिक की एकाग्रता और वफ़ादारी की।",
      watchOut:
        "मिथुन सब कुछ हल्के में साझा करता है और वृश्चिक धीरे-धीरे, इसलिए भरोसा असमान लग सकता है। वृश्चिक की तीव्रता मिथुन को भारी लग सकती है, और मिथुन की सहज बातचीत वृश्चिक को उथली।",
      guidance:
        "गहरी बातचीत की गति वृश्चिक को तय करने दें, और रोज़मर्रा को हल्का मिथुन को रखने दें। हफ्ते में एक ईमानदार, बिना जल्दबाज़ी की बातचीत वह भरोसा बनाती है जो इस जोड़ी को चाहिए।",
    },
  },
  "gemini-sagittarius": {
    en: {
      score: 4,
      strengths:
        "Opposite signs that think alike — Gemini brings details and Sagittarius brings the big picture. You both love learning, laughing and exploring, and a conversation between you can travel the whole world.",
      watchOut:
        "Both of you love starting and neither loves finishing, so plans can stay half-done. Sagittarius' blunt honesty can sting Gemini, and Gemini's quick changes can feel unreliable to Sagittarius.",
      guidance:
        "Pick one idea and finish it together before starting the next — the finished thing is what this pair forgets to celebrate. Be blunt kindly: Sagittarius can soften the words, Gemini can hear the truth inside them.",
    },
    hi: {
      score: 4,
      strengths:
        "आमने-सामने की राशियाँ जो एक जैसा सोचती हैं — मिथुन बारीकियाँ लाता है और धनु बड़ी तस्वीर। आप दोनों को सीखना, हँसना और घूमना पसंद है, और आप दोनों के बीच बातचीत पूरी दुनिया घूम सकती है।",
      watchOut:
        "आप दोनों को शुरू करना पसंद है और किसी को भी पूरा करना पसंद नहीं, इसलिए योजनाएँ आधी-अधूरी रह सकती हैं। धनु की सीधी ईमानदारी मिथुन को चोट पहुँचा सकती है, और मिथुन के तेज़ बदलाव धनु को अविश्वसनीय लग सकते हैं।",
      guidance:
        "एक विचार चुनें और अगला शुरू करने से पहले उसे साथ पूरा करें — पूरी हुई चीज़ ही वह है जिसका जश्न यह जोड़ी मनाना भूल जाती है। सीधा दयालुता से कहें: धनु शब्द नरम कर सकता है, मिथुन उनके अंदर का सच सुन सकता है।",
    },
  },
  "gemini-capricorn": {
    en: {
      score: 2,
      strengths:
        "Gemini brings fresh ideas and Capricorn brings the patience to build them — Gemini sees what is possible, Capricorn sees how to get there. Gemini admires Capricorn's reliability, and Capricorn enjoys Gemini's quick wit.",
      watchOut:
        "Gemini wants variety and Capricorn wants routine, so the same week can feel exciting to one and tiring to the other. Capricorn's seriousness can feel heavy to Gemini, and Gemini's changes can feel unreliable to Capricorn.",
      guidance:
        "Keep work and play clearly separate — Capricorn owns the plan, Gemini owns the fun, and both get their time. One new idea a week, tested small, keeps Gemini curious without unsettling Capricorn's steady ground.",
    },
    hi: {
      score: 2,
      strengths:
        "मिथुन ताज़ा विचार लाता है और मकर उन्हें बनाने का धैर्य — मिथुन देखता है क्या संभव है, मकर देखता है वहाँ कैसे पहुँचा जाए। मिथुन मकर की भरोसेमंदता की कद्र करता है, और मकर मिथुन की तेज़ हाज़िरजवाबी का आनंद लेता है।",
      watchOut:
        "मिथुन को विविधता चाहिए और मकर को दिनचर्या, इसलिए एक ही हफ्ता एक को रोमांचक और दूसरे को थकाने वाला लग सकता है। मकर की गंभीरता मिथुन को भारी लग सकती है, और मिथुन के बदलाव मकर को अविश्वसनीय।",
      guidance:
        "काम और खेल साफ अलग रखें — योजना मकर की, मज़ा मिथुन का, और दोनों को अपना समय मिले। हफ्ते में एक नया विचार, छोटे पैमाने पर आज़माया हुआ, मिथुन को जिज्ञासु रखता है बिना मकर की स्थिर ज़मीन को हिलाए।",
    },
  },
  "gemini-aquarius": {
    en: {
      score: 4,
      strengths:
        "Two air signs who love ideas, friends and freedom — Gemini brings quick talk and Aquarius brings original thinking. You never run out of things to discuss, and you respect each other's independence without being asked.",
      watchOut:
        "Both of you live in your heads, so feelings can go unspoken for a long time. Aquarius can drift into big ideas while Gemini wants a quick answer, and neither of you loves the practical details.",
      guidance:
        "Share one real feeling a day, not just ideas — this pair forgets that feelings need words too. Write down the practical half of every plan together, so the ideas actually happen.",
    },
    hi: {
      score: 4,
      strengths:
        "दो वायु राशियाँ जिन्हें विचार, दोस्त और आज़ादी पसंद है — मिथुन तेज़ बातचीत लाता है और कुंभ मौलिक सोच। आपके पास चर्चा के लिए चीज़ें कभी खत्म नहीं होतीं, और आप बिना कहे एक-दूसरे की स्वतंत्रता का सम्मान करते हैं।",
      watchOut:
        "आप दोनों अपने दिमाग में रहते हैं, इसलिए भावनाएँ लंबे समय तक बिना कहे रह सकती हैं। कुंभ बड़े विचारों में खो सकता है जबकि मिथुन को तेज़ जवाब चाहिए, और किसी को भी व्यावहारिक बारीकियाँ पसंद नहीं।",
      guidance:
        "रोज़ एक असली भावना साझा करें, सिर्फ विचार नहीं — यह जोड़ी भूल जाती है कि भावनाओं को भी शब्द चाहिए। हर योजना का व्यावहारिक आधा हिस्सा साथ लिख लें, ताकि विचार सच में हों।",
    },
  },
  "gemini-pisces": {
    en: {
      score: 3,
      strengths:
        "Gemini brings words and Pisces brings imagination — Gemini gives Pisces' dreams a voice, Pisces gives Gemini's talk a deeper feeling. You share curiosity, kindness and a love of stories.",
      watchOut:
        "Gemini thinks in words and Pisces feels in images, so the same conversation can mean two different things. Pisces can agree just to keep the peace, and Gemini can miss the feelings hiding behind the words.",
      guidance:
        "Ask twice, kindly — once for the thought and once for the feeling. One quiet evening a week, with no phones and no rush, lets Pisces speak slowly and Gemini listen fully.",
    },
    hi: {
      score: 3,
      strengths:
        "मिथुन शब्द लाता है और मीन कल्पना — मिथुन मीन के सपनों को आवाज़ देता है, मीन मिथुन की बातचीत को गहरी भावना देता है। आपमें जिज्ञासा, दयालुता और कहानियों का साझा प्रेम है।",
      watchOut:
        "मिथुन शब्दों में सोचता है और मीन तस्वीरों में महसूस करता है, इसलिए एक ही बातचीत के दो अलग मतलब हो सकते हैं। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और मिथुन शब्दों के पीछे छिपी भावनाओं को नहीं देख पाता।",
      guidance:
        "दो बार पूछें, दयालुता से — एक बार विचार के लिए और एक बार भावना के लिए। हफ्ते में एक शांत शाम, बिना फोन और बिना जल्दबाज़ी के, मीन को धीरे बोलने और मिथुन को पूरी तरह सुनने देती है।",
    },
  },
  "cancer-leo": {
    en: {
      score: 3,
      strengths:
        "Cancer brings care and Leo brings warmth — the Moon and the Sun, home and heart. Cancer makes Leo feel truly loved, and Leo makes Cancer feel proud and protected.",
      watchOut:
        "Cancer needs reassurance and Leo needs appreciation, so both can wait for the other to speak first. Leo's bold style can feel loud to Cancer, and Cancer's moods can feel confusing to Leo.",
      guidance:
        "Give first — Cancer says one warm thing, Leo gives one sincere compliment, every day. When Cancer goes quiet, Leo can ask gently once, not demand an answer; when Leo feels ignored, Cancer can say the appreciation out loud.",
    },
    hi: {
      score: 3,
      strengths:
        "कर्क देखभाल लाता है और सिंह गर्मजोशी — चंद्रमा और सूर्य, घर और दिल। कर्क सिंह को सच में प्यार महसूस कराता है, और सिंह कर्क को गर्व और सुरक्षा महसूस कराता है।",
      watchOut:
        "कर्क को भरोसा चाहिए और सिंह को सराहना, इसलिए दोनों दूसरे के पहले बोलने का इंतज़ार कर सकते हैं। सिंह की बोल्ड शैली कर्क को ज़ोरदार लग सकती है, और कर्क के मूड सिंह को उलझाने वाले लग सकते हैं।",
      guidance:
        "पहले दें — कर्क रोज़ एक गर्म बात कहे, सिंह एक सच्ची तारीफ़ दे। जब कर्क शांत हो जाए, तो सिंह एक बार धीरे से पूछ सकता है, जवाब की माँग नहीं; जब सिंह को अनदेखा लगे, तो कर्क सराहना ज़ोर से कह सकता है।",
    },
  },
  "cancer-virgo": {
    en: {
      score: 4,
      strengths:
        "Cancer brings feeling and Virgo brings care — Cancer understands what people need, Virgo quietly provides it. You share loyalty, home values and a wish to look after the people you love.",
      watchOut:
        "Both of you worry quietly and can carry stress without saying so. Virgo's corrections can feel like criticism to sensitive Cancer, and Cancer's moods can feel unclear to practical Virgo.",
      guidance:
        "Say the worry out loud early, before it grows — this pair suffers most in silence. When Virgo offers help, Cancer can receive it as love; when Cancer needs comfort, Virgo can listen first and fix second.",
    },
    hi: {
      score: 4,
      strengths:
        "कर्क भावना लाता है और कन्या देखभाल — कर्क समझता है लोगों को क्या चाहिए, कन्या चुपचाप उसे दे देती है। आपमें वफ़ादारी, घर के मूल्य और अपनों की देखभाल की साझा चाह है।",
      watchOut:
        "आप दोनों चुपचाप चिंता करते हैं और बिना कहे तनाव ढो सकते हैं। कन्या की सुधार वाली बातें संवेदनशील कर्क को आलोचना लग सकती हैं, और कर्क के मूड व्यावहारिक कन्या को अस्पष्ट लग सकते हैं।",
      guidance:
        "चिंता जल्दी ज़ोर से कहें, बढ़ने से पहले — यह जोड़ी खामोशी में सबसे ज़्यादा तकलीफ़ पाती है। जब कन्या मदद दे, तो कर्क उसे प्यार समझकर ले सकता है; जब कर्क को सुकून चाहिए, तो कन्या पहले सुन सकती है और बाद में ठीक कर सकती है।",
    },
  },
  "cancer-libra": {
    en: {
      score: 3,
      strengths:
        "Cancer brings warmth and Libra brings harmony — both of you love a beautiful, peaceful home and care deeply about the people in it. Cancer admires Libra's grace, and Libra admires Cancer's loyalty.",
      watchOut:
        "Both of you avoid hard talks to keep the peace, so small issues can grow quietly. Cancer needs emotional honesty and Libra needs fairness, and each can feel the other is dodging the real point.",
      guidance:
        "Have one honest talk a week, kindly and early — peace kept by silence does not last. Decide together, out loud, so both of you feel heard; Cancer names the feeling, Libra names the fair middle.",
    },
    hi: {
      score: 3,
      strengths:
        "कर्क गर्मजोशी लाता है और तुला सामंजस्य — आप दोनों को सुंदर, शांत घर पसंद है और उसमें रहने वाले लोगों की गहरी परवाह है। कर्क तुला की गरिमा की कद्र करता है, और तुला कर्क की वफ़ादारी की।",
      watchOut:
        "आप दोनों शांति बनाए रखने के लिए मुश्किल बातचीत से बचते हैं, इसलिए छोटी बातें चुपचाप बढ़ सकती हैं। कर्क को भावनात्मक ईमानदारी चाहिए और तुला को निष्पक्षता, और हर एक को लग सकता है कि दूसरा असली मुद्दे से बच रहा है।",
      guidance:
        "हफ्ते में एक ईमानदार बातचीत करें, दयालुता से और जल्दी — खामोशी से बनाई गई शांति नहीं टिकती। साथ फैसला करें, ज़ोर से, ताकि दोनों को सुना हुआ लगे; कर्क भावना बताए, तुला निष्पक्ष बीच का रास्ता।",
    },
  },
  "cancer-scorpio": {
    en: {
      score: 5,
      strengths:
        "Two water signs who feel deeply and love loyally — Cancer brings warmth and Scorpio brings depth. You understand each other without many words, protect each other fiercely, and trust grows naturally between you.",
      watchOut:
        "Both of you feel everything strongly, so a small hurt can run deep and quiet. Scorpio can hold back while Cancer needs reassurance, and Cancer can withdraw while Scorpio needs honesty.",
      guidance:
        "Say the feeling the same day, gently — this pair heals fast when words come early. One shared ritual, like an evening walk together, keeps you close even on hard days.",
    },
    hi: {
      score: 5,
      strengths:
        "दो जल राशियाँ जो गहराई से महसूस करती हैं और वफ़ादारी से प्यार करती हैं — कर्क गर्मजोशी लाता है और वृश्चिक गहराई। आप बिना ज़्यादा शब्दों के एक-दूसरे को समझते हैं, एक-दूसरे की ज़ोरदार रक्षा करते हैं, और भरोसा अपने आप बढ़ता है।",
      watchOut:
        "आप दोनों हर चीज़ को गहराई से महसूस करते हैं, इसलिए छोटी चोट भी गहरी और शांत हो सकती है। वृश्चिक पीछे हट सकता है जबकि कर्क को भरोसा चाहिए, और कर्क पीछे हट सकता है जबकि वृश्चिक को ईमानदारी चाहिए।",
      guidance:
        "भावना उसी दिन कहें, धीरे से — यह जोड़ी तेज़ी से ठीक हो जाती है जब शब्द जल्दी आते हैं। एक साझा रस्म, जैसे साथ शाम की सैर, मुश्किल दिनों में भी आपको करीब रखती है।",
    },
  },
  "cancer-sagittarius": {
    en: {
      score: 2,
      strengths:
        "Cancer brings warmth and home, Sagittarius brings hope and adventure — Cancer gives Sagittarius a place to return to, Sagittarius gives Cancer stories and laughter. Cancer admires Sagittarius' honesty, and Sagittarius admires Cancer's loyalty.",
      watchOut:
        "Cancer wants closeness and Sagittarius wants freedom, so the same day can feel warm to one and crowded to the other. Sagittarius' blunt words can hurt sensitive Cancer, and Cancer's need for reassurance can feel heavy to Sagittarius.",
      guidance:
        "Give Sagittarius room to roam and Cancer a clear homecoming — a time, a call, a plan to return. Soften blunt words with warmth, and answer reassurance with patience; both are small kindnesses that keep this pair together.",
    },
    hi: {
      score: 2,
      strengths:
        "कर्क गर्मजोशी और घर लाता है, धनु उम्मीद और रोमांच — कर्क धनु को लौटने की जगह देता है, धनु कर्क को कहानियाँ और हँसी देता है। कर्क धनु की ईमानदारी की कद्र करता है, और धनु कर्क की वफ़ादारी की।",
      watchOut:
        "कर्क को नज़दीकी चाहिए और धनु को आज़ादी, इसलिए एक ही दिन एक को गर्म और दूसरे को भीड़ भरा लग सकता है। धनु के सीधे शब्द संवेदनशील कर्क को चोट पहुँचा सकते हैं, और कर्क की भरोसे की चाह धनु को भारी लग सकती है।",
      guidance:
        "धनु को घूमने की जगह दें और कर्क को साफ घर वापसी — एक समय, एक कॉल, लौटने की योजना। सीधे शब्दों को गर्मजोशी से नरम करें, और भरोसे का जवाब धैर्य से दें; दोनों छोटी दयालुताएँ हैं जो इस जोड़ी को साथ रखती हैं।",
    },
  },
  "cancer-capricorn": {
    en: {
      score: 4,
      strengths:
        "Opposite signs that balance each other — Cancer brings warmth and feeling, Capricorn brings structure and patience. Cancer softens Capricorn's serious side, and Capricorn gives Cancer the security to relax.",
      watchOut:
        "Cancer speaks in feelings and Capricorn speaks in plans, so each can feel unheard by the other. Capricorn's focus on work can feel distant to Cancer, and Cancer's moods can feel unclear to Capricorn.",
      guidance:
        "Translate for each other — Cancer names the feeling behind the words, Capricorn names the practical step behind the plan. Protect one evening a week for home and rest, with no work talk; that is where this pair reconnects.",
    },
    hi: {
      score: 4,
      strengths:
        "आमने-सामने की राशियाँ जो एक-दूसरे को संतुलित करती हैं — कर्क गर्मजोशी और भावना लाता है, मकर संरचना और धैर्य। कर्क मकर के गंभीर पक्ष को नरम करता है, और मकर कर्क को आराम करने की सुरक्षा देता है।",
      watchOut:
        "कर्क भावनाओं में बोलता है और मकर योजनाओं में, इसलिए हर एक को लग सकता है कि दूसरा उसे सुन नहीं रहा। मकर का काम पर ध्यान कर्क को दूर लग सकता है, और कर्क के मूड मकर को अस्पष्ट लग सकते हैं।",
      guidance:
        "एक-दूसरे के लिए अनुवाद करें — कर्क शब्दों के पीछे की भावना बताए, मकर योजना के पीछे का व्यावहारिक कदम। हफ्ते में एक शाम घर और आराम के लिए बचाएँ, बिना काम की बात के; वहीं यह जोड़ी फिर से जुड़ती है।",
    },
  },
  "cancer-aquarius": {
    en: {
      score: 3,
      strengths:
        "Cancer brings warmth and Aquarius brings fresh ideas — Cancer gives Aquarius a home, Aquarius gives Cancer a wider world. Cancer admires Aquarius' fairness, and Aquarius admires Cancer's loyalty.",
      watchOut:
        "Cancer needs closeness and Aquarius needs space, so affection can feel uneven. Aquarius can seem distant when thinking, and Cancer can seem clingy when Aquarius needs room to breathe.",
      guidance:
        "Agree on closeness in advance — one shared meal a day, one honest talk a week — and let the rest breathe. When Aquarius goes quiet, Cancer can wait kindly; when Cancer needs warmth, Aquarius can say it in plain words.",
    },
    hi: {
      score: 3,
      strengths:
        "कर्क गर्मजोशी लाता है और कुंभ ताज़ा विचार — कर्क कुंभ को घर देता है, कुंभ कर्क को बड़ी दुनिया देता है। कर्क कुंभ की निष्पक्षता की कद्र करता है, और कुंभ कर्क की वफ़ादारी की।",
      watchOut:
        "कर्क को नज़दीकी चाहिए और कुंभ को जगह, इसलिए स्नेह असमान लग सकता है। कुंभ सोचते हुए दूर लग सकता है, और कर्क चिपका हुआ लग सकता है जब कुंभ को साँस लेने की जगह चाहिए।",
      guidance:
        "नज़दीकी पहले से तय करें — रोज़ एक साझा खाना, हफ्ते में एक ईमानदार बातचीत — और बाकी को साँस लेने दें। जब कुंभ शांत हो जाए, तो कर्क दयालुता से इंतज़ार कर सकता है; जब कर्क को गर्मजोशी चाहिए, तो कुंभ उसे सादे शब्दों में कह सकता है।",
    },
  },
  "cancer-pisces": {
    en: {
      score: 5,
      strengths:
        "Two water signs who understand feelings without words — Cancer brings care and Pisces brings imagination. You share gentleness, loyalty and a deep wish to protect the people you love.",
      watchOut:
        "Both of you feel deeply and can absorb each other's moods, so a hard day for one becomes a hard day for both. Neither of you loves hard talks, so small issues can drift unspoken.",
      guidance:
        "Protect one hour a day for yourselves, apart, so you bring calm back to each other instead of shared worry. Say the small issue early, gently — this pair forgives fast when words come soon.",
    },
    hi: {
      score: 5,
      strengths:
        "दो जल राशियाँ जो भावनाओं को बिना शब्दों के समझती हैं — कर्क देखभाल लाता है और मीन कल्पना। आपमें नरमी, वफ़ादारी और अपनों की रक्षा की गहरी चाह साझा है।",
      watchOut:
        "आप दोनों गहराई से महसूस करते हैं और एक-दूसरे के मूड सोख सकते हैं, इसलिए एक का मुश्किल दिन दोनों का मुश्किल दिन बन जाता है। किसी को भी मुश्किल बातचीत पसंद नहीं, इसलिए छोटी बातें बिना कहे भटक सकती हैं।",
      guidance:
        "रोज़ अपने लिए एक घंटा बचाएँ, अलग-अलग, ताकि आप एक-दूसरे के पास साझा चिंता के बजाय सुकून लेकर लौटें। छोटी बात जल्दी कहें, धीरे से — यह जोड़ी तेज़ी से माफ कर देती है जब शब्द जल्दी आते हैं।",
    },
  },
  "leo-virgo": {
    en: {
      score: 3,
      strengths:
        "Leo brings warmth and confidence, Virgo brings care and craft — Leo inspires the plan, Virgo makes it work. Leo admires Virgo's reliability, and Virgo admires Leo's generous heart.",
      watchOut:
        "Leo wants appreciation and Virgo shows love by fixing things, so Leo can feel unpraised while Virgo feels unnoticed. Virgo's corrections can bruise Leo's pride, and Leo's big style can feel wasteful to practical Virgo.",
      guidance:
        "Name the love you see — Leo says thank you for the careful work, Virgo says one sincere compliment a day. Let Virgo own the details and Leo own the celebration; both matter, and neither needs to do the other's job.",
    },
    hi: {
      score: 3,
      strengths:
        "सिंह गर्मजोशी और आत्मविश्वास लाता है, कन्या देखभाल और हुनर — सिंह योजना को प्रेरित करता है, कन्या उसे कामयाब बनाती है। सिंह कन्या की भरोसेमंदता की कद्र करता है, और कन्या सिंह के उदार दिल की।",
      watchOut:
        "सिंह को सराहना चाहिए और कन्या प्यार चीज़ें ठीक करके दिखाती है, इसलिए सिंह को बिना तारीफ़ और कन्या को अनदेखा लग सकता है। कन्या की सुधार वाली बातें सिंह के गर्व को चोट पहुँचा सकती हैं, और सिंह की बड़ी शैली व्यावहारिक कन्या को फिज़ूलखर्ची लग सकती है।",
      guidance:
        "जो प्यार देखें उसका नाम लें — सिंह सावधानी भरे काम के लिए धन्यवाद कहे, कन्या रोज़ एक सच्ची तारीफ़ कहे। बारीकियाँ कन्या के पास रहने दें और जश्न सिंह के पास; दोनों मायने रखते हैं, और किसी को भी दूसरे का काम करने की ज़रूरत नहीं।",
    },
  },
  "leo-libra": {
    en: {
      score: 5,
      strengths:
        "Leo brings warmth and Libra brings grace — both of you love beauty, company and being appreciated. Leo admires Libra's fairness, Libra admires Leo's generous heart, and together you make life feel like a celebration.",
      watchOut:
        "Both of you love harmony, so hard truths can go unsaid for too long. Leo wants clear praise and Libra wants to please, so Libra can agree just to keep the peace while Leo misses the real opinion.",
      guidance:
        "Say the honest thing kindly — Libra, name what you truly want; Leo, listen without taking it as criticism. One honest talk a week keeps this warm pair honest too.",
    },
    hi: {
      score: 5,
      strengths:
        "सिंह गर्मजोशी लाता है और तुला गरिमा — आप दोनों को सुंदरता, कंपनी और सराहा जाना पसंद है। सिंह तुला की निष्पक्षता की कद्र करता है, तुला सिंह के उदार दिल की, और साथ में आप जीवन को जश्न जैसा बना देते हैं।",
      watchOut:
        "आप दोनों को सामंजस्य पसंद है, इसलिए मुश्किल सच लंबे समय तक बिना कहे रह सकते हैं। सिंह को साफ तारीफ़ चाहिए और तुला खुश करना चाहता है, इसलिए तुला शांति बनाए रखने के लिए हाँ कह सकता है जबकि सिंह असली राय नहीं सुन पाता।",
      guidance:
        "ईमानदार बात दयालुता से कहें — तुला, जो सच में चाहते हैं उसका नाम लें; सिंह, उसे आलोचना समझे बिना सुनें। हफ्ते में एक ईमानदार बातचीत इस गर्म जोड़ी को ईमानदार भी रखती है।",
    },
  },
  "leo-scorpio": {
    en: {
      score: 2,
      strengths:
        "Leo brings warmth and light, Scorpio brings depth and loyalty — both of you love fully and commit completely. Leo admires Scorpio's focus, and Scorpio admires Leo's generous courage.",
      watchOut:
        "Both of you are strong-willed and neither likes to yield, so a small disagreement can become a contest of pride. Scorpio's silence can feel like distance to Leo, and Leo's need for attention can feel like pressure to Scorpio.",
      guidance:
        "Never compete with each other — compete with the problem, side by side. When Scorpio goes quiet, give space and ask once gently; when Leo needs warmth, Scorpio can say one honest, kind sentence.",
    },
    hi: {
      score: 2,
      strengths:
        "सिंह गर्मजोशी और रोशनी लाता है, वृश्चिक गहराई और वफ़ादारी — आप दोनों पूरी तरह प्यार करते हैं और पूरी तरह वचन देते हैं। सिंह वृश्चिक की एकाग्रता की कद्र करता है, और वृश्चिक सिंह के उदार साहस की।",
      watchOut:
        "आप दोनों मज़बूत इच्छा वाले हैं और कोई भी झुकना पसंद नहीं करता, इसलिए छोटी असहमति गर्व का मुकाबला बन सकती है। वृश्चिक की खामोशी सिंह को दूरी लग सकती है, और सिंह की ध्यान की चाह वृश्चिक को दबाव लग सकती है।",
      guidance:
        "एक-दूसरे से कभी मुकाबला न करें — समस्या से मुकाबला करें, साथ-साथ। जब वृश्चिक शांत हो जाए, तो जगह दें और एक बार धीरे से पूछें; जब सिंह को गर्मजोशी चाहिए, तो वृश्चिक एक ईमानदार, दयालु वाक्य कह सकता है।",
    },
  },
  "leo-sagittarius": {
    en: {
      score: 5,
      strengths:
        "Two fire signs with the same big heart — Leo brings warmth and Sagittarius brings hope. You laugh easily, forgive fast, and cheer each other on; adventure and generosity come naturally to you both.",
      watchOut:
        "Both of you promise big and spend big, so plans can outrun the budget. Neither of you loves the small details, and praise can become expected instead of noticed.",
      guidance:
        "Write down the practical half of every big plan — money, dates, who does what — and the fun half will shine. Notice the small kindnesses out loud; this pair runs on appreciation, and it needs to be said.",
    },
    hi: {
      score: 5,
      strengths:
        "दो अग्नि राशियाँ जिनका दिल एक जैसा बड़ा है — सिंह गर्मजोशी लाता है और धनु उम्मीद। आप आसानी से हँसते हैं, जल्दी माफ करते हैं, और एक-दूसरे को प्रोत्साहित करते हैं; रोमांच और उदारता आप दोनों को अपने आप आती है।",
      watchOut:
        "आप दोनों बड़े वादे करते हैं और बड़ा खर्च करते हैं, इसलिए योजनाएँ बजट से आगे निकल सकती हैं। किसी को भी छोटी बारीकियाँ पसंद नहीं, और तारीफ़ अपेक्षित हो सकती है, देखी हुई नहीं।",
      guidance:
        "हर बड़ी योजना का व्यावहारिक आधा हिस्सा लिख लें — पैसा, तारीखें, कौन क्या करेगा — और मज़ेदार आधा चमक उठेगा। छोटी दयालुताओं को ज़ोर से देखें; यह जोड़ी सराहना पर चलती है, और उसे कहना ज़रूरी है।",
    },
  },
  "leo-capricorn": {
    en: {
      score: 3,
      strengths:
        "Leo brings warmth and Capricorn brings structure — Leo inspires the dream, Capricorn builds it step by step. Leo admires Capricorn's patience, and Capricorn admires Leo's generous courage.",
      watchOut:
        "Leo wants appreciation now and Capricorn shows love through work, so Leo can feel unpraised while Capricorn feels unappreciated. Capricorn's caution can feel like doubt to Leo, and Leo's bold spending can worry practical Capricorn.",
      guidance:
        "Trade in each other's language — Capricorn says one warm word a day, Leo notices one practical effort a day. Agree on money together, in writing, so Leo's generosity and Capricorn's caution both have a place.",
    },
    hi: {
      score: 3,
      strengths:
        "सिंह गर्मजोशी लाता है और मकर संरचना — सिंह सपने को प्रेरित करता है, मकर उसे कदम-दर-कदम बनाता है। सिंह मकर के धैर्य की कद्र करता है, और मकर सिंह के उदार साहस की।",
      watchOut:
        "सिंह को अभी सराहना चाहिए और मकर प्यार काम से दिखाता है, इसलिए सिंह को बिना तारीफ़ और मकर को बिना कद्र लग सकता है। मकर की सावधानी सिंह को शक लग सकती है, और सिंह का साहसी खर्च व्यावहारिक मकर को चिंता में डाल सकता है।",
      guidance:
        "एक-दूसरे की भाषा में लेन-देन करें — मकर रोज़ एक गर्म शब्द कहे, सिंह रोज़ एक व्यावहारिक मेहनत को देखे। पैसे पर साथ सहमत हों, लिखकर, ताकि सिंह की उदारता और मकर की सावधानी दोनों को जगह मिले।",
    },
  },
  "leo-aquarius": {
    en: {
      score: 4,
      strengths:
        "Opposite signs that spark each other — Leo brings warmth and heart, Aquarius brings ideas and vision. Leo admires Aquarius' originality, Aquarius admires Leo's courage, and together you are both generous and forward-looking.",
      watchOut:
        "Leo wants warmth and attention, Aquarius wants freedom and ideas, so closeness can feel uneven. Aquarius can seem distant when thinking, and Leo's need for praise can feel like pressure to Aquarius.",
      guidance:
        "Give Leo one sincere compliment a day and Aquarius one free hour a day — both are small, and both keep this pair happy. Share one idea a week that you build together, so Aquarius' vision and Leo's heart meet in something real.",
    },
    hi: {
      score: 4,
      strengths:
        "आमने-सामने की राशियाँ जो एक-दूसरे को जगाती हैं — सिंह गर्मजोशी और दिल लाता है, कुंभ विचार और दूरदृष्टि। सिंह कुंभ की मौलिकता की कद्र करता है, कुंभ सिंह के साहस की, और साथ में आप उदार भी हैं और आगे देखने वाले भी।",
      watchOut:
        "सिंह को गर्मजोशी और ध्यान चाहिए, कुंभ को आज़ादी और विचार, इसलिए नज़दीकी असमान लग सकती है। कुंभ सोचते हुए दूर लग सकता है, और सिंह की तारीफ़ की चाह कुंभ को दबाव लग सकती है।",
      guidance:
        "सिंह को रोज़ एक सच्ची तारीफ़ दें और कुंभ को रोज़ एक मुफ्त घंटा — दोनों छोटे हैं, और दोनों इस जोड़ी को खुश रखते हैं। हफ्ते में एक विचार साझा करें जिसे आप साथ बनाते हैं, ताकि कुंभ की दूरदृष्टि और सिंह का दिल किसी असली चीज़ में मिलें।",
    },
  },
  "leo-pisces": {
    en: {
      score: 3,
      strengths:
        "Leo brings warmth and Pisces brings gentle imagination — Leo makes Pisces feel celebrated, Pisces makes Leo feel deeply understood. You share generosity, creativity and a love of beauty.",
      watchOut:
        "Leo wants clear praise and Pisces speaks in feelings, so Leo can miss the quiet love Pisces shows. Pisces can agree just to keep the peace, and Leo's bold style can feel overwhelming to gentle Pisces.",
      guidance:
        "Slow down for one quiet conversation a day — Leo listens fully, Pisces says the feeling plainly. Leo can praise Pisces' imagination out loud, and Pisces can say one clear need a week; both keep this pair close.",
    },
    hi: {
      score: 3,
      strengths:
        "सिंह गर्मजोशी लाता है और मीन नरम कल्पना — सिंह मीन को सराहा हुआ महसूस कराता है, मीन सिंह को गहराई से समझा हुआ महसूस कराता है। आपमें उदारता, रचनात्मकता और सुंदरता का साझा प्रेम है।",
      watchOut:
        "सिंह को साफ तारीफ़ चाहिए और मीन भावनाओं में बोलता है, इसलिए सिंह मीन के शांत प्यार को नहीं देख पाता। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और सिंह की बोल्ड शैली नरम मीन को भारी लग सकती है।",
      guidance:
        "रोज़ एक शांत बातचीत के लिए धीरे हों — सिंह पूरी तरह सुने, मीन भावना सादे शब्दों में कहे। सिंह मीन की कल्पना की ज़ोर से तारीफ़ कर सकता है, और मीन हफ्ते में एक साफ ज़रूरत कह सकता है; दोनों इस जोड़ी को करीब रखते हैं।",
    },
  },
  "virgo-libra": {
    en: {
      score: 3,
      strengths:
        "Virgo brings care for detail and Libra brings fairness — Virgo makes things work, Libra makes things feel right. You share a love of order, beauty and doing things properly.",
      watchOut:
        "Both of you can hesitate — Virgo perfecting, Libra weighing — so decisions can take a long time. Virgo's corrections can feel like criticism to Libra, and Libra's wish to please can hide what they really want.",
      guidance:
        "Give decisions a kind deadline and decide together. When Virgo sees a flaw, fix it once and move on; when Libra wants harmony, say the real opinion gently — this pair is happiest when honest and calm meet.",
    },
    hi: {
      score: 3,
      strengths:
        "कन्या बारीकी की परवाह लाती है और तुला निष्पक्षता — कन्या चीज़ों को कामयाब बनाती है, तुला उन्हें सही महसूस कराती है। आपमें व्यवस्था, सुंदरता और चीज़ें ठीक से करने का साझा प्रेम है।",
      watchOut:
        "आप दोनों झिझक सकते हैं — कन्या निखारते हुए, तुला तौलते हुए — इसलिए फैसलों में लंबा समय लग सकता है। कन्या की सुधार वाली बातें तुला को आलोचना लग सकती हैं, और तुला की सबको खुश करने की चाह वह छिपा सकती है जो वह सच में चाहता है।",
      guidance:
        "फैसलों को दयालु समय-सीमा दें और साथ फैसला करें। जब कन्या खामी देखे, तो उसे एक बार ठीक करें और आगे बढ़ें; जब तुला को सामंजस्य चाहिए, तो असली राय धीरे से कहें — यह जोड़ी तब सबसे खुश होती है जब ईमानदारी और शांति मिलें।",
    },
  },
  "virgo-scorpio": {
    en: {
      score: 4,
      strengths:
        "Virgo brings practical care and Scorpio brings deep focus — Virgo notices what is needed, Scorpio sees it through. You share loyalty, honesty and a wish to do things properly, not just quickly.",
      watchOut:
        "Both of you can hold back feelings — Virgo analysing, Scorpio guarding — so trust can build slowly. Scorpio's intensity can feel heavy to Virgo, and Virgo's corrections can feel like doubt to Scorpio.",
      guidance:
        "Say one honest feeling a day, plainly — this pair trusts words that come early. Let Virgo own the practical details and Scorpio own the deep decisions; each of you is best at one, and that is enough.",
    },
    hi: {
      score: 4,
      strengths:
        "कन्या व्यावहारिक देखभाल लाती है और वृश्चिक गहरी एकाग्रता — कन्या देखती है क्या चाहिए, वृश्चिक उसे पूरा करता है। आपमें वफ़ादारी, ईमानदारी और चीज़ें ठीक से करने की साझा चाह है, सिर्फ तेज़ी से नहीं।",
      watchOut:
        "आप दोनों भावनाएँ रोके रख सकते हैं — कन्या विश्लेषण करते हुए, वृश्चिक संभालते हुए — इसलिए भरोसा धीरे बन सकता है। वृश्चिक की तीव्रता कन्या को भारी लग सकती है, और कन्या की सुधार वाली बातें वृश्चिक को शक लग सकती हैं।",
      guidance:
        "रोज़ एक ईमानदार भावना कहें, सादे शब्दों में — यह जोड़ी उन शब्दों पर भरोसा करती है जो जल्दी आते हैं। व्यावहारिक बारीकियाँ कन्या के पास रहने दें और गहरे फैसले वृश्चिक के पास; हर एक एक में सबसे अच्छा है, और उतना काफी है।",
    },
  },
  "virgo-sagittarius": {
    en: {
      score: 2,
      strengths:
        "Virgo brings careful planning and Sagittarius brings hope and big ideas — Virgo turns Sagittarius' dreams into steps, Sagittarius lifts Virgo out of worry. Virgo admires Sagittarius' honesty, and Sagittarius admires Virgo's reliability.",
      watchOut:
        "Virgo wants details and Sagittarius wants the big picture, so the same plan can feel too small to one and too vague to the other. Sagittarius' blunt words can sting careful Virgo, and Virgo's corrections can feel like rain on Sagittarius' parade.",
      guidance:
        "Divide the plan — Sagittarius names the destination, Virgo maps the first three steps, and neither criticises the other's half. Soften blunt words with kindness, and receive corrections as care for the shared goal.",
    },
    hi: {
      score: 2,
      strengths:
        "कन्या सावधानी भरी योजना लाती है और धनु उम्मीद व बड़े विचार — कन्या धनु के सपनों को कदमों में बदलती है, धनु कन्या को चिंता से बाहर निकालता है। कन्या धनु की ईमानदारी की कद्र करती है, और धनु कन्या की भरोसेमंदता की।",
      watchOut:
        "कन्या को बारीकियाँ चाहिए और धनु को बड़ी तस्वीर, इसलिए एक ही योजना एक को बहुत छोटी और दूसरे को बहुत अस्पष्ट लग सकती है। धनु के सीधे शब्द सावधानी भरी कन्या को चोट पहुँचा सकते हैं, और कन्या की सुधार वाली बातें धनु के उत्साह पर पानी फेर सकती हैं।",
      guidance:
        "योजना बाँटें — धनु मंज़िल बताए, कन्या पहले तीन कदम बनाए, और कोई दूसरे के आधे हिस्से की आलोचना न करे। सीधे शब्दों को दयालुता से नरम करें, और सुधार वाली बातों को साझा लक्ष्य की परवाह समझकर लें।",
    },
  },
  "virgo-capricorn": {
    en: {
      score: 5,
      strengths:
        "Two earth signs who build slowly and well — Virgo brings craft and Capricorn brings patience. You keep promises, respect each other's work, and trust grows from the simple fact that the job always gets done.",
      watchOut:
        "Both of you can work without resting and worry without saying so. Feelings can go unspoken for weeks, and the relationship can start to feel like a well-run office.",
      guidance:
        "Protect one evening a week for rest and each other — no work, no fixing, just a shared meal. Say one warm thing a day; this pair shows love through work, but words still keep it warm.",
    },
    hi: {
      score: 5,
      strengths:
        "दो पृथ्वी राशियाँ जो धीरे और अच्छी तरह बनाती हैं — कन्या हुनर लाती है और मकर धैर्य। आप वादे निभाते हैं, एक-दूसरे के काम का सम्मान करते हैं, और भरोसा इस साधारण सच से बढ़ता है कि काम हमेशा पूरा होता है।",
      watchOut:
        "आप दोनों बिना आराम के काम कर सकते हैं और बिना कहे चिंता कर सकते हैं। भावनाएँ हफ्तों तक बिना कहे रह सकती हैं, और रिश्ता अच्छी तरह चलने वाले दफ्तर जैसा लगने लग सकता है।",
      guidance:
        "हफ्ते में एक शाम आराम और एक-दूसरे के लिए बचाएँ — काम नहीं, ठीक करना नहीं, बस साझा खाना। रोज़ एक गर्म बात कहें; यह जोड़ी प्यार काम से दिखाती है, पर शब्द उसे गर्म रखते हैं।",
    },
  },
  "virgo-aquarius": {
    en: {
      score: 2,
      strengths:
        "Virgo brings practical care and Aquarius brings original ideas — Virgo gives Aquarius' visions a workable shape, Aquarius gives Virgo fresh ways to think. Virgo admires Aquarius' fairness, and Aquarius admires Virgo's reliability.",
      watchOut:
        "Virgo wants order and Aquarius wants freedom, so the same day can feel tidy to one and dull to the other. Aquarius can seem distant when thinking, and Virgo's corrections can feel like rules to Aquarius.",
      guidance:
        "Agree on the few things that stay fixed — money, promises, home — and let the rest stay open. When Aquarius shares an idea, Virgo can listen first and improve second; when Virgo needs order, Aquarius can keep one routine steady.",
    },
    hi: {
      score: 2,
      strengths:
        "कन्या व्यावहारिक देखभाल लाती है और कुंभ मौलिक विचार — कन्या कुंभ के सपनों को कामयाब आकार देती है, कुंभ कन्या को सोचने के ताज़ा तरीके देता है। कन्या कुंभ की निष्पक्षता की कद्र करती है, और कुंभ कन्या की भरोसेमंदता की।",
      watchOut:
        "कन्या को व्यवस्था चाहिए और कुंभ को आज़ादी, इसलिए एक ही दिन एक को साफ-सुथरा और दूसरे को उबाऊ लग सकता है। कुंभ सोचते हुए दूर लग सकता है, और कन्या की सुधार वाली बातें कुंभ को नियम लग सकती हैं।",
      guidance:
        "उन कुछ चीज़ों पर सहमत हों जो तय रहेंगी — पैसा, वादे, घर — और बाकी सब खुला रहने दें। जब कुंभ विचार साझा करे, तो कन्या पहले सुने और बाद में सुधारे; जब कन्या को व्यवस्था चाहिए, तो कुंभ एक दिनचर्या स्थिर रखे।",
    },
  },
  "virgo-pisces": {
    en: {
      score: 4,
      strengths:
        "Opposite signs that complete each other — Virgo brings practical care and Pisces brings imagination and feeling. Virgo grounds Pisces' dreams, Pisces softens Virgo's worry, and together you look after both the details and the heart.",
      watchOut:
        "Virgo speaks in facts and Pisces speaks in feelings, so the same talk can miss in both directions. Pisces can agree just to keep the peace, and Virgo's corrections can feel harsh to gentle Pisces.",
      guidance:
        "Listen for the feeling behind the facts, and the facts behind the feeling — each of you holds half the answer. One quiet evening a week, with no fixing and no rush, lets Pisces speak slowly and Virgo listen fully.",
    },
    hi: {
      score: 4,
      strengths:
        "आमने-सामने की राशियाँ जो एक-दूसरे को पूरा करती हैं — कन्या व्यावहारिक देखभाल लाती है और मीन कल्पना व भावना। कन्या मीन के सपनों को ज़मीन देती है, मीन कन्या की चिंता को नरम करता है, और साथ में आप बारीकियों और दिल दोनों की देखभाल करते हैं।",
      watchOut:
        "कन्या तथ्यों में बोलती है और मीन भावनाओं में, इसलिए एक ही बातचीत दोनों दिशाओं में चूक सकती है। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और कन्या की सुधार वाली बातें नरम मीन को कठोर लग सकती हैं।",
      guidance:
        "तथ्यों के पीछे की भावना सुनें, और भावना के पीछे के तथ्य — हर एक के पास आधा जवाब है। हफ्ते में एक शांत शाम, बिना ठीक किए और बिना जल्दबाज़ी के, मीन को धीरे बोलने और कन्या को पूरी तरह सुनने देती है।",
    },
  },
  "libra-scorpio": {
    en: {
      score: 3,
      strengths:
        "Libra brings fairness and grace, Scorpio brings depth and loyalty — Libra softens Scorpio's intensity, Scorpio gives Libra's harmony real weight. You share a love of beauty, honesty and commitment.",
      watchOut:
        "Libra avoids hard talks to keep the peace, while Scorpio needs the honest talk to feel safe — so silence can grow between you. Scorpio's intensity can feel heavy to Libra, and Libra's wish to please can feel unclear to Scorpio.",
      guidance:
        "Have one honest talk a week, kindly and early — Scorpio trusts words that come soon, Libra trusts words that come gently. When you disagree, Libra names the fair middle and Scorpio names the honest feeling; together they usually solve it.",
    },
    hi: {
      score: 3,
      strengths:
        "तुला निष्पक्षता और गरिमा लाती है, वृश्चिक गहराई और वफ़ादारी — तुला वृश्चिक की तीव्रता को नरम करती है, वृश्चिक तुला के सामंजस्य को असली वज़न देता है। आपमें सुंदरता, ईमानदारी और वचन की साझा चाह है।",
      watchOut:
        "तुला शांति बनाए रखने के लिए मुश्किल बातचीत से बचता है, जबकि वृश्चिक को सुरक्षित महसूस करने के लिए ईमानदार बातचीत चाहिए — इसलिए खामोशी आप दोनों के बीच बढ़ सकती है। वृश्चिक की तीव्रता तुला को भारी लग सकती है, और तुला की सबको खुश करने की चाह वृश्चिक को अस्पष्ट लग सकती है।",
      guidance:
        "हफ्ते में एक ईमानदार बातचीत करें, दयालुता से और जल्दी — वृश्चिक उन शब्दों पर भरोसा करता है जो जल्दी आते हैं, तुला उन पर जो धीरे से आते हैं। जब असहमति हो, तो तुला निष्पक्ष बीच का रास्ता बताए और वृश्चिक ईमानदार भावना; साथ में वे आमतौर पर हल कर लेते हैं।",
    },
  },
  "libra-sagittarius": {
    en: {
      score: 4,
      strengths:
        "Libra brings fairness and Sagittarius brings hope — both of you love ideas, people and a good conversation. Libra admires Sagittarius' honesty, and Sagittarius admires Libra's grace; together you make friends easily and keep them.",
      watchOut:
        "Both of you love starting and neither loves finishing, so plans can stay as pleasant talk. Sagittarius' bluntness can sting Libra, and Libra's wish to please can hide the real opinion Sagittarius wants to hear.",
      guidance:
        "End every big talk with one small decision and a date. Say the honest thing kindly — Sagittarius can soften the words, Libra can say what they truly want; this pair is happiest when truth and grace meet.",
    },
    hi: {
      score: 4,
      strengths:
        "तुला निष्पक्षता लाती है और धनु उम्मीद — आप दोनों को विचार, लोग और अच्छी बातचीत पसंद है। तुला धनु की ईमानदारी की कद्र करता है, और धनु तुला की गरिमा की; साथ में आप आसानी से दोस्त बनाते हैं और उन्हें बनाए रखते हैं।",
      watchOut:
        "आप दोनों को शुरू करना पसंद है और किसी को भी पूरा करना पसंद नहीं, इसलिए योजनाएँ सुखद बातचीत ही रह सकती हैं। धनु की स्पष्टता तुला को चोट पहुँचा सकती है, और तुला की सबको खुश करने की चाह वह असली राय छिपा सकती है जो धनु सुनना चाहता है।",
      guidance:
        "हर बड़ी बातचीत का अंत एक छोटे फैसले और उसकी तारीख से करें। ईमानदार बात दयालुता से कहें — धनु शब्द नरम कर सकता है, तुला जो सच में चाहता है वह कह सकता है; यह जोड़ी तब सबसे खुश होती है जब सच और गरिमा मिलें।",
    },
  },
  "libra-capricorn": {
    en: {
      score: 3,
      strengths:
        "Libra brings fairness and Capricorn brings structure — Libra makes sure both sides feel heard, Capricorn makes sure the plan actually happens. You share patience, good taste and a wish to build something lasting.",
      watchOut:
        "Both of you can be slow to decide — Libra weighing, Capricorn checking — so plans can drift. Capricorn's seriousness can feel cold to Libra, and Libra's wish to please everyone can feel unclear to Capricorn.",
      guidance:
        "Decide together, out loud, with a gentle deadline — Libra names the fair middle, Capricorn names the first step. One beautiful shared evening a week reminds you both why the slow building is worth it.",
    },
    hi: {
      score: 3,
      strengths:
        "तुला निष्पक्षता लाती है और मकर संरचना — तुला ध्यान रखता है कि दोनों पक्षों को सुना हुआ लगे, मकर ध्यान रखता है कि योजना सच में हो। आपमें धैर्य, अच्छी पसंद और कुछ टिकाऊ बनाने की साझा चाह है।",
      watchOut:
        "आप दोनों फैसले लेने में धीरे हो सकते हैं — तुला तौलते हुए, मकर जाँचते हुए — इसलिए योजनाएँ भटक सकती हैं। मकर की गंभीरता तुला को ठंडी लग सकती है, और तुला की सबको खुश करने की चाह मकर को अस्पष्ट लग सकती है।",
      guidance:
        "साथ फैसला करें, ज़ोर से, नरम समय-सीमा के साथ — तुला निष्पक्ष बीच का रास्ता बताए, मकर पहला कदम। हफ्ते में एक सुंदर साझा शाम आप दोनों को याद दिलाती है कि धीरे बनाना क्यों सही है।",
    },
  },
  "libra-aquarius": {
    en: {
      score: 5,
      strengths:
        "Two air signs who think in the same language — Libra brings fairness and Aquarius brings original ideas. Conversation flows easily, friendship comes first, and you both love people, ideas and freedom.",
      watchOut:
        "Both of you live in ideas, so feelings can go unspoken and practical details can be forgotten. Aquarius can drift into big plans while Libra waits for a decision, and neither of you loves the small chores.",
      guidance:
        "Share one real feeling a day, not just ideas — this pair forgets that feelings need words too. Write down the practical half of every plan together, and split the small chores fairly; fairness is what Libra loves most.",
    },
    hi: {
      score: 5,
      strengths:
        "दो वायु राशियाँ जो एक ही भाषा में सोचती हैं — तुला निष्पक्षता लाता है और कुंभ मौलिक विचार। बातचीत आसानी से बहती है, दोस्ती पहले आती है, और आप दोनों को लोग, विचार और आज़ादी पसंद है।",
      watchOut:
        "आप दोनों विचारों में रहते हैं, इसलिए भावनाएँ बिना कहे रह सकती हैं और व्यावहारिक बारीकियाँ भूल सकती हैं। कुंभ बड़ी योजनाओं में खो सकता है जबकि तुला फैसले का इंतज़ार करता है, और किसी को भी छोटे काम पसंद नहीं।",
      guidance:
        "रोज़ एक असली भावना साझा करें, सिर्फ विचार नहीं — यह जोड़ी भूल जाती है कि भावनाओं को भी शब्द चाहिए। हर योजना का व्यावहारिक आधा हिस्सा साथ लिख लें, और छोटे काम निष्पक्षता से बाँटें; निष्पक्षता ही वह है जो तुला को सबसे ज़्यादा पसंद है।",
    },
  },
  "libra-pisces": {
    en: {
      score: 4,
      strengths:
        "Libra brings grace and Pisces brings gentle imagination — both of you love beauty, kindness and peace. Libra admires Pisces' empathy, Pisces admires Libra's fairness, and together you make a soft, caring home.",
      watchOut:
        "Both of you avoid hard talks to keep the peace, so small issues can drift unspoken. Pisces can agree just to be kind, and Libra can weigh options so long that Pisces feels unheard.",
      guidance:
        "Have one honest talk a week, gently and early — peace kept by silence does not last. When Pisces says the feeling plainly and Libra names the fair next step, this pair solves things kindly and well.",
    },
    hi: {
      score: 4,
      strengths:
        "तुला गरिमा लाता है और मीन नरम कल्पना — आप दोनों को सुंदरता, दयालुता और शांति पसंद है। तुला मीन की सहानुभूति की कद्र करता है, मीन तुला की निष्पक्षता की, और साथ में आप नरम, देखभाल भरा घर बनाते हैं।",
      watchOut:
        "आप दोनों शांति बनाए रखने के लिए मुश्किल बातचीत से बचते हैं, इसलिए छोटी बातें बिना कहे भटक सकती हैं। मीन दयालुता के लिए हाँ कह सकता है, और तुला विकल्पों को इतनी देर तौल सकता है कि मीन को अनसुना लगे।",
      guidance:
        "हफ्ते में एक ईमानदार बातचीत करें, धीरे से और जल्दी — खामोशी से बनाई गई शांति नहीं टिकती। जब मीन भावना सादे शब्दों में कहे और तुला निष्पक्ष अगला कदम बताए, तो यह जोड़ी दयालुता से और अच्छी तरह हल कर लेती है।",
    },
  },
  "scorpio-sagittarius": {
    en: {
      score: 3,
      strengths:
        "Scorpio brings depth and Sagittarius brings hope — Scorpio gives Sagittarius' adventures meaning, Sagittarius lifts Scorpio out of heaviness. You share honesty, courage and a wish to live fully.",
      watchOut:
        "Scorpio wants depth and commitment, Sagittarius wants freedom and variety, so closeness can feel uneven. Sagittarius' blunt words can wound Scorpio, who feels things deeply, and Scorpio's intensity can feel heavy to Sagittarius.",
      guidance:
        "Give Sagittarius room to roam and Scorpio a clear return — a time, a call, a plan. When Scorpio needs honesty, say it plainly; when Sagittarius needs air, give it kindly; both are small kindnesses that keep this pair together.",
    },
    hi: {
      score: 3,
      strengths:
        "वृश्चिक गहराई लाता है और धनु उम्मीद — वृश्चिक धनु के रोमांच को अर्थ देता है, धनु वृश्चिक को भारीपन से बाहर निकालता है। आपमें ईमानदारी, साहस और पूरी तरह जीने की साझा चाह है।",
      watchOut:
        "वृश्चिक को गहराई और वचन चाहिए, धनु को आज़ादी और विविधता, इसलिए नज़दीकी असमान लग सकती है। धनु के सीधे शब्द वृश्चिक को चोट पहुँचा सकते हैं, जो चीज़ों को गहराई से महसूस करता है, और वृश्चिक की तीव्रता धनु को भारी लग सकती है।",
      guidance:
        "धनु को घूमने की जगह दें और वृश्चिक को साफ वापसी — एक समय, एक कॉल, एक योजना। जब वृश्चिक को ईमानदारी चाहिए, तो सादे शब्दों में कहें; जब धनु को हवा चाहिए, तो दयालुता से दें; दोनों छोटी दयालुताएँ हैं जो इस जोड़ी को साथ रखती हैं।",
    },
  },
  "scorpio-capricorn": {
    en: {
      score: 4,
      strengths:
        "Scorpio brings depth and Capricorn brings patience — both of you commit fully and keep your word. Scorpio admires Capricorn's steady ambition, Capricorn admires Scorpio's loyal focus, and together you build slowly and surely.",
      watchOut:
        "Both of you can hold back feelings — Scorpio guarding, Capricorn working — so warmth can go unspoken for weeks. Scorpio's intensity can feel heavy to Capricorn, and Capricorn's focus on work can feel distant to Scorpio.",
      guidance:
        "Say one warm thing a day, plainly — this pair shows love through loyalty, but words still matter. Protect one evening a week for rest together, with no work talk; that is where this pair reconnects.",
    },
    hi: {
      score: 4,
      strengths:
        "वृश्चिक गहराई लाता है और मकर धैर्य — आप दोनों पूरी तरह वचन देते हैं और अपना वचन निभाते हैं। वृश्चिक मकर की स्थिर महत्वाकांक्षा की कद्र करता है, मकर वृश्चिक की वफ़ादार एकाग्रता की, और साथ में आप धीरे और पक्का बनाते हैं।",
      watchOut:
        "आप दोनों भावनाएँ रोके रख सकते हैं — वृश्चिक संभालते हुए, मकर काम करते हुए — इसलिए गर्मजोशी हफ्तों तक बिना कहे रह सकती है। वृश्चिक की तीव्रता मकर को भारी लग सकती है, और मकर का काम पर ध्यान वृश्चिक को दूर लग सकता है।",
      guidance:
        "रोज़ एक गर्म बात कहें, सादे शब्दों में — यह जोड़ी प्यार वफ़ादारी से दिखाती है, पर शब्द भी मायने रखते हैं। हफ्ते में एक शाम साथ आराम के लिए बचाएँ, बिना काम की बात के; वहीं यह जोड़ी फिर से जुड़ती है।",
    },
  },
  "scorpio-aquarius": {
    en: {
      score: 3,
      strengths:
        "Scorpio brings depth and Aquarius brings original ideas — Scorpio gives Aquarius' visions real weight, Aquarius gives Scorpio a wider view. You share honesty, independence and a wish to be true to yourselves.",
      watchOut:
        "Scorpio wants closeness and Aquarius wants freedom, so affection can feel uneven. Aquarius can seem distant when thinking, and Scorpio's intensity can feel like pressure to Aquarius.",
      guidance:
        "Agree on closeness in advance — one shared meal a day, one honest talk a week — and let the rest breathe. When Aquarius needs space, give it kindly; when Scorpio needs honesty, say it plainly; both keep this pair steady.",
    },
    hi: {
      score: 3,
      strengths:
        "वृश्चिक गहराई लाता है और कुंभ मौलिक विचार — वृश्चिक कुंभ के सपनों को असली वज़न देता है, कुंभ वृश्चिक को बड़ा नज़रिया देता है। आपमें ईमानदारी, स्वतंत्रता और खुद के प्रति सच्चा रहने की साझा चाह है।",
      watchOut:
        "वृश्चिक को नज़दीकी चाहिए और कुंभ को आज़ादी, इसलिए स्नेह असमान लग सकता है। कुंभ सोचते हुए दूर लग सकता है, और वृश्चिक की तीव्रता कुंभ को दबाव लग सकती है।",
      guidance:
        "नज़दीकी पहले से तय करें — रोज़ एक साझा खाना, हफ्ते में एक ईमानदार बातचीत — और बाकी को साँस लेने दें। जब कुंभ को जगह चाहिए, तो दयालुता से दें; जब वृश्चिक को ईमानदारी चाहिए, तो सादे शब्दों में कहें; दोनों इस जोड़ी को स्थिर रखते हैं।",
    },
  },
  "scorpio-pisces": {
    en: {
      score: 4,
      strengths:
        "Two water signs who feel deeply and love loyally — Scorpio brings focus and Pisces brings imagination. You understand each other without many words, protect each other fiercely, and share a deep, quiet trust.",
      watchOut:
        "Both of you feel everything strongly, so a hard day for one becomes a hard day for both. Scorpio can hold back while Pisces needs reassurance, and Pisces can drift while Scorpio needs a clear answer.",
      guidance:
        "Say the feeling the same day, gently — this pair heals fast when words come early. Protect one hour a day for yourselves, apart, so you bring calm back to each other instead of shared worry.",
    },
    hi: {
      score: 4,
      strengths:
        "दो जल राशियाँ जो गहराई से महसूस करती हैं और वफ़ादारी से प्यार करती हैं — वृश्चिक एकाग्रता लाता है और मीन कल्पना। आप बिना ज़्यादा शब्दों के एक-दूसरे को समझते हैं, एक-दूसरे की ज़ोरदार रक्षा करते हैं, और गहरा, शांत भरोसा साझा करते हैं।",
      watchOut:
        "आप दोनों हर चीज़ को गहराई से महसूस करते हैं, इसलिए एक का मुश्किल दिन दोनों का मुश्किल दिन बन जाता है। वृश्चिक पीछे हट सकता है जबकि मीन को भरोसा चाहिए, और मीन भटक सकता है जबकि वृश्चिक को साफ जवाब चाहिए।",
      guidance:
        "भावना उसी दिन कहें, धीरे से — यह जोड़ी तेज़ी से ठीक हो जाती है जब शब्द जल्दी आते हैं। रोज़ अपने लिए एक घंटा बचाएँ, अलग-अलग, ताकि आप एक-दूसरे के पास साझा चिंता के बजाय सुकून लेकर लौटें।",
    },
  },
  "sagittarius-capricorn": {
    en: {
      score: 3,
      strengths:
        "Sagittarius brings hope and Capricorn brings structure — Sagittarius dreams the goal, Capricorn builds the road to it. Sagittarius admires Capricorn's patience, and Capricorn admires Sagittarius' honest optimism.",
      watchOut:
        "Sagittarius wants freedom and Capricorn wants a plan, so the same week can feel exciting to one and slow to the other. Capricorn's caution can feel like doubt to Sagittarius, and Sagittarius' big promises can worry practical Capricorn.",
      guidance:
        "Divide the dream — Sagittarius names the destination, Capricorn maps the first three steps, and neither criticises the other's half. One honest money talk a month keeps this pair's biggest arguments small.",
    },
    hi: {
      score: 3,
      strengths:
        "धनु उम्मीद लाता है और मकर संरचना — धनु लक्ष्य का सपना देखता है, मकर उस तक सड़क बनाता है। धनु मकर के धैर्य की कद्र करता है, और मकर धनु के ईमानदार आशावाद की।",
      watchOut:
        "धनु को आज़ादी चाहिए और मकर को योजना, इसलिए एक ही हफ्ता एक को रोमांचक और दूसरे को धीमा लग सकता है। मकर की सावधानी धनु को शक लग सकती है, और धनु के बड़े वादे व्यावहारिक मकर को चिंता में डाल सकते हैं।",
      guidance:
        "सपना बाँटें — धनु मंज़िल बताए, मकर पहले तीन कदम बनाए, और कोई दूसरे के आधे हिस्से की आलोचना न करे। महीने में एक ईमानदार पैसे की बातचीत इस जोड़ी के सबसे बड़े झगड़ों को छोटा रखती है।",
    },
  },
  "sagittarius-aquarius": {
    en: {
      score: 5,
      strengths:
        "Two signs who love freedom, ideas and honesty — Sagittarius brings hope and Aquarius brings original thinking. You never run out of things to discuss, respect each other's independence, and laugh at the same things.",
      watchOut:
        "Both of you live in ideas and plans, so feelings can go unspoken and practical details can be forgotten. Aquarius can drift into big visions while Sagittarius wants to act now, and neither of you loves the small chores.",
      guidance:
        "Share one real feeling a day, not just ideas — this pair forgets that feelings need words too. Write down the practical half of every adventure together, so the big plans actually happen.",
    },
    hi: {
      score: 5,
      strengths:
        "दो राशियाँ जिन्हें आज़ादी, विचार और ईमानदारी पसंद है — धनु उम्मीद लाता है और कुंभ मौलिक सोच। आपके पास चर्चा के लिए चीज़ें कभी खत्म नहीं होतीं, आप एक-दूसरे की स्वतंत्रता का सम्मान करते हैं, और एक ही बातों पर हँसते हैं।",
      watchOut:
        "आप दोनों विचारों और योजनाओं में रहते हैं, इसलिए भावनाएँ बिना कहे रह सकती हैं और व्यावहारिक बारीकियाँ भूल सकती हैं। कुंभ बड़े सपनों में खो सकता है जबकि धनु को अभी काम करना है, और किसी को भी छोटे काम पसंद नहीं।",
      guidance:
        "रोज़ एक असली भावना साझा करें, सिर्फ विचार नहीं — यह जोड़ी भूल जाती है कि भावनाओं को भी शब्द चाहिए। हर रोमांच का व्यावहारिक आधा हिस्सा साथ लिख लें, ताकि बड़ी योजनाएँ सच में हों।",
    },
  },
  "sagittarius-pisces": {
    en: {
      score: 3,
      strengths:
        "Sagittarius brings hope and Pisces brings gentle imagination — Sagittarius gives Pisces' dreams a direction, Pisces gives Sagittarius' adventures a deeper feeling. You share kindness, curiosity and a love of stories.",
      watchOut:
        "Sagittarius is blunt and Pisces is delicate, so an honest sentence can wound more than Sagittarius meant. Pisces can agree just to keep the peace, and Sagittarius' love of freedom can feel like distance to Pisces.",
      guidance:
        "Soften the delivery, not the truth — Sagittarius can say the honest thing kindly, and Pisces can practise one clear no a week. One quiet evening together each week, with no rush, keeps this pair close.",
    },
    hi: {
      score: 3,
      strengths:
        "धनु उम्मीद लाता है और मीन नरम कल्पना — धनु मीन के सपनों को दिशा देता है, मीन धनु के रोमांच को गहरी भावना देता है। आपमें दयालुता, जिज्ञासा और कहानियों का साझा प्रेम है।",
      watchOut:
        "धनु सीधा है और मीन नाज़ुक, इसलिए ईमानदार वाक्य धनु के इरादे से ज़्यादा चोट पहुँचा सकता है। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और धनु की आज़ादी का प्रेम मीन को दूरी लग सकता है।",
      guidance:
        "लहज़ा नरम करें, सच नहीं — धनु ईमानदार बात दयालुता से कह सकता है, और मीन हफ्ते में एक बार साफ ना कहना सीख सकता है। हफ्ते में एक शांत शाम साथ, बिना जल्दबाज़ी के, इस जोड़ी को करीब रखती है।",
    },
  },
  "capricorn-aquarius": {
    en: {
      score: 3,
      strengths:
        "Both ruled by Saturn, you share patience and a serious respect for the future — Capricorn brings structure and Aquarius brings original ideas. Capricorn gives Aquarius' visions a workable shape, and Aquarius gives Capricorn fresh ways to think.",
      watchOut:
        "Capricorn wants routine and Aquarius wants freedom, so the same day can feel steady to one and dull to the other. Aquarius can seem distant when thinking, and Capricorn's caution can feel like rules to Aquarius.",
      guidance:
        "Agree on the few things that stay fixed — money, promises, home — and let the rest stay open. When Aquarius shares an idea, Capricorn can listen fully before judging; when Capricorn needs routine, Aquarius can keep one ritual steady.",
    },
    hi: {
      score: 3,
      strengths:
        "दोनों शनि के अधीन, आपमें धैर्य और भविष्य के प्रति गंभीर सम्मान साझा है — मकर संरचना लाता है और कुंभ मौलिक विचार। मकर कुंभ के सपनों को कामयाब आकार देता है, और कुंभ मकर को सोचने के ताज़ा तरीके देता है।",
      watchOut:
        "मकर को दिनचर्या चाहिए और कुंभ को आज़ादी, इसलिए एक ही दिन एक को स्थिर और दूसरे को उबाऊ लग सकता है। कुंभ सोचते हुए दूर लग सकता है, और मकर की सावधानी कुंभ को नियम लग सकती है।",
      guidance:
        "उन कुछ चीज़ों पर सहमत हों जो तय रहेंगी — पैसा, वादे, घर — और बाकी सब खुला रहने दें। जब कुंभ विचार साझा करे, तो मकर पहले पूरी तरह सुने, फिर आँके; जब मकर को दिनचर्या चाहिए, तो कुंभ एक रस्म स्थिर रखे।",
    },
  },
  "capricorn-pisces": {
    en: {
      score: 4,
      strengths:
        "Capricorn brings steady ground and Pisces brings gentle imagination — Capricorn makes Pisces feel safe, Pisces makes Capricorn feel inspired. You share loyalty, patience and a quiet wish to look after each other.",
      watchOut:
        "Capricorn speaks in plans and Pisces speaks in feelings, so the same talk can miss in both directions. Pisces can drift while Capricorn needs a clear answer, and Capricorn's focus on work can feel distant to Pisces.",
      guidance:
        "Translate for each other — Capricorn names the practical step, Pisces names the feeling behind it. Protect one evening a week for rest together, with no work talk; that is where this pair reconnects.",
    },
    hi: {
      score: 4,
      strengths:
        "मकर स्थिर ज़मीन लाता है और मीन नरम कल्पना — मकर मीन को सुरक्षित महसूस कराता है, मीन मकर को प्रेरित महसूस कराता है। आपमें वफ़ादारी, धैर्य और एक-दूसरे की देखभाल की शांत चाह साझा है।",
      watchOut:
        "मकर योजनाओं में बोलता है और मीन भावनाओं में, इसलिए एक ही बातचीत दोनों दिशाओं में चूक सकती है। मीन भटक सकता है जबकि मकर को साफ जवाब चाहिए, और मकर का काम पर ध्यान मीन को दूर लग सकता है।",
      guidance:
        "एक-दूसरे के लिए अनुवाद करें — मकर व्यावहारिक कदम बताए, मीन उसके पीछे की भावना। हफ्ते में एक शाम साथ आराम के लिए बचाएँ, बिना काम की बात के; वहीं यह जोड़ी फिर से जुड़ती है।",
    },
  },
  "aquarius-pisces": {
    en: {
      score: 3,
      strengths:
        "Aquarius brings original ideas and Pisces brings gentle imagination — Aquarius gives Pisces' dreams a bigger shape, Pisces gives Aquarius' ideas a warmer heart. You share kindness, curiosity and a love of helping others.",
      watchOut:
        "Aquarius lives in ideas and Pisces lives in feelings, so the same conversation can mean two different things. Pisces can agree just to keep the peace, and Aquarius can seem distant when thinking.",
      guidance:
        "Ask twice, kindly — once for the thought and once for the feeling. One quiet evening a week, with no rush and no phones, lets Pisces speak slowly and Aquarius listen fully.",
    },
    hi: {
      score: 3,
      strengths:
        "कुंभ मौलिक विचार लाता है और मीन नरम कल्पना — कुंभ मीन के सपनों को बड़ा आकार देता है, मीन कुंभ के विचारों को गर्म दिल देता है। आपमें दयालुता, जिज्ञासा और दूसरों की मदद का साझा प्रेम है।",
      watchOut:
        "कुंभ विचारों में रहता है और मीन भावनाओं में, इसलिए एक ही बातचीत के दो अलग मतलब हो सकते हैं। मीन शांति बनाए रखने के लिए हाँ कह सकता है, और कुंभ सोचते हुए दूर लग सकता है।",
      guidance:
        "दो बार पूछें, दयालुता से — एक बार विचार के लिए और एक बार भावना के लिए। हफ्ते में एक शांत शाम, बिना जल्दबाज़ी और बिना फोन के, मीन को धीरे बोलने और कुंभ को पूरी तरह सुनने देती है।",
    },
  },
  "aries-aries": {
    en: {
      score: 4,
      strengths:
        "Two Aries understand each other's fire without explaining it — both of you act fast, speak honestly and love a clear goal. You cheer each other's courage, and neither of you has to slow down to be understood.",
      watchOut:
        "Two strong wills in one room can turn a small choice into a contest, and neither of you loves to back down first. Blunt words fly fast between two Aries, and both can feel bruised before either apologises.",
      guidance:
        "Take turns deciding — one of you picks the plan, the other picks the celebration, and swap next time. Say the honest thing once, calmly, and let the other answer before either of you raises the stakes.",
    },
    hi: {
      score: 4,
      strengths:
        "दो मेष एक-दूसरे की आग को बिना समझाए समझते हैं — आप दोनों तेज़ काम करते हैं, ईमानदारी से बोलते हैं और साफ लक्ष्य पसंद करते हैं। आप एक-दूसरे के साहस को प्रोत्साहित करते हैं, और किसी को भी समझे जाने के लिए धीमा नहीं होना पड़ता।",
      watchOut:
        "एक कमरे में दो मज़बूत इच्छाएँ छोटी पसंद को भी मुकाबला बना सकती हैं, और कोई भी पहले पीछे हटना पसंद नहीं करता। दो मेष के बीच सीधे शब्द तेज़ी से उड़ते हैं, और माफ़ी माँगने से पहले दोनों को चोट लग सकती है।",
      guidance:
        "बारी-बारी से फैसला करें — एक योजना चुने, दूसरा जश्न चुने, और अगली बार अदला-बदली करें। ईमानदार बात एक बार, शांति से कहें, और दूसरे को जवाब देने दें, इससे पहले कि कोई भी बात बढ़ाए।",
    },
  },
  "taurus-taurus": {
    en: {
      score: 5,
      strengths:
        "Two Taurus build a calm, comfortable life together — both of you value loyalty, good food, rest and keeping promises. You understand each other's pace without explaining it, and trust grows quietly between you.",
      watchOut:
        "Two fixed signs can both dig in at once, so a small disagreement can last longer than it should. Neither of you loves change, so the same routine can slowly turn into a rut if nobody suggests something new.",
      guidance:
        "Keep one steady ritual together and one small new thing each month — a new walk, a new dish, a new place. When you disagree, name the practical question first; Taurus pairs solve things best with facts, not feelings.",
    },
    hi: {
      score: 5,
      strengths:
        "दो वृषभ साथ शांत, आरामदायक जीवन बनाते हैं — आप दोनों वफ़ादारी, अच्छा खाना, आराम और वादे निभाने को महत्व देते हैं। आप बिना समझाए एक-दूसरे की गति समझते हैं, और भरोसा चुपचाप बढ़ता है।",
      watchOut:
        "दो स्थिर राशियाँ एक साथ अड़ सकती हैं, इसलिए छोटी असहमति ज़रूरत से ज़्यादा लंबी चल सकती है। किसी को भी बदलाव पसंद नहीं, इसलिए एक ही दिनचर्या धीरे-धीरे जड़ हो सकती है अगर कोई कुछ नया न सुझाए।",
      guidance:
        "एक स्थिर रस्म साथ रखें और हर महीने एक छोटी नई चीज़ — नई सैर, नया व्यंजन, नई जगह। जब असहमति हो, तो पहले व्यावहारिक सवाल बताएँ; वृषभ जोड़ी भावनाओं से नहीं, तथ्यों से सबसे अच्छी तरह हल करती है।",
    },
  },
  "gemini-gemini": {
    en: {
      score: 4,
      strengths:
        "Two Geminis never run out of things to talk about — both of you are curious, quick and full of ideas. You laugh at the same jokes, learn the same new things, and keep each other's minds bright.",
      watchOut:
        "Two quick minds can both change plans at once, so nothing quite gets finished. Feelings can go unspoken while the conversation stays clever, and both of you can feel unheard underneath the talk.",
      guidance:
        "End every long talk with one small decision and a date for it. Share one real feeling a day, not just ideas — Gemini pairs stay close when words carry feelings too, not only thoughts.",
    },
    hi: {
      score: 4,
      strengths:
        "दो मिथुन के पास बात करने के लिए चीज़ें कभी खत्म नहीं होतीं — आप दोनों जिज्ञासु, तेज़ और विचारों से भरे हैं। आप एक ही मज़ाक पर हँसते हैं, एक ही नई चीज़ें सीखते हैं, और एक-दूसरे के दिमाग को चमकदार रखते हैं।",
      watchOut:
        "दो तेज़ दिमाग एक साथ योजनाएँ बदल सकते हैं, इसलिए कुछ भी ठीक से पूरा नहीं होता। बातचीत चतुर रहते हुए भावनाएँ बिना कहे रह सकती हैं, और बातों के नीचे दोनों को अनसुना लग सकता है।",
      guidance:
        "हर लंबी बातचीत का अंत एक छोटे फैसले और उसकी तारीख से करें। रोज़ एक असली भावना साझा करें, सिर्फ विचार नहीं — मिथुन जोड़ी तब करीब रहती है जब शब्दों में भावनाएँ भी हों, सिर्फ विचार नहीं।",
    },
  },
  "cancer-cancer": {
    en: {
      score: 5,
      strengths:
        "Two Cancers understand feelings without words — both of you love home, family and looking after the people you love. You give each other the safety you both need, and loyalty between you runs deep.",
      watchOut:
        "Two sensitive hearts can absorb each other's moods, so one hard day becomes two hard days. Both of you can withdraw instead of saying the hurt, and silence can grow between two people who feel the most.",
      guidance:
        "Say the feeling the same day, gently — Cancer pairs heal fast when words come early. Protect one hour a day for yourselves, apart, so you bring calm back to each other instead of shared worry.",
    },
    hi: {
      score: 5,
      strengths:
        "दो कर्क भावनाओं को बिना शब्दों के समझते हैं — आप दोनों को घर, परिवार और अपनों की देखभाल पसंद है। आप एक-दूसरे को वह सुरक्षा देते हैं जो दोनों को चाहिए, और आप दोनों के बीच वफ़ादारी गहरी है।",
      watchOut:
        "दो संवेदनशील दिल एक-दूसरे के मूड सोख सकते हैं, इसलिए एक मुश्किल दिन दो मुश्किल दिन बन जाता है। आप दोनों चोट कहने के बजाय पीछे हट सकते हैं, और खामोशी उन दो लोगों के बीच बढ़ सकती है जो सबसे ज़्यादा महसूस करते हैं।",
      guidance:
        "भावना उसी दिन कहें, धीरे से — कर्क जोड़ी तेज़ी से ठीक हो जाती है जब शब्द जल्दी आते हैं। रोज़ अपने लिए एक घंटा बचाएँ, अलग-अलग, ताकि आप एक-दूसरे के पास साझा चिंता के बजाय सुकून लेकर लौटें।",
    },
  },
  "leo-leo": {
    en: {
      score: 4,
      strengths:
        "Two Leos bring double the warmth — both of you are generous, loyal and love to celebrate. You understand each other's need for appreciation without explaining it, and you cheer each other on loudly.",
      watchOut:
        "Two Leos can both want the spotlight at once, and pride can turn a small disagreement into a contest. Neither of you loves to apologise first, so hurt feelings can linger longer than they should.",
      guidance:
        "Share the spotlight on purpose — one of you shines today, the other tomorrow, and both get cheered. Praise each other in plain words every day; with two Leos, appreciation said out loud keeps pride soft.",
    },
    hi: {
      score: 4,
      strengths:
        "दो सिंह दोगुनी गर्मजोशी लाते हैं — आप दोनों उदार, वफ़ादार और जश्न मनाना पसंद करते हैं। आप बिना समझाए एक-दूसरे की सराहना की ज़रूरत समझते हैं, और एक-दूसरे को ज़ोर से प्रोत्साहित करते हैं।",
      watchOut:
        "दो सिंह एक साथ सुर्खियाँ चाह सकते हैं, और गर्व छोटी असहमति को मुकाबला बना सकता है। कोई भी पहले माफ़ी माँगना पसंद नहीं करता, इसलिए दुखी भावनाएँ ज़रूरत से ज़्यादा देर तक रह सकती हैं।",
      guidance:
        "सुर्खियाँ जानबूझकर बाँटें — एक आज चमके, दूसरा कल, और दोनों की सराहना हो। रोज़ एक-दूसरे की सादे शब्दों में तारीफ़ करें; दो सिंह के साथ ज़ोर से कही गई सराहना गर्व को नरम रखती है।",
    },
  },
  "virgo-virgo": {
    en: {
      score: 4,
      strengths:
        "Two Virgos understand care without explaining it — both of you notice details, keep promises and fix what is broken. You build a tidy, reliable life together, and trust grows from work always done well.",
      watchOut:
        "Two perfectionists can correct each other all day, so neither feels quite good enough. Worry can double between two Virgos, and feelings can go unspoken while the practical talk never stops.",
      guidance:
        "Fix one thing together, then stop and rest — Virgo pairs are happiest when the work ends on time. Say one warm thing a day, not about work, just about each other; care needs words too, not only actions.",
    },
    hi: {
      score: 4,
      strengths:
        "दो कन्या देखभाल को बिना समझाए समझते हैं — आप दोनों बारीकियाँ देखते हैं, वादे निभाते हैं और टूटी चीज़ें ठीक करते हैं। आप साथ साफ-सुथरा, भरोसेमंद जीवन बनाते हैं, और भरोसा इस बात से बढ़ता है कि काम हमेशा अच्छी तरह होता है।",
      watchOut:
        "दो पूर्णतावादी दिन भर एक-दूसरे को सुधार सकते हैं, इसलिए कोई भी काफी अच्छा महसूस नहीं करता। दो कन्या के बीच चिंता दोगुनी हो सकती है, और भावनाएँ बिना कहे रह सकती हैं जबकि व्यावहारिक बातचीत कभी नहीं रुकती।",
      guidance:
        "एक चीज़ साथ ठीक करें, फिर रुकें और आराम करें — कन्या जोड़ी तब सबसे खुश होती है जब काम समय पर खत्म हो। रोज़ एक गर्म बात कहें, काम के बारे में नहीं, सिर्फ एक-दूसरे के बारे में; देखभाल को शब्द भी चाहिए, सिर्फ काम नहीं।",
    },
  },
  "libra-libra": {
    en: {
      score: 4,
      strengths:
        "Two Libras understand fairness without explaining it — both of you love beauty, peace and making sure everyone feels heard. You decide together, share gracefully, and keep life calm and pleasant.",
      watchOut:
        "Two Libras can both avoid the hard talk to keep the peace, so small issues grow quietly. Decisions can drift while both of you wait for the other to choose, and real opinions can stay hidden behind politeness.",
      guidance:
        "Decide together, out loud, with a gentle deadline — Libra pairs decide best when the choice is spoken. Say the real opinion kindly, even when it is not the peaceful one; honesty said gently keeps this pair honest.",
    },
    hi: {
      score: 4,
      strengths:
        "दो तुला निष्पक्षता को बिना समझाए समझते हैं — आप दोनों को सुंदरता, शांति और यह पसंद है कि सबको सुना हुआ लगे। आप साथ फैसला करते हैं, शालीनता से बाँटते हैं, और जीवन को शांत व सुखद रखते हैं।",
      watchOut:
        "दो तुला शांति बनाए रखने के लिए मुश्किल बातचीत से बच सकते हैं, इसलिए छोटी बातें चुपचाप बढ़ सकती हैं। फैसले भटक सकते हैं जबकि दोनों दूसरे के चुनने का इंतज़ार करते हैं, और असली राय शिष्टता के पीछे छिपी रह सकती है।",
      guidance:
        "साथ फैसला करें, ज़ोर से, नरम समय-सीमा के साथ — तुला जोड़ी तब सबसे अच्छी तरह फैसला करती है जब पसंद बोली जाए। असली राय दयालुता से कहें, भले ही वह शांतिपूर्ण न हो; धीरे से कही गई ईमानदारी इस जोड़ी को ईमानदार रखती है।",
    },
  },
  "scorpio-scorpio": {
    en: {
      score: 4,
      strengths:
        "Two Scorpios understand depth without explaining it — both of you love fully, commit completely and keep secrets safe. You trust each other fiercely, and loyalty between you does not bend.",
      watchOut:
        "Two intense hearts can hold back at the same time, so silence can grow where words are needed most. Neither of you loves to show vulnerability first, and a small hurt can run deep if it stays unspoken.",
      guidance:
        "Say the feeling the same day, plainly — Scorpio pairs heal fast when honesty comes early. Share one honest sentence a day, without blame; trust between two Scorpios grows from words that come soon, not from waiting.",
    },
    hi: {
      score: 4,
      strengths:
        "दो वृश्चिक गहराई को बिना समझाए समझते हैं — आप दोनों पूरी तरह प्यार करते हैं, पूरी तरह वचन देते हैं और राज़ सुरक्षित रखते हैं। आप एक-दूसरे पर ज़ोरदार भरोसा करते हैं, और आप दोनों के बीच वफ़ादारी नहीं झुकती।",
      watchOut:
        "दो तीव्र दिल एक साथ पीछे हट सकते हैं, इसलिए खामोशी वहाँ बढ़ सकती है जहाँ शब्दों की सबसे ज़्यादा ज़रूरत है। कोई भी पहले कमज़ोरी दिखाना पसंद नहीं करता, और छोटी चोट गहरी हो सकती है अगर वह बिना कहे रहे।",
      guidance:
        "भावना उसी दिन कहें, सादे शब्दों में — वृश्चिक जोड़ी तेज़ी से ठीक हो जाती है जब ईमानदारी जल्दी आती है। रोज़ एक ईमानदार वाक्य साझा करें, बिना इल्ज़ाम के; दो वृश्चिक के बीच भरोसा उन शब्दों से बढ़ता है जो जल्दी आते हैं, इंतज़ार से नहीं।",
    },
  },
  "sagittarius-sagittarius": {
    en: {
      score: 4,
      strengths:
        "Two Sagittarians share the same big horizon — both of you love honesty, laughter, travel and learning. You forgive fast, dream big together, and keep each other's spirits high.",
      watchOut:
        "Two free spirits can both promise big and finish little, so plans stay as exciting talk. Neither of you loves the small details, and blunt honesty between two Sagittarians can sting before either softens it.",
      guidance:
        "Pick one adventure at a time and finish it before starting the next — Sagittarius pairs shine when a dream actually happens. Write down the practical half of every plan together, and soften blunt words with warmth.",
    },
    hi: {
      score: 4,
      strengths:
        "दो धनु एक ही बड़ा क्षितिज साझा करते हैं — आप दोनों को ईमानदारी, हँसी, यात्रा और सीखना पसंद है। आप जल्दी माफ करते हैं, साथ बड़े सपने देखते हैं, और एक-दूसरे का हौसला ऊँचा रखते हैं।",
      watchOut:
        "दो आज़ाद रूहें बड़ी-बड़ी बातें कह सकती हैं और कम पूरा कर सकती हैं, इसलिए योजनाएँ रोमांचक बातचीत ही रह जाती हैं। किसी को भी छोटी बारीकियाँ पसंद नहीं, और दो धनु के बीच सीधी ईमानदारी नरम होने से पहले चोट पहुँचा सकती है।",
      guidance:
        "एक बार में एक ही रोमांच चुनें और अगला शुरू करने से पहले उसे पूरा करें — धनु जोड़ी तब चमकती है जब सपना सच में होता है। हर योजना का व्यावहारिक आधा हिस्सा साथ लिख लें, और सीधे शब्दों को गर्मजोशी से नरम करें।",
    },
  },
  "capricorn-capricorn": {
    en: {
      score: 5,
      strengths:
        "Two Capricorns build slowly and surely together — both of you keep promises, plan carefully and respect hard work. You understand each other's patience without explaining it, and trust grows from results that last.",
      watchOut:
        "Two Capricorns can both work without resting, so the relationship can start to feel like a well-run office. Feelings can go unspoken for weeks while the plans keep moving, and warmth can get lost behind the schedule.",
      guidance:
        "Protect one evening a week for rest and each other — no work, no planning, just a shared meal. Say one warm thing a day; Capricorn pairs show love through work, but words still keep it warm.",
    },
    hi: {
      score: 5,
      strengths:
        "दो मकर साथ धीरे और पक्का बनाते हैं — आप दोनों वादे निभाते हैं, सावधानी से योजना बनाते हैं और मेहनत का सम्मान करते हैं। आप बिना समझाए एक-दूसरे के धैर्य को समझते हैं, और भरोसा टिकने वाले नतीजों से बढ़ता है।",
      watchOut:
        "दो मकर बिना आराम के काम कर सकते हैं, इसलिए रिश्ता अच्छी तरह चलने वाले दफ्तर जैसा लगने लग सकता है। भावनाएँ हफ्तों तक बिना कहे रह सकती हैं जबकि योजनाएँ चलती रहती हैं, और गर्मजोशी समय-सारणी के पीछे खो सकती है।",
      guidance:
        "हफ्ते में एक शाम आराम और एक-दूसरे के लिए बचाएँ — काम नहीं, योजना नहीं, बस साझा खाना। रोज़ एक गर्म बात कहें; मकर जोड़ी प्यार काम से दिखाती है, पर शब्द उसे गर्म रखते हैं।",
    },
  },
  "aquarius-aquarius": {
    en: {
      score: 4,
      strengths:
        "Two Aquarians understand original thinking without explaining it — both of you love ideas, friends and freedom. You respect each other's independence naturally, and conversation between you never runs dry.",
      watchOut:
        "Two Aquarians can both live in ideas, so feelings go unspoken and practical details get forgotten. Neither of you loves routine, so the small daily things can drift while the big plans stay exciting.",
      guidance:
        "Share one real feeling a day, not just ideas — Aquarius pairs stay close when feelings get words too. Write down the practical half of every plan together, and keep one small routine steady.",
    },
    hi: {
      score: 4,
      strengths:
        "दो कुंभ मौलिक सोच को बिना समझाए समझते हैं — आप दोनों को विचार, दोस्त और आज़ादी पसंद है। आप बिना कहे एक-दूसरे की स्वतंत्रता का सम्मान करते हैं, और आप दोनों के बीच बातचीत कभी खत्म नहीं होती।",
      watchOut:
        "दो कुंभ विचारों में रह सकते हैं, इसलिए भावनाएँ बिना कहे रह जाती हैं और व्यावहारिक बारीकियाँ भूल जाती हैं। किसी को भी दिनचर्या पसंद नहीं, इसलिए छोटी रोज़ की चीज़ें भटक सकती हैं जबकि बड़ी योजनाएँ रोमांचक रहती हैं।",
      guidance:
        "रोज़ एक असली भावना साझा करें, सिर्फ विचार नहीं — कुंभ जोड़ी तब करीब रहती है जब भावनाओं को भी शब्द मिलें। हर योजना का व्यावहारिक आधा हिस्सा साथ लिख लें, और एक छोटी दिनचर्या स्थिर रखें।",
    },
  },
  "pisces-pisces": {
    en: {
      score: 5,
      strengths:
        "Two Pisces understand feelings without words — both of you are gentle, imaginative and kind. You share dreams, music and quiet evenings, and you look after each other's hearts with real tenderness.",
      watchOut:
        "Two dreamers can both drift at once, so money and plans can float without an anchor. Neither of you loves hard talks, so small issues can stay unspoken while feelings quietly grow.",
      guidance:
        "Keep money simple and written down — one page, reviewed together each month. Say the small issue early, gently — Pisces pairs forgive fast when words come soon, and dreams stay kinder with one practical anchor.",
    },
    hi: {
      score: 5,
      strengths:
        "दो मीन भावनाओं को बिना शब्दों के समझते हैं — आप दोनों नरम, कल्पनाशील और दयालु हैं। आप सपने, संगीत और शांत शामें साझा करते हैं, और एक-दूसरे के दिलों की सच्ची नरमी से देखभाल करते हैं।",
      watchOut:
        "दो सपने देखने वाले एक साथ भटक सकते हैं, इसलिए पैसा और योजनाएँ बिना सहारे के तैर सकती हैं। किसी को भी मुश्किल बातचीत पसंद नहीं, इसलिए छोटी बातें बिना कहे रह सकती हैं जबकि भावनाएँ चुपचाप बढ़ती हैं।",
      guidance:
        "पैसा सरल और लिखा हुआ रखें — एक पेज, हर महीने साथ समीक्षा करें। छोटी बात जल्दी कहें, धीरे से — मीन जोड़ी तेज़ी से माफ कर देती है जब शब्द जल्दी आते हैं, और सपने एक व्यावहारिक सहारे के साथ ज़्यादा दयालु रहते हैं।",
    },
  },
};

/** Is pair ka content (en/hi) — nahi mila to undefined. */
export function getPairContent(slug: string): PairContentLang | undefined {
  if (PAIR_CONTENT[slug]) return PAIR_CONTENT[slug];
  const parts = pairSignSlugs(slug);
  if (!parts) return undefined;
  return PAIR_CONTENT[`${parts[1]}-${parts[0]}`];
}

/** Ulta kram wala slug (var-kanya badal kar) — internal link ke liye. */
export function reversePairSlug(slug: string): string | undefined {
  const parts = pairSignSlugs(slug);
  return parts ? `${parts[1]}-${parts[0]}` : undefined;
}

/** Padosi pairs — prev/next links ke liye (circular, PAIR_SLUGS order me). */
export function neighbourPairs(slug: string): { prev: string; next: string } {
  const i = PAIR_SLUGS.indexOf(slug);
  const idx = i === -1 ? 0 : i;
  const prev = PAIR_SLUGS[(idx - 1 + PAIR_SLUGS.length) % PAIR_SLUGS.length];
  const next = PAIR_SLUGS[(idx + 1) % PAIR_SLUGS.length];
  return { prev, next };
}

/** Pair page ka meta title — 10-locale template (lib/pair-title-meta.ts).
 *  Title me "| GitaTalk" suffix NAHI hota — app/layout.tsx ka title template
 *  "%s | GitaTalk" use ek baar jodta hai (pehle double "| GitaTalk | GitaTalk" banta tha). */
export function pairMetaTitle(pair: { a: PairSign; b: PairSign }, lang: string): string {
  return matchingPairMeta(pair.a.slug, pair.b.slug, lang).title;
}

/** Pair page ka meta description — 10-locale template (lib/pair-title-meta.ts),
 *  pair class (natural/complementary/steady/passionate) ke hisaab se. */
export function pairMetaDescription(slug: string, lang: string): string {
  const pair = pairSignSlugs(slug);
  if (!pair) return "";
  return matchingPairMeta(pair[0], pair[1], lang).description;
}
