// lib/monthly-dated.ts — Dated Monthly Rashifal, January 2026 – December 2027.
// Har mahina x har rashi ka apna page: /{lang}/monthly/2026-01/aries ...
// Ye /{lang}/monthly/{sign} (current month, static per-sign) se alag hai —
// usko chheda nahi gaya; ye dated cluster sitemap badhane ke liye hai.
// Content compose hota hai: rashi ke traits + us mahine ka theme +
// us mahine ka transit backdrop (Full Moon sign + Jupiter + Saturn).
// Tone: calm/hopeful — koi darr, dosh panic, exact-date prediction,
// fixed price ya fake review/rating/count nahi. Har page ki ek hi clean
// FREE line hoti hai (MONTHLY_DATED_FREE_LINE).
// Backdrop facts (general transit, koi exact date nahi):
// - Full Moon cycle: Jan=Cancer, Feb=Leo, Mar=Virgo, Apr=Libra, May=Scorpio,
//   Jun=Sagittarius, Jul=Capricorn, Aug=Aquarius, Sep=Pisces, Oct=Aries,
//   Nov=Taurus, Dec=Gemini (2026 aur 2027 dono me yahi cycle).
// - Jupiter: Jun 2026 tak Gemini me, Jun 2026–Oct 2027 Cancer me, phir Leo me.
// - Saturn: Apr 2027 tak Pisces me, uske baad Aries me.
// Standalone tsc test ke liye self-contained hai — @/ alias ya
// lib/seo-index-data.ts se koi import nahi (rashifal-periods.ts jaisa).

export type DatedMonth = {
  slug: string; // "2026-01" ... "2027-12"
  year: number;
  month: number; // 1–12
  labelEn: string; // "January 2026"
  labelHi: string; // "जनवरी 2026"
  fullMoonSign: string; // us mahine ki Full Moon kis rashi me
  jupiterSign: string;
  saturnSign: string;
  themeEn: string; // mahine ka khaas rang — focus me judta hai
  themeHi: string;
  guideEn: string; // mahine ke baare me 1 vakya — guidance me judta hai
  guideHi: string;
  remedyEn: string; // mahine ka chhota upay — remedy me judta hai
  remedyHi: string;
};

export type MonthlyDatedContent = {
  /** Ek-do vakya — rashi ka focus + mahine ka theme. */
  focus: string;
  /** Rashi ka margdarshan + mahine ka rang + transit backdrop. */
  guidance: string;
  /** Rashi ka upay + mahine ka chhota upay. */
  remedy: string;
};

import { LOCAL, LOCAL_LANGS, MONTHLY_NAME_LOCAL, isLocalLang, localSignName, type LocalLang } from "./weekly-monthly-local";

export type MonthlyContentLang = "en" | "hi" | LocalLang;
export type MonthlyDatedContentLang = Record<MonthlyContentLang, MonthlyDatedContent>;
const SIGN_ORDER = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];

/** Dated monthly sign page ka sign — sirf slug + hindiName chahiye. */
export type MonthlyDatedSign = { slug: string; hindiName: string };

/** Rashi ke naam — hi me Devanagari, en me capitalized slug. */
export const SIGN_HINDI_NAMES: Record<string, string> = {
  aries: "मेष", taurus: "वृषभ", gemini: "मिथुन", cancer: "कर्क",
  leo: "सिंह", virgo: "कन्या", libra: "तुला", scorpio: "वृश्चिक",
  sagittarius: "धनु", capricorn: "मकर", aquarius: "कुंभ", pisces: "मीन",
};

/** Rashi ke Roman (Hinglish) naam — yearly-title-meta.ts wali hi spelling,
 *  taaki "makar rashi january 2027" jaisi search se title match kare. */
export const SIGN_ROMAN_NAMES: Record<string, string> = {
  aries: "Mesh", taurus: "Vrishabh", gemini: "Mithun", cancer: "Kark",
  leo: "Singh", virgo: "Kanya", libra: "Tula", scorpio: "Vrishchik",
  sagittarius: "Dhanu", capricorn: "Makar", aquarius: "Kumbh", pisces: "Meen",
};

export function signDisplayName(slug: string, lang: string): string {
  if (lang === "hi") return SIGN_HINDI_NAMES[slug] || slug;
  if (isLocalLang(lang)) return localSignName(slug, lang);
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export function monthLabelFor(month: DatedMonth, lang: string): string {
  if (lang === "hi") return month.labelHi;
  if (isLocalLang(lang)) return `${LOCAL[lang].monthNames[month.month - 1]} ${month.year}`;
  return month.labelEn;
}

/** 24 mahine — Jan 2026 se Dec 2027. */
export const MONTHS: DatedMonth[] = [
  {
    slug: "2026-01", year: 2026, month: 1,
    labelEn: "January 2026", labelHi: "जनवरी 2026",
    fullMoonSign: "cancer", jupiterSign: "gemini", saturnSign: "pisces",
    themeEn: "January's clean page favours a calm first step.",
    themeHi: "जनवरी का साफ पन्ना शांत पहले कदम को बल देता है।",
    guideEn: "January is for starting slowly and well — choose one goal for the year and take its first step in the first week, before the month gets busy.",
    guideHi: "जनवरी धीरे और अच्छे से शुरुआत का महीना है — साल के लिए एक लक्ष्य चुनें और महीने के व्यस्त होने से पहले पहले हफ्ते में उसका पहला कदम उठाएँ।",
    remedyEn: "Write the year's one goal on a card and keep it where you can see it.",
    remedyHi: "साल का एक लक्ष्य कार्ड पर लिखें और उसे वहाँ रखें जहाँ आप देख सकें।",
  },
  {
    slug: "2026-02", year: 2026, month: 2,
    labelEn: "February 2026", labelHi: "फ़रवरी 2026",
    fullMoonSign: "leo", jupiterSign: "gemini", saturnSign: "pisces",
    themeEn: "February's quiet days reward patience.",
    themeHi: "फ़रवरी के शांत दिन धैर्य का फल देते हैं।",
    guideEn: "February rewards patience — small, regular efforts in work and relationships matter more than big gestures, and one kind word goes further than a long talk.",
    guideHi: "फ़रवरी में धैर्य का फल मिलता है — काम और रिश्तों में छोटे, नियमित प्रयास बड़े इशारों से ज़्यादा मायने रखते हैं, और एक दयालु शब्द लंबी बातचीत से आगे जाता है।",
    remedyEn: "Keep one evening a week free for rest and a warm meal with family.",
    remedyHi: "हफ्ते की एक शाम आराम और परिवार के साथ गरम खाने के लिए खाली रखें।",
  },
  {
    slug: "2026-03", year: 2026, month: 3,
    labelEn: "March 2026", labelHi: "मार्च 2026",
    fullMoonSign: "virgo", jupiterSign: "gemini", saturnSign: "pisces",
    themeEn: "March's spring energy opens new doors.",
    themeHi: "मार्च की बसंत ऊर्जा नए दरवाज़े खोलती है।",
    guideEn: "March brings fresh spring energy — learn one new thing, meet one new person, and let curiosity open a door you had not noticed.",
    guideHi: "मार्च ताज़ा बसंत ऊर्जा लाता है — एक नई चीज़ सीखें, एक नए व्यक्ति से मिलें, और जिज्ञासा को वह दरवाज़ा खोलने दें जिसे आपने देखा नहीं था।",
    remedyEn: "Spend ten minutes each morning in fresh air before starting work.",
    remedyHi: "काम शुरू करने से पहले हर सुबह दस मिनट ताज़ा हवा में बिताएँ।",
  },
  {
    slug: "2026-04", year: 2026, month: 4,
    labelEn: "April 2026", labelHi: "अप्रैल 2026",
    fullMoonSign: "libra", jupiterSign: "gemini", saturnSign: "pisces",
    themeEn: "April's fresh start suits clear money plans.",
    themeHi: "अप्रैल की नई शुरुआत साफ पैसे की योजना को बल देती है।",
    guideEn: "April is a natural fresh start for money and plans — review one budget, clear one small due, and decide one thing plainly instead of postponing it.",
    guideHi: "अप्रैल पैसे और योजनाओं के लिए स्वाभाविक नई शुरुआत है — एक बजट की समीक्षा करें, एक छोटा बकाया चुकाएँ, और एक बात टालने के बजाय साफ-साफ तय करें।",
    remedyEn: "Write down one money goal for the month and check it every Sunday.",
    remedyHi: "महीने का एक पैसे का लक्ष्य लिख लें और हर रविवार उसे जाँचें।",
  },
  {
    slug: "2026-05", year: 2026, month: 5,
    labelEn: "May 2026", labelHi: "मई 2026",
    fullMoonSign: "scorpio", jupiterSign: "gemini", saturnSign: "pisces",
    themeEn: "May's summer heat asks for a slower pace.",
    themeHi: "मई की गर्मी धीमी गति माँगती है।",
    guideEn: "May asks for a slower pace — rest in the afternoon heat, drink enough water, and do the important work in the cool morning hours.",
    guideHi: "मई धीमी गति माँगता है — दोपहर की गर्मी में आराम करें, पर्याप्त पानी पिएँ, और ज़रूरी काम सुबह की ठंडी घड़ियों में करें।",
    remedyEn: "Keep a bottle of water beside you and rest one afternoon hour without guilt.",
    remedyHi: "अपने पास पानी की बोतल रखें और दोपहर का एक घंटा बिना अपराधबोध के आराम करें।",
  },
  {
    slug: "2026-06", year: 2026, month: 6,
    labelEn: "June 2026", labelHi: "जून 2026",
    fullMoonSign: "sagittarius", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "June's monsoon brings fresh routines.",
    themeHi: "जून का मानसून ताज़ा दिनचर्या लाता है।",
    guideEn: "June brings the monsoon and a chance to reset routines — start one healthy habit and keep it small enough to do every day.",
    guideHi: "जून मानसून और दिनचर्या बदलने का मौका लाता है — एक स्वस्थ आदत शुरू करें और उसे इतनी छोटी रखें कि रोज़ की जा सके।",
    remedyEn: "Begin one small daily habit this month — a walk, a page, or a quiet minute.",
    remedyHi: "इस महीने एक छोटी रोज़ की आदत शुरू करें — सैर, एक पन्ना, या एक शांत मिनट।",
  },
  {
    slug: "2026-07", year: 2026, month: 7,
    labelEn: "July 2026", labelHi: "जुलाई 2026",
    fullMoonSign: "capricorn", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "July's monsoon rhythm steadies home life.",
    themeHi: "जुलाई की मानसून लय घर के जीवन को स्थिर करती है।",
    guideEn: "July suits a steady home rhythm — cook simply, keep one family evening a week, and let routine carry the busy days.",
    guideHi: "जुलाई स्थिर घरेलू लय के लिए अच्छा है — साधारण खाना बनाएँ, हफ्ते की एक शाम परिवार के लिए रखें, और दिनचर्या को व्यस्त दिनों को सँभालने दें।",
    remedyEn: "Cook one simple home meal this week and eat it together, without hurry.",
    remedyHi: "इस हफ्ते एक साधारण घर का खाना बनाएँ और बिना जल्दबाज़ी के साथ खाएँ।",
  },
  {
    slug: "2026-08", year: 2026, month: 8,
    labelEn: "August 2026", labelHi: "अगस्त 2026",
    fullMoonSign: "aquarius", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "August favours steady progress and true friends.",
    themeHi: "अगस्त स्थिर प्रगति और सच्चे दोस्तों को बल देता है।",
    guideEn: "August favours steady progress and honest friendship — share one plan with someone you trust and listen carefully to what they say.",
    guideHi: "अगस्त स्थिर प्रगति और ईमानदार दोस्ती को बल देता है — एक योजना किसी भरोसेमंद व्यक्ति के साथ बाँटें और उसकी बात ध्यान से सुनें।",
    remedyEn: "Call one old friend this month, just to ask how they are.",
    remedyHi: "इस महीने एक पुराने दोस्त को कॉल करें, बस यह पूछने के लिए कि वह कैसा है।",
  },
  {
    slug: "2026-09", year: 2026, month: 9,
    labelEn: "September 2026", labelHi: "सितंबर 2026",
    fullMoonSign: "pisces", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "September resets routine and calm health.",
    themeHi: "सितंबर दिनचर्या और शांत सेहत को फिर से जमाता है।",
    guideEn: "September is a good month to reset routine — sleep on time, eat simply, and fix one small habit that has been slipping.",
    guideHi: "सितंबर दिनचर्या फिर से जमाने का अच्छा महीना है — समय पर सोएँ, साधारण खाएँ, और एक छोटी आदत ठीक करें जो छूट रही थी।",
    remedyEn: "Fix one small daily habit this month — sleep on time, or one screen-free hour.",
    remedyHi: "इस महीने एक छोटी रोज़ की आदत ठीक करें — समय पर सोएँ, या एक घंटा बिना स्क्रीन के।",
  },
  {
    slug: "2026-10", year: 2026, month: 10,
    labelEn: "October 2026", labelHi: "अक्टूबर 2026",
    fullMoonSign: "aries", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "October's festival light brings gratitude.",
    themeHi: "अक्टूबर की त्योहारों की रोशनी कृतज्ञता लाती है।",
    guideEn: "October brings festival light — thank one person sincerely, share something with family, and let gratitude steady the whole month.",
    guideHi: "अक्टूबर त्योहारों की रोशनी लाता है — एक व्यक्ति को सच्चे मन से धन्यवाद दें, परिवार के साथ कुछ बाँटें, और कृतज्ञता को पूरा महीना स्थिर रखने दें।",
    remedyEn: "Thank one person sincerely this week, in words, not just in thought.",
    remedyHi: "इस हफ्ते एक व्यक्ति को सच्चे मन से धन्यवाद दें, शब्दों में, सिर्फ सोच में नहीं।",
  },
  {
    slug: "2026-11", year: 2026, month: 11,
    labelEn: "November 2026", labelHi: "नवंबर 2026",
    fullMoonSign: "taurus", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "November brings warmth, family and quiet celebration.",
    themeHi: "नवंबर गर्मजोशी, परिवार और शांत उत्सव लाता है।",
    guideEn: "November is for warmth and family — keep one evening for loved ones, share a meal, and end the day a little earlier than usual.",
    guideHi: "नवंबर गर्मजोशी और परिवार का महीना है — एक शाम अपनों के लिए रखें, साथ खाना खाएँ, और दिन सामान्य से थोड़ा जल्दी खत्म करें।",
    remedyEn: "Keep one evening this week only for family, with no work talk.",
    remedyHi: "इस हफ्ते एक शाम सिर्फ परिवार के लिए रखें, बिना काम की बात के।",
  },
  {
    slug: "2026-12", year: 2026, month: 12,
    labelEn: "December 2026", labelHi: "दिसंबर 2026",
    fullMoonSign: "gemini", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "December reviews the year kindly and rests.",
    themeHi: "दिसंबर साल की दयालु समीक्षा करता है और आराम देता है।",
    guideEn: "December is for looking back kindly — note three good things from the year, rest well, and plan the next year without hurry.",
    guideHi: "दिसंबर दयालुता से पीछे देखने का महीना है — साल की तीन अच्छी बातें नोट करें, अच्छी तरह आराम करें, और अगले साल की योजना बिना जल्दबाज़ी के बनाएँ।",
    remedyEn: "Write down three good things from this year, and keep the note where you can see it.",
    remedyHi: "इस साल की तीन अच्छी बातें लिख लें, और नोट को वहाँ रखें जहाँ आप देख सकें।",
  },
  {
    slug: "2027-01", year: 2027, month: 1,
    labelEn: "January 2027", labelHi: "जनवरी 2027",
    fullMoonSign: "cancer", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "January 2027 begins at a kinder pace.",
    themeHi: "जनवरी 2027 दयालु गति से शुरू होती है।",
    guideEn: "January 2027 begins at a kinder pace — set one goal, not five, and give it the first hour of the day, every day.",
    guideHi: "जनवरी 2027 दयालु गति से शुरू होती है — एक लक्ष्य रखें, पाँच नहीं, और हर दिन का पहला घंटा उसे दें।",
    remedyEn: "Choose one word for the year — calm, steady, or kind — and keep it in sight.",
    remedyHi: "साल के लिए एक शब्द चुनें — शांत, स्थिर, या दयालु — और उसे नज़र में रखें।",
  },
  {
    slug: "2027-02", year: 2027, month: 2,
    labelEn: "February 2027", labelHi: "फ़रवरी 2027",
    fullMoonSign: "leo", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "February 2027 suits quiet focus and honest talk.",
    themeHi: "फ़रवरी 2027 शांत एकाग्रता और ईमानदार बातचीत को बल देती है।",
    guideEn: "February 2027 suits quiet focus — finish one pending talk kindly, and let one honest conversation clear the air.",
    guideHi: "फ़रवरी 2027 शांत एकाग्रता के लिए अच्छी है — एक रुकी हुई बातचीत दयालुता से पूरी करें, और एक ईमानदार बातचीत को हवा साफ करने दें।",
    remedyEn: "Have one calm, honest conversation this week, early in the day.",
    remedyHi: "इस हफ्ते दिन की शुरुआत में एक शांत, ईमानदार बातचीत करें।",
  },
  {
    slug: "2027-03", year: 2027, month: 3,
    labelEn: "March 2027", labelHi: "मार्च 2027",
    fullMoonSign: "virgo", jupiterSign: "cancer", saturnSign: "pisces",
    themeEn: "March 2027 brings spring colour and a new skill.",
    themeHi: "मार्च 2027 बसंत का रंग और एक नई कला लाता है।",
    guideEn: "March 2027 brings spring colour — try one new skill, visit one new place, and let a small change refresh the routine.",
    guideHi: "मार्च 2027 बसंत का रंग लाता है — एक नई कला आज़माएँ, एक नई जगह जाएँ, और एक छोटे बदलाव को दिनचर्या ताज़ा करने दें।",
    remedyEn: "Try one new thing this week — a recipe, a route, or a page of a new book.",
    remedyHi: "इस हफ्ते एक नई चीज़ आज़माएँ — रेसिपी, रास्ता, या नई किताब का एक पन्ना।",
  },
  {
    slug: "2027-04", year: 2027, month: 4,
    labelEn: "April 2027", labelHi: "अप्रैल 2027",
    fullMoonSign: "libra", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "April 2027 opens the new financial year clearly.",
    themeHi: "अप्रैल 2027 नया वित्तीय वर्ष साफ-साफ खोलता है।",
    guideEn: "April 2027 opens the new financial year — decide one money matter plainly, write the plan down, and follow it every week.",
    guideHi: "अप्रैल 2027 नया वित्तीय वर्ष खोलता है — पैसे का एक मामला साफ-साफ तय करें, योजना लिख लें, और हर हफ्ते उसे निभाएँ।",
    remedyEn: "Write the month's money plan on one page and check it every Sunday.",
    remedyHi: "महीने की पैसे की योजना एक पेज पर लिखें और हर रविवार उसे जाँचें।",
  },
  {
    slug: "2027-05", year: 2027, month: 5,
    labelEn: "May 2027", labelHi: "मई 2027",
    fullMoonSign: "scorpio", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "May 2027 asks for summer rest and cool mornings.",
    themeHi: "मई 2027 गर्मी में आराम और ठंडी सुबह माँगता है।",
    guideEn: "May 2027 asks for rest in the heat — do important work in the cool morning, rest at noon, and keep evenings light and easy.",
    guideHi: "मई 2027 गर्मी में आराम माँगता है — ज़रूरी काम ठंडी सुबह में करें, दोपहर में आराम करें, और शामें हल्की व आसान रखें।",
    remedyEn: "Do the day's hardest task in the cool morning, then rest at noon.",
    remedyHi: "दिन का सबसे कठिन काम ठंडी सुबह में करें, फिर दोपहर में आराम करें।",
  },
  {
    slug: "2027-06", year: 2027, month: 6,
    labelEn: "June 2027", labelHi: "जून 2027",
    fullMoonSign: "sagittarius", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "June 2027 brings monsoon rain and fresh resolve.",
    themeHi: "जून 2027 मानसून की बारिश और ताज़ा संकल्प लाता है।",
    guideEn: "June 2027 brings monsoon rain — renew one promise to yourself, keep it small, and do it every day without fail.",
    guideHi: "जून 2027 मानसून की बारिश लाता है — खुद से एक वादा फिर से करें, उसे छोटा रखें, और बिना चूके रोज़ निभाएँ।",
    remedyEn: "Renew one small promise to yourself and keep it daily for a week.",
    remedyHi: "खुद से एक छोटा वादा फिर से करें और एक हफ्ते तक रोज़ निभाएँ।",
  },
  {
    slug: "2027-07", year: 2027, month: 7,
    labelEn: "July 2027", labelHi: "जुलाई 2027",
    fullMoonSign: "capricorn", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "July 2027 suits steady rain and steady work.",
    themeHi: "जुलाई 2027 स्थिर बारिश और स्थिर काम को बल देती है।",
    guideEn: "July 2027 suits steady work in a steady rhythm — one task at a time, one rest in the evening, and no rushing.",
    guideHi: "जुलाई 2027 स्थिर लय में स्थिर काम के लिए अच्छी है — एक बार में एक काम, शाम को एक आराम, और कोई जल्दबाज़ी नहीं।",
    remedyEn: "Work in one calm stretch each morning, then stop on time in the evening.",
    remedyHi: "हर सुबह एक शांत हिस्से में काम करें, फिर शाम को समय पर रुकें।",
  },
  {
    slug: "2027-08", year: 2027, month: 8,
    labelEn: "August 2027", labelHi: "अगस्त 2027",
    fullMoonSign: "aquarius", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "August 2027 favours friendship, sharing and new ideas.",
    themeHi: "अगस्त 2027 दोस्ती, बाँटने और नए विचारों को बल देता है।",
    guideEn: "August 2027 favours friends and new ideas — share one idea with someone you trust and build it one small step at a time.",
    guideHi: "अगस्त 2027 दोस्तों और नए विचारों को बल देता है — एक विचार किसी भरोसेमंद व्यक्ति के साथ बाँटें और उसे एक-एक छोटे कदम से बनाएँ।",
    remedyEn: "Share one idea with a friend and ask what they honestly think.",
    remedyHi: "एक विचार किसी दोस्त के साथ बाँटें और पूछें कि वह ईमानदारी से क्या सोचता है।",
  },
  {
    slug: "2027-09", year: 2027, month: 9,
    labelEn: "September 2027", labelHi: "सितंबर 2027",
    fullMoonSign: "pisces", jupiterSign: "cancer", saturnSign: "aries",
    themeEn: "September 2027 is a calm reset before the festivals.",
    themeHi: "सितंबर 2027 त्योहारों से पहले शांत नई शुरुआत है।",
    guideEn: "September 2027 is a calm reset before the festival season — tidy one corner, finish one pending task, and enter October light.",
    guideHi: "सितंबर 2027 त्योहारों के मौसम से पहले शांत नई शुरुआत है — एक कोना साफ करें, एक रुका हुआ काम पूरा करें, और अक्टूबर में हल्के मन से जाएँ।",
    remedyEn: "Tidy one corner of your home this week and keep it clear all month.",
    remedyHi: "इस हफ्ते घर का एक कोना साफ करें और पूरा महीना उसे साफ रखें।",
  },
  {
    slug: "2027-10", year: 2027, month: 10,
    labelEn: "October 2027", labelHi: "अक्टूबर 2027",
    fullMoonSign: "aries", jupiterSign: "leo", saturnSign: "aries",
    themeEn: "October 2027 brings festival brightness and open hearts.",
    themeHi: "अक्टूबर 2027 त्योहारों की चमक और खुले दिल लाता है।",
    guideEn: "October 2027 brings festival brightness — open your home to family, share a meal, and let the season's warmth reach everyone.",
    guideHi: "अक्टूबर 2027 त्योहारों की चमक लाता है — परिवार के लिए अपना घर खोलें, साथ खाना खाएँ, और मौसम की गर्मजोशी सब तक पहुँचने दें।",
    remedyEn: "Invite family for one simple meal this month and enjoy it slowly.",
    remedyHi: "इस महीने परिवार को एक साधारण खाने पर बुलाएँ और उसे धीरे-धीरे आनंद से खाएँ।",
  },
  {
    slug: "2027-11", year: 2027, month: 11,
    labelEn: "November 2027", labelHi: "नवंबर 2027",
    fullMoonSign: "taurus", jupiterSign: "leo", saturnSign: "aries",
    themeEn: "November 2027 is quiet gratitude after the festivals.",
    themeHi: "नवंबर 2027 त्योहारों के बाद शांत कृतज्ञता है।",
    guideEn: "November 2027 is quiet gratitude after the festivals — rest, thank the people who helped this year, and save a little for winter.",
    guideHi: "नवंबर 2027 त्योहारों के बाद शांत कृतज्ञता है — आराम करें, इस साल मदद करने वालों को धन्यवाद दें, और सर्दी के लिए थोड़ा बचाएँ।",
    remedyEn: "Thank one person who helped you this year, with a call or a visit.",
    remedyHi: "इस साल मदद करने वाले एक व्यक्ति को कॉल या मुलाकात से धन्यवाद दें।",
  },
  {
    slug: "2027-12", year: 2027, month: 12,
    labelEn: "December 2027", labelHi: "दिसंबर 2027",
    fullMoonSign: "gemini", jupiterSign: "leo", saturnSign: "aries",
    themeEn: "December 2027 closes the year gently.",
    themeHi: "दिसंबर 2027 साल को धीरे से बंद करता है।",
    guideEn: "December 2027 closes the year gently — rest well, forgive one old worry, and welcome the new year with a calm heart.",
    guideHi: "दिसंबर 2027 साल को धीरे से बंद करता है — अच्छी तरह आराम करें, एक पुरानी चिंता को माफ करें, और नए साल का शांत दिल से स्वागत करें।",
    remedyEn: "Let go of one old worry this month — write it down, then put the paper away.",
    remedyHi: "इस महीने एक पुरानी चिंता छोड़ दें — उसे लिख लें, फिर कागज़ अलग रख दें।",
  },
];

export const MONTH_SLUGS: string[] = MONTHS.map((m) => m.slug);

export function getDatedMonth(slug: string): DatedMonth | undefined {
  return MONTHS.find((m) => m.slug === slug);
}

/** Padosi mahine — prev/next month links ke liye (range ke kinaron par null). */
export function neighbourMonths(slug: string): { prev: DatedMonth | null; next: DatedMonth | null } {
  const i = MONTHS.findIndex((m) => m.slug === slug);
  if (i < 0) return { prev: null, next: null };
  return {
    prev: i > 0 ? MONTHS[i - 1] : null,
    next: i < MONTHS.length - 1 ? MONTHS[i + 1] : null,
  };
}

/** Internal linking: daily/weekly page se is mahine + agle mahine ke dated
 *  monthly page ka link (sab 12 rashi). Anchor text search shabd ke saath:
 *  en "Leo January 2027 Rashifal", hi "जनवरी 2027 सिंह राशिफल",
 *  hinglish "Singh Rashi January 2027 Rashifal". Range (2026-01..2027-12)
 *  ke bahar jo mahina nahi hai wo link nahi banta. */
export function datedMonthlyLinks(
  signSlug: string,
  lang: string,
  now: Date = new Date(),
): { href: string; label: string }[] {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const cur = `${ist.getUTCFullYear()}-${String(ist.getUTCMonth() + 1).padStart(2, "0")}`;
  const i = MONTHS.findIndex((m) => m.slug === cur);
  const months = i < 0 ? [] : MONTHS.slice(i, i + 2);
  return months.map((m) => ({
    href: `/${lang}/monthly-dated/${m.slug}/${signSlug}`,
    label:
      lang === "hi"
        ? `${m.labelHi} ${SIGN_HINDI_NAMES[signSlug] || signSlug} राशिफल`
        : lang === "hinglish"
          ? `${SIGN_ROMAN_NAMES[signSlug] || signSlug} Rashi ${m.labelEn} Rashifal`
          : isLocalLang(lang)
            ? `${localSignName(signSlug, lang)} ${monthLabelFor(m, lang)} ${MONTHLY_NAME_LOCAL[lang]}`
            : `${signDisplayName(signSlug, "en")} ${m.labelEn} Rashifal`,
  }));
}

/** Har rashi ka base profile — focus + margdarshan + upay (en + hi).
 *  Dated page ka content is profile ko us mahine ke theme + backdrop se
 *  jodkar banta hai, isliye har mahina-sign ka text alag hota hai. */
const SIGN_PROFILES: Record<
  string,
  { focusEn: string; focusHi: string; guideEn: string; guideHi: string; remedyEn: string; remedyHi: string }
> = {
  aries: {
    focusEn: "Begin one thing, and begin it well.",
    focusHi: "एक काम शुरू करें, और उसे अच्छे से शुरू करें।",
    guideEn:
      "Your courage works best with one clear goal. Choose the month's most important task and give it your first hour each day. Haste undoes good work, so pause once before big decisions and let a calm answer settle.",
    guideHi:
      "आपका साहस एक साफ लक्ष्य के साथ सबसे अच्छा काम करता है। महीने का सबसे ज़रूरी काम चुनें और हर दिन का पहला घंटा उसे दें। जल्दबाज़ी अच्छा काम बिगाड़ देती है, इसलिए बड़े फैसलों से पहले एक बार रुकें और शांत जवाब को ठहरने दें।",
    remedyEn: "Begin each morning with five slow breaths and one clear intention for the day.",
    remedyHi: "हर सुबह पाँच धीमी साँसों और दिन के एक साफ इरादे से शुरुआत करें।",
  },
  taurus: {
    focusEn: "Steady steps build real comfort.",
    focusHi: "स्थिर कदम ही असली सुकून बनाते हैं।",
    guideEn:
      "Your patience is your wealth. Small, regular habits — a little saved, a promise kept, a meal shared — matter more than big changes. Comfort grows from routine, not from rushing.",
    guideHi:
      "आपका धैर्य ही आपकी दौलत है। छोटी, नियमित आदतें — थोड़ा बचाया, वादा निभाया, साथ खाना — बड़ी तब्दीलियों से ज़्यादा मायने रखती हैं। सुकून दिनचर्या से बढ़ता है, जल्दबाज़ी से नहीं।",
    remedyEn: "Keep a small savings note — write one thing you saved for each week, and watch it grow.",
    remedyHi: "बचत की एक छोटी नोट रखें — हर हफ्ते एक चीज़ लिखें जिसके लिए आपने बचाया, और उसे बढ़ते देखें।",
  },
  gemini: {
    focusEn: "Learn one thing, and say it well.",
    focusHi: "एक चीज़ सीखें, और उसे अच्छे से कहें।",
    guideEn:
      "Curiosity opens doors for you. Learn one new skill, meet one new person, and finish what you start before beginning the next thing. Your words carry weight, so keep them short and kind.",
    guideHi:
      "जिज्ञासा आपके लिए दरवाज़े खोलती है। एक नई कला सीखें, एक नए व्यक्ति से मिलें, और अगली चीज़ शुरू करने से पहले शुरू की हुई पूरी करें। आपके शब्दों का वज़न है, इसलिए उन्हें छोटा और दयालु रखें।",
    remedyEn: "Read one new article or chapter every day, and share one idea with someone.",
    remedyHi: "हर दिन एक नया लेख या अध्याय पढ़ें, और एक विचार किसी के साथ बाँटें।",
  },
  cancer: {
    focusEn: "Home first, and the heart follows.",
    focusHi: "पहले घर, दिल उसके बाद।",
    guideEn:
      "Family and home take centre stage. Keep one weekly ritual with loved ones — a meal, a call, a walk together. Your intuition is often right long before logic catches up, so trust it gently.",
    guideHi:
      "परिवार और घर सबसे आगे हैं। अपनों के साथ हफ्ते की एक रस्म रखें — खाना, कॉल, साथ सैर। आपका अंतर्ज्ञान तर्क से बहुत पहले सही होता है, इसलिए उस पर धीरे से भरोसा करें।",
    remedyEn: "Cook one favourite family meal each week, and eat it together without hurry.",
    remedyHi: "हर हफ्ते परिवार का एक पसंदीदा खाना बनाएँ, और बिना जल्दबाज़ी के साथ खाएँ।",
  },
  leo: {
    focusEn: "Lead with warmth, and share the light.",
    focusHi: "गर्मजोशी से नेतृत्व करें, और रोशनी बाँटें।",
    guideEn:
      "Your warmth lifts people. Take the lead on one project and encourage others openly. Generosity returns — not always at once, but steadily, from people who remember how you made them feel.",
    guideHi:
      "आपकी गर्मजोशी लोगों को उठाती है। एक प्रोजेक्ट की अगुवाई करें और दूसरों को खुलकर प्रोत्साहित करें। उदारता लौटती है — हमेशा तुरंत नहीं, पर धीरे-धीरे, उन लोगों से जिन्हें याद है कि आपने उन्हें कैसा महसूस कराया।",
    remedyEn: "Appreciate one person sincerely each week — in words, not just in thought.",
    remedyHi: "हर हफ्ते एक व्यक्ति की सच्चे मन से सराहना करें — सिर्फ सोच में नहीं, शब्दों में।",
  },
  virgo: {
    focusEn: "Make one thing work better.",
    focusHi: "एक चीज़ को बेहतर बनाएँ।",
    guideEn:
      "Care and craft are your gifts. Improve one routine, fix one small flaw, and leave things tidier than you found them. Health follows routine: sleep on time, eat simply, and walk a little every day.",
    guideHi:
      "देखभाल और हुनर आपकी पूँजी हैं। एक दिनचर्या सुधारें, एक छोटी खामी ठीक करें, और चीज़ों को पहले से साफ-सुथरा छोड़ें। सेहत दिनचर्या के पीछे चलती है: समय पर सोएँ, साधारण खाएँ, रोज़ थोड़ा चलें।",
    remedyEn: "Keep a simple daily checklist of three things — health, work, rest — and tick them off.",
    remedyHi: "रोज़ की तीन चीज़ों की साधारण सूची रखें — सेहत, काम, आराम — और उन्हें पूरा करके टिक करें।",
  },
  libra: {
    focusEn: "One fair decision clears the air.",
    focusHi: "एक निष्पक्ष फैसला हवा साफ कर देता है।",
    guideEn:
      "Partnerships shape this month. Discuss money and plans openly, and decide together rather than alone. Fairness is your strength — when both sides feel heard, agreements last.",
    guideHi:
      "इस महीने साझेदारियाँ सब तय करती हैं। पैसे और योजनाओं पर खुलकर चर्चा करें, और अकेले के बजाय साथ फैसला करें। निष्पक्षता आपकी ताकत है — जब दोनों पक्षों को सुना हुआ लगे, तो समझौते टिकते हैं।",
    remedyEn: "Have one calm, honest money talk with your partner this month — early, not late.",
    remedyHi: "इस महीने अपने साथी के साथ एक शांत, ईमानदार पैसे की बातचीत करें — देर से नहीं, जल्दी।",
  },
  scorpio: {
    focusEn: "Go deep on one thing, and finish it.",
    focusHi: "एक चीज़ में गहराई से जाएँ, और उसे पूरा करें।",
    guideEn:
      "Depth is your gift. Choose one important matter and see it through to the end. Let go of one old grudge — carrying it costs you more than the other person.",
    guideHi:
      "गहराई आपकी पूँजी है। एक ज़रूरी बात चुनें और उसे अंत तक निभाएँ। एक पुराना द्वेष छोड़ दें — उसे ढोने की कीमत दूसरे से ज़्यादा आपको चुकानी पड़ती है।",
    remedyEn: "Write down one worry each week, then write one small step that eases it.",
    remedyHi: "हर हफ्ते एक चिंता लिखें, फिर एक छोटा कदम लिखें जो उसे हल्का करे।",
  },
  sagittarius: {
    focusEn: "Aim higher, one small step at a time.",
    focusHi: "कदम-दर-कदम ऊँचा लक्ष्य रखें।",
    guideEn:
      "Big dreams need small steps. Plan one journey — of learning, travel, or work — and take the first booking or first lesson. Hope grows when it has a date and a first step.",
    guideHi:
      "बड़े सपनों को छोटे कदम चाहिए। एक यात्रा की योजना बनाएँ — सीखने की, घूमने की, या काम की — और पहली बुकिंग या पहला पाठ लें। उम्मीद तब बढ़ती है जब उसकी तारीख और पहला कदम हो।",
    remedyEn: "Set aside a little time each week to learn something that excites you.",
    remedyHi: "हर हफ्ते थोड़ा समय निकालकर कुछ ऐसा सीखें जो आपको उत्साहित करे।",
  },
  capricorn: {
    focusEn: "Patience builds, one brick a day.",
    focusHi: "धैर्य बनाता है, रोज़ एक ईंट।",
    guideEn:
      "Slow, sure building is your way. Work steadily, keep your word, and let results speak. A plan written down is already half done — review it every Sunday evening.",
    guideHi:
      "धीरे और पक्का बनाना ही आपका रास्ता है। स्थिरता से काम करें, अपना वचन निभाएँ, और नतीजों को बोलने दें। लिखी हुई योजना आधी पूरी हो चुकी होती है — हर रविवार शाम उसकी समीक्षा करें।",
    remedyEn: "Review your month's plan every Sunday evening for ten minutes, and adjust one thing.",
    remedyHi: "हर रविवार शाम दस मिनट महीने की योजना की समीक्षा करें, और एक चीज़ सुधारें।",
  },
  aquarius: {
    focusEn: "Turn one good idea into something real.",
    focusHi: "एक अच्छे विचार को हकीकत बनाएँ।",
    guideEn:
      "Friends and ideas matter most. Share one plan with people you trust, and listen as much as you speak. Thinking differently is your strength — independence with kindness wins support.",
    guideHi:
      "दोस्त और विचार सबसे ज़्यादा मायने रखते हैं। एक योजना उन लोगों के साथ बाँटें जिन पर भरोसा है, और जितना बोलें उतना सुनें भी। अलग सोचना आपकी ताकत है — दयालुता वाली स्वतंत्रता को साथ मिलता है।",
    remedyEn: "Write down one idea this week and take its smallest first step.",
    remedyHi: "इस हफ्ते एक विचार लिख लें और उसका सबसे छोटा पहला कदम उठाएँ।",
  },
  pisces: {
    focusEn: "Dream, then do one gentle thing.",
    focusHi: "सपने देखें, फिर एक नरम काम करें।",
    guideEn:
      "Imagination is strong — give it one outlet. Paint, write, sing, or simply walk and dream. Protect your energy: one hour for yourself each day keeps your kindness from turning into exhaustion.",
    guideHi:
      "कल्पना प्रबल है — उसे एक रास्ता दें। पेंट करें, लिखें, गाएँ, या बस चलें और सपने देखें। अपनी ऊर्जा बचाएँ: रोज़ अपने लिए एक घंटा आपकी दयालुता को थकान में बदलने से रोकता है।",
    remedyEn: "Keep a small dream notebook by your bed, and write one line each night.",
    remedyHi: "अपने बिस्तर के पास एक छोटी सपनों की नोटबुक रखें, और हर रात एक लाइन लिखें।",
  },
};

/** Full Moon kis rashi me hai — us rashi ka rang kya jagata hai. */
const FULL_MOON_LINES: Record<string, { en: string; hi: string }> = {
  aries: { en: "it lights up courage and fresh starts", hi: "यह साहस और नई शुरुआत को रोशन करती है" },
  taurus: { en: "it lights up comfort, steady money and solid ground", hi: "यह सुकून, स्थिर पैसे और मज़बूत ज़मीन को रोशन करती है" },
  gemini: { en: "it lights up conversation, curiosity and new learning", hi: "यह बातचीत, जिज्ञासा और नई सीख को रोशन करती है" },
  cancer: { en: "it lights up home, family and warm feelings", hi: "यह घर, परिवार और गर्म भावनाओं को रोशन करती है" },
  leo: { en: "it lights up warmth, generous hearts and quiet pride", hi: "यह गर्मजोशी, उदार दिलों और शांत गर्व को रोशन करती है" },
  virgo: { en: "it lights up care, detail and healthy routine", hi: "यह देखभाल, बारीकी और स्वस्थ दिनचर्या को रोशन करती है" },
  libra: { en: "it lights up fairness, partnership and balance", hi: "यह निष्पक्षता, साझेदारी और संतुलन को रोशन करती है" },
  scorpio: { en: "it lights up depth, honesty and letting go", hi: "यह गहराई, ईमानदारी और छोड़ने की ताकत को रोशन करती है" },
  sagittarius: { en: "it lights up hope, travel and big dreams", hi: "यह उम्मीद, यात्रा और बड़े सपनों को रोशन करती है" },
  capricorn: { en: "it lights up patience, plans and steady work", hi: "यह धैर्य, योजनाओं और स्थिर काम को रोशन करती है" },
  aquarius: { en: "it lights up friendship, ideas and new thinking", hi: "यह दोस्ती, विचारों और नई सोच को रोशन करती है" },
  pisces: { en: "it lights up dreams, kindness and quiet rest", hi: "यह सपनों, दयालुता और शांत आराम को रोशन करती है" },
};

/** Jupiter ka rang — sirf 3 rashiyan (Gemini → Cancer → Leo). */
const JUPITER_LINES: Record<string, { en: string; hi: string }> = {
  gemini: {
    en: "Jupiter in Gemini favours learning, honest talk and new connections",
    hi: "मिथुन में गुरु सीखने, ईमानदार बातचीत और नए संपर्कों को बल देता है",
  },
  cancer: {
    en: "Jupiter in Cancer favours home, family warmth and caring for loved ones",
    hi: "कर्क में गुरु घर, परिवार की गर्मजोशी और अपनों की देखभाल को बल देता है",
  },
  leo: {
    en: "Jupiter in Leo favours generous leadership, creativity and warm hearts",
    hi: "सिंह में गुरु उदार नेतृत्व, रचनात्मकता और गर्म दिलों को बल देता है",
  },
};

/** Saturn ka rang — sirf 2 rashiyan (Pisces → Aries). */
const SATURN_LINES: Record<string, { en: string; hi: string }> = {
  pisces: {
    en: "Saturn in Pisces asks for gentle discipline — rest well, keep promises small and steady",
    hi: "मीन में शनि हल्का अनुशासन माँगता है — अच्छी तरह आराम करें, वादे छोटे और स्थिर रखें",
  },
  aries: {
    en: "Saturn in Aries asks for patient courage — start slowly and finish what you begin",
    hi: "मेष में शनि धैर्यपूर्ण साहस माँगता है — धीरे शुरू करें और जो शुरू करें उसे पूरा करें",
  },
};

/** Is mahine ka transit backdrop — ek vakya (en/hi). */
export function monthlyBackdropLine(month: DatedMonth, lang: string): string {
  if (isLocalLang(lang)) {
    const d = LOCAL[lang];
    return d.backdrop
      .replaceAll("{sign}", localSignName(month.fullMoonSign, lang))
      .replaceAll("{fm}", d.fullMoon[SIGN_ORDER.indexOf(month.fullMoonSign)])
      .replaceAll("{jup}", d.jupiter[month.jupiterSign as keyof typeof d.jupiter] ?? "")
      .replaceAll("{sat}", d.saturn[month.saturnSign as keyof typeof d.saturn] ?? "");
  }
  const cl = lang === "hi" ? "hi" : "en";
  const fm = FULL_MOON_LINES[month.fullMoonSign]?.[cl] ?? "";
  const jup = JUPITER_LINES[month.jupiterSign]?.[cl] ?? "";
  const sat = SATURN_LINES[month.saturnSign]?.[cl] ?? "";
  const fmName = signDisplayName(month.fullMoonSign, lang);
  if (cl === "hi") {
    return `इस महीने पूर्णिमा ${fmName} में है — ${fm}। ${jup}, और ${sat}।`;
  }
  return `The Full Moon shines in ${fmName} — ${fm}. ${jup}, and ${sat}.`;
}

/** Is mahina + rashi ka content (en/hi) — nahi mila to undefined. */
export function getMonthlyDatedContent(
  monthSlug: string,
  signSlug: string,
): MonthlyDatedContentLang | undefined {
  const month = getDatedMonth(monthSlug);
  const profile = SIGN_PROFILES[signSlug];
  if (!month || !profile) return undefined;
  const backdropEn = monthlyBackdropLine(month, "en");
  const backdropHi = monthlyBackdropLine(month, "hi");
  const signIdx = SIGN_ORDER.indexOf(signSlug);
  const local = {} as Record<LocalLang, MonthlyDatedContent>;
  for (const lang of LOCAL_LANGS) {
    const d = LOCAL[lang];
    const p = d.signProfiles[signIdx];
    const mb = d.monthBlocks[month.month - 1];
    local[lang] = {
      focus: `${p.focus} ${mb.theme}`,
      guidance: `${p.guide} ${mb.guide} ${monthlyBackdropLine(month, lang)}`,
      remedy: `${p.remedy} ${mb.remedy}`,
    };
  }
  return {
    ...local,
    en: {
      focus: `${profile.focusEn} ${month.themeEn}`,
      guidance: `${profile.guideEn} ${month.guideEn} ${backdropEn}`,
      remedy: `${profile.remedyEn} ${month.remedyEn}`,
    },
    hi: {
      focus: `${profile.focusHi} ${month.themeHi}`,
      guidance: `${profile.guideHi} ${month.guideHi} ${backdropHi}`,
      remedy: `${profile.remedyHi} ${month.remedyHi}`,
    },
  };
}

/** Dated sign page ka meta title — mahina + rashi, har page alag.
 *  Content refresh 2026-12-29 (Three Kings): title me search shabd
 *  "Free Rashifal / मुफ्त" joda, taaki "leo jan 2027 horoscope" jaisi
 *  search se title aur saaf match kare. */
export function monthlyDatedMetaTitle(month: DatedMonth, sign: MonthlyDatedSign, lang: string): string {
  if (lang === "hi") {
    return `${sign.hindiName} मासिक राशिफल ${month.labelHi} — मुफ्त`;
  }
  if (lang === "hinglish") {
    return `${SIGN_ROMAN_NAMES[sign.slug] || sign.slug} Rashi ${month.labelEn} Rashifal — Monthly Horoscope Free`;
  }
  if (isLocalLang(lang)) {
    return `${localSignName(sign.slug, lang)} ${MONTHLY_NAME_LOCAL[lang]} ${monthLabelFor(month, lang)} — FREE`;
  }
  return `${signDisplayName(sign.slug, "en")} Monthly Horoscope ${month.labelEn} — Free Rashifal`;
}

/** Page ka pehla paragraph (Three Kings refresh 2026-12-29): H1 ke turant
 *  neeche rashi + mahina + horoscope/rashifal shabd ke saath naukri-paisa,
 *  prem-shaadi aur sehat — wahi baatein jo log search karke aate hain.
 *  Koi pakka daava, darr ya keemat nahi. */
export function monthlyDatedIntro(month: DatedMonth, sign: MonthlyDatedSign, lang: string): string {
  if (lang === "hi") {
    return `${sign.hindiName} मासिक राशिफल ${month.labelHi} में नौकरी और पैसे, प्रेम और शादी, और सेहत — तीनों पर शांत, उम्मीद भरा मार्गदर्शन मिलेगा। ${month.themeHi}`;
  }
  if (lang === "hinglish") {
    const roman = SIGN_ROMAN_NAMES[sign.slug] || sign.slug;
    return `${roman} Rashi ${month.labelEn} Rashifal me naukri aur paisa, prem aur shaadi, aur sehat — teeno par saaf, ummeed bhara margdarshan milega. Is mahine ka rang shant aur sthir hai, ek-ek kadam karke aage badhna sabse achha rahega.`;
  }
  if (isLocalLang(lang)) {
    return LOCAL[lang].monthlyIntro
      .replaceAll("{sign}", localSignName(sign.slug, lang))
      .replaceAll("{month}", monthLabelFor(month, lang));
  }
  const name = signDisplayName(sign.slug, "en");
  return `Your ${name} monthly horoscope for ${month.labelEn} covers career and money, love and marriage, and health — calm, hopeful guidance for the whole month. ${month.themeEn}`;
}

/** Dated sign page ka meta description — rashi ka us mahine ka focus. */
export function monthlyDatedMetaDescription(month: DatedMonth, signSlug: string, lang: string): string {
  if (lang === "hinglish") {
    const roman = SIGN_ROMAN_NAMES[signSlug] || signSlug;
    return `${roman} Rashi ${month.labelEn} Rashifal: naukri, paisa, prem, shaadi aur sehat ka poora haal aur saral upay. GitaTalk par bilkul FREE masik rashifal, shant aur ummeed bhara margdarshan.`;
  }
  const content = getMonthlyDatedContent(month.slug, signSlug);
  const cl: MonthlyContentLang = isLocalLang(lang) ? lang : lang === "hi" ? "hi" : "en";
  const focus = content?.[cl].focus ?? "";
  const suffix = isLocalLang(cl)
    ? LOCAL[cl].monthlyMetaSuffix
    : cl === "hi"
      ? " GitaTalk पर मुफ्त मासिक राशिफल — शांत, उम्मीद भरा मार्गदर्शन।"
      : " Free monthly rashifal on GitaTalk — calm, hopeful guidance.";
  return `${focus}${suffix}`;
}

/** Index + sign page ki ek clean FREE line — en + hi. */
export const MONTHLY_DATED_FREE_LINE: Record<MonthlyContentLang | "hinglish", string> = {
  en: "Monthly rashifal is completely FREE — pick a month and your sign to read the guidance.",
  hi: "मासिक राशिफल बिल्कुल FREE है — महीना और अपनी राशि चुनें और मार्गदर्शन पढ़ें।",
  hinglish: "Masik rashifal bilkul FREE hai — mahina aur apni rashi chunein aur margdarshan padhein.",
  te: LOCAL.te.monthlyFree, ta: LOCAL.ta.monthlyFree, kn: LOCAL.kn.monthlyFree,
  bn: LOCAL.bn.monthlyFree, mr: LOCAL.mr.monthlyFree, gu: LOCAL.gu.monthlyFree,
  ml: LOCAL.ml.monthlyFree,
};
