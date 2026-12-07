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
 * - Language (SANNI rule, 2026-12-05): full copy in ALL 10 supported
 *   languages. The page must show fully in the language the user
 *   chose — Hindi must never leak into another language, and no
 *   language falls back to Hindi. English technical terms (Lagna,
 *   Moon Sign, Nakshatra, Dasha, Kundli, FREE) stay as written.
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

export type KundliCopyLang =
  | "hi"
  | "hinglish"
  | "en"
  | "te"
  | "ta"
  | "kn"
  | "bn"
  | "mr"
  | "gu"
  | "ml";

/** The 10 supported languages; anything else falls back to "en" — never Hindi. */
export function resolveKundliCopyLang(
  lang: string | null | undefined,
): KundliCopyLang {
  if (
    lang === "hi" ||
    lang === "hinglish" ||
    lang === "en" ||
    lang === "te" ||
    lang === "ta" ||
    lang === "kn" ||
    lang === "bn" ||
    lang === "mr" ||
    lang === "gu" ||
    lang === "ml"
  )
    return lang;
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
  te: {
    marriage: "వివాహం",
    career: "వృత్తి / ఉద్యోగం",
    money: "డబ్బు",
    health: "ఆరోగ్యం",
  },
  ta: {
    marriage: "திருமணம்",
    career: "தொழில் / வேலை",
    money: "பணம்",
    health: "ஆரோக்கியம்",
  },
  kn: {
    marriage: "ಮದುವೆ",
    career: "ವೃತ್ತಿ / ಉದ್ಯೋಗ",
    money: "ಹಣ",
    health: "ಆರೋಗ್ಯ",
  },
  bn: {
    marriage: "বিয়ে",
    career: "পেশা / চাকরি",
    money: "টাকা",
    health: "স্বাস্থ্য",
  },
  mr: {
    marriage: "लग्न",
    career: "करिअर / नोकरी",
    money: "पैसा",
    health: "आरोग्य",
  },
  gu: {
    marriage: "લગ્ન",
    career: "કારકિર્દી / નોકરી",
    money: "પૈસા",
    health: "આરોગ્ય",
  },
  ml: {
    marriage: "വിവാഹം",
    career: "തൊഴിൽ / ജോലി",
    money: "പണം",
    health: "ആരോഗ്യം",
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
  te: {
    title: "ముందు మీ చింత ఏమిటో చెప్పండి — తర్వాత మీ Kundli నుండి ఏం చేయాలో అర్థం చేసుకుందాం.",
    sub: "Lagna, Moon Sign, Nakshatra మరియు Dasha — అన్నీ లెక్కించబడ్డాయి, సులభమైన మాటల్లో. భయం లేదు, స్పష్టమైన సమాధానం మాత్రమే.",
    trust: "Kundli ఒక మార్గదర్శి, తీర్పు కాదు. పూర్తి నివేదికలో ఏది మంచిదో, దేనికి జాగ్రత్త అవసరమో, తర్వాత ఏం చేయాలో — అన్నీ సులభమైన మాటల్లో ఉంటాయి.",
  },
  ta: {
    title: "முதலில் உங்கள் கவலை என்னவென்று சொல்லுங்கள் — பிறகு உங்கள் Kundli-யிலிருந்து அடுத்து என்ன செய்ய வேண்டும் என்று புரிந்துகொள்வோம்.",
    sub: "Lagna, Moon Sign, Nakshatra மற்றும் Dasha — அனைத்தும் கணக்கிடப்பட்டவை, எளிய வார்த்தைகளில். பயம் இல்லை, தெளிவான பதில் மட்டுமே.",
    trust: "Kundli ஒரு வழிகாட்டி, தீர்ப்பு அல்ல. முழு அறிக்கையில் எது நல்லது, எதில் கவனம் தேவை, அடுத்து என்ன செய்ய வேண்டும் என்பது — அனைத்தும் எளிய வார்த்தைகளில் இருக்கும்.",
  },
  kn: {
    title: "ಮೊದಲು ನಿಮ್ಮ ಚಿಂತೆ ಏನೆಂದು ಹೇಳಿ — ಆಮೇಲೆ ನಿಮ್ಮ Kundli ಯಿಂದ ಮುಂದೆ ಏನು ಮಾಡಬೇಕೆಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳೋಣ.",
    sub: "Lagna, Moon Sign, Nakshatra ಮತ್ತು Dasha — ಎಲ್ಲವೂ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ, ಸರಳ ಪದಗಳಲ್ಲಿ. ಭಯವಿಲ್ಲ, ಸ್ಪಷ್ಟ ಉತ್ತರ ಮಾತ್ರ.",
    trust: "Kundli ಒಂದು ಮಾರ್ಗದರ್ಶಿ, ತೀರ್ಪಲ್ಲ. ಪೂರ್ಣ ವರದಿಯಲ್ಲಿ ಏನು ಒಳ್ಳೆಯದು, ಯಾವುದಕ್ಕೆ ಕಾಳಜಿ ಬೇಕು, ಮುಂದೆ ಏನು ಮಾಡಬೇಕು — ಎಲ್ಲವೂ ಸರಳ ಪದಗಳಲ್ಲಿ ಇರುತ್ತದೆ.",
  },
  bn: {
    title: "প্রথমে আপনার চিন্তা কী, তা বলুন — তারপর আপনার Kundli থেকে বুঝে নিই, এরপর কী করতে হবে।",
    sub: "Lagna, Moon Sign, Nakshatra এবং Dasha — সবই হিসাব করা, সহজ কথায়। ভয় নেই, শুধু স্পষ্ট উত্তর।",
    trust: "Kundli একটি পথনির্দেশক, রায় নয়। পুরো রিপোর্টে কী ভালো, কিসে যত্ন দরকার, আর এরপর কী করতে হবে — সবই সহজ কথায় থাকবে।",
  },
  mr: {
    title: "पहिले तुमची चिंता काय आहे ते सांगा — मग तुमच्या Kundli वरून पुढे काय करायचं ते समजून घेऊ.",
    sub: "Lagna, Moon Sign, Nakshatra आणि Dasha — सगळं मोजून काढलेलं, सोप्या शब्दांत. भीती नाही, फक्त स्पष्ट उत्तर.",
    trust: "Kundli ही मार्गदर्शक आहे, निकाल नाही. संपूर्ण अहवालात काय चांगलं आहे, कशाची काळजी घ्यायची आहे, आणि पुढे काय करायचं आहे — हे सगळं सोप्या शब्दांत असेल.",
  },
  gu: {
    title: "પહેલા તમારી ચિંતા શું છે તે કહો — પછી તમારી Kundli પરથી આગળ શું કરવું તે સમજીએ.",
    sub: "Lagna, Moon Sign, Nakshatra અને Dasha — બધું ગણતરીથી, સરળ શબ્દોમાં. ડર નથી, ફક્ત સ્પષ્ટ જવાબ.",
    trust: "Kundli એક માર્ગદર્શક છે, ચુકાદો નથી. સંપૂર્ણ રિપોર્ટમાં શું સારું છે, શેની કાળજી રાખવી, અને આગળ શું કરવું — બધું સરળ શબ્દોમાં હશે.",
  },
  ml: {
    title: "ആദ്യം നിങ്ങളുടെ വിഷമം എന്താണെന്ന് പറയൂ — പിന്നെ നിങ്ങളുടെ Kundli യിൽ നിന്ന് അടുത്തതായി എന്ത് ചെയ്യണമെന്ന് മനസ്സിലാക്കാം.",
    sub: "Lagna, Moon Sign, Nakshatra, Dasha — എല്ലാം കണക്കുകൂട്ടിയത്, ലളിതമായ വാക്കുകളിൽ. ഭയമില്ല, വ്യക്തമായ ഉത്തരം മാത്രം.",
    trust: "Kundli ഒരു വഴികാട്ടിയാണ്, വിധിയല്ല. മുഴുവൻ റിപ്പോർട്ടിലും എന്താണ് നല്ലത്, എന്തിന് ശ്രദ്ധ വേണം, അടുത്തതായി എന്ത് ചെയ്യണം — എല്ലാം ലളിതമായ വാക്കുകളിൽ ഉണ്ടാകും.",
  },
};

export function kundliHook(lang: string | null | undefined): {
  title: string;
  sub: string;
  trust: string;
} {
  return HOOK[resolveKundliCopyLang(lang)];
}

const WORRY_QUESTION: Record<KundliCopyLang, string> = {
  hi: "आपको सबसे ज़्यादा किस बात की चिंता है?",
  hinglish: "Aapko sabse zyada kis baat ki chinta hai?",
  en: "What worries you the most?",
  te: "మిమ్మల్ని ఎక్కువగా చింతిస్తున్నది ఏమిటి?",
  ta: "உங்களை மிகவும் கவலைப்படுத்துவது எது?",
  kn: "ನಿಮಗೆ ಹೆಚ್ಚು ಚಿಂತೆ ಮಾಡುವುದು ಯಾವುದು?",
  bn: "আপনাকে সবচেয়ে বেশি কী চিন্তায় ফেলছে?",
  mr: "तुम्हाला सगळ्यात जास्त चिंता कशाची वाटते?",
  gu: "તમને સૌથી વધુ ચિંતા શેની છે?",
  ml: "നിങ്ങളെ ഏറ്റവും കൂടുതൽ വിഷമിപ്പിക്കുന്നത് എന്താണ്?",
};

export function kundliWorryQuestion(lang: string | null | undefined): string {
  return WORRY_QUESTION[resolveKundliCopyLang(lang)];
}

/** One-line reassurance shown before the chart — never a verdict, never fear. */
const REASSURANCE: Record<KundliCopyLang, string> = {
  hi: "GitaTalk — aapka apna Vedic jyotishi, jo aapko insaan ki tarah samajhta hai। Aapki Kundli khagoliya ganana (astronomy-engine), Lahiri ayanamsha aur Vimshottari Dasha se bani hai — Lagna, Chandra Rashi, Nakshatra aur Dasha, sab saaf shabdon mein। Isse aap apne grah, dasha aur sawaalon ko saaf samajh sakte hain — aur aage ka rasta chun sakte hain।",
  hinglish: "GitaTalk — aapka apna Vedic jyotishi, jo aapko insaan ki tarah samajhta hai. Aapki Kundli khagoliya ganana (astronomy-engine), Lahiri ayanamsha aur Vimshottari Dasha se bani hai — Lagna, Moon Sign, Nakshatra aur Dasha, sab saaf shabdon mein. Isse aap apne grah, dasha aur sawaalon ko saaf samajh sakte hain — aur aage ka rasta chun sakte hain.",
  en: "GitaTalk — your own Vedic astrologer, who understands you like a human. Your Kundli is calculated with the astronomy engine, Lahiri ayanamsha and Vimshottari Dasha — Lagna, Moon Sign, Nakshatra and Dasha, all in simple words. With it, you can clearly understand your planets, your dasha and your questions — and choose the way ahead.",
  te: "GitaTalk — మీ సొంత Vedic జ్యోతిషి, మిమ్మల్ని మనిషిలా అర్థం చేసుకుంటుంది. మీ Kundli ఖగోళ గణన (astronomy-engine), Lahiri ayanamsha మరియు Vimshottari Dasha తో తయారైంది — Lagna, Moon Sign, Nakshatra మరియు Dasha, అన్నీ సులభమైన మాటల్లో. దీనితో మీ గ్రహాలు, దశ మరియు మీ ప్రశ్నలను స్పష్టంగా అర్థం చేసుకోవచ్చు — ముందుకు వెళ్ళే దారిని ఎంచుకోవచ్చు.",
  ta: "GitaTalk — உங்கள் சொந்த Vedic ஜோதிடர், உங்களை ஒரு மனிதரைப் போல புரிந்துகொள்கிறார். உங்கள் Kundli வானியல் கணக்கீடு (astronomy-engine), Lahiri ayanamsha மற்றும் Vimshottari Dasha மூலம் உருவாக்கப்பட்டது — Lagna, Moon Sign, Nakshatra மற்றும் Dasha, அனைத்தும் எளிய வார்த்தைகளில். இதன் மூலம் உங்கள் கிரகங்கள், தசா மற்றும் உங்கள் கேள்விகளைத் தெளிவாகப் புரிந்துகொண்டு, முன்னோக்கிய பாதையைத் தேர்வு செய்யலாம்.",
  kn: "GitaTalk — ನಿಮ್ಮ ಸ್ವಂತ Vedic ಜ್ಯೋತಿಷಿ, ನಿಮ್ಮನ್ನು ಮನುಷ್ಯನಂತೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ. ನಿಮ್ಮ Kundli ಖಗೋಳ ಗಣನೆ (astronomy-engine), Lahiri ayanamsha ಮತ್ತು Vimshottari Dasha ದಿಂದ ತಯಾರಾಗಿದೆ — Lagna, Moon Sign, Nakshatra ಮತ್ತು Dasha, ಎಲ್ಲವೂ ಸರಳ ಪದಗಳಲ್ಲಿ. ಇದರಿಂದ ನಿಮ್ಮ ಗ್ರಹಗಳು, ದಶೆ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಂಡು, ಮುಂದಿನ ದಾರಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು.",
  bn: "GitaTalk — আপনার নিজের Vedic জ্যোতিষী, যিনি আপনাকে মানুষের মতো বোঝেন। আপনার Kundli জ্যোতির্বিজ্ঞান গণনা (astronomy-engine), Lahiri ayanamsha এবং Vimshottari Dasha দিয়ে তৈরি — Lagna, Moon Sign, Nakshatra এবং Dasha, সব সহজ কথায়। এর মাধ্যমে আপনি আপনার গ্রহ, দশা এবং প্রশ্নগুলো স্পষ্টভাবে বুঝতে পারবেন — আর সামনের পথ বেছে নিতে পারবেন।",
  mr: "GitaTalk — तुमचा स्वतःचा Vedic ज्योतिषी, जो तुम्हाला माणसासारखा समजून घेतो। तुमची Kundli खगोलशास्त्रीय गणना (astronomy-engine), Lahiri ayanamsha आणि Vimshottari Dasha ने बनली आहे — Lagna, Chandra Rashi, Nakshatra आणि Dasha, सगळं सोप्या शब्दांत। यातून तुमचे ग्रह, दशा आणि तुमचे प्रश्न स्पष्ट समजतील — आणि पुढचा रस्ता निवडता येईल।",
  gu: "GitaTalk — તમારા પોતાના Vedic જ્યોતિષી, જે તમને માણસની જેમ સમજે છે. તમારી Kundli ખગોળશાસ્ત્રીય ગણતરી (astronomy-engine), Lahiri ayanamsha અને Vimshottari Dasha થી બની છે — Lagna, Moon Sign, Nakshatra અને Dasha, બધું સરળ શબ્દોમાં. આનાથી તમારા ગ્રહો, દશા અને તમારા પ્રશ્નો સ્પષ્ટ સમજાશે — અને આગળનો રસ્તો પસંદ કરી શકશો.",
  ml: "GitaTalk — നിങ്ങളുടെ സ്വന്തം Vedic ജ്യോതിഷി, നിങ്ങളെ ഒരു മനുഷ്യനെപ്പോലെ മനസ്സിലാക്കുന്നു. നിങ്ങളുടെ Kundli ജ്യോതിശാസ്ത്ര ഗണന (astronomy-engine), Lahiri ayanamsha, Vimshottari Dasha എന്നിവയാൽ തയ്യാറാക്കിയതാണ് — Lagna, Moon Sign, Nakshatra, Dasha, എല്ലാം ലളിതമായ വാക്കുകളിൽ. ഇതിലൂടെ നിങ്ങളുടെ ഗ്രഹങ്ങൾ, ദശ, ചോദ്യങ്ങൾ എന്നിവ വ്യക്തമായി മനസ്സിലാക്കാം — മുന്നോട്ടുള്ള വഴി തിരഞ്ഞെടുക്കാം.",
};

export function kundliReassurance(lang: string | null | undefined): string {
  return REASSURANCE[resolveKundliCopyLang(lang)];
}

/** PDF branding — printed at the end of the Kundli result (and shown
 * subtly on screen), so the PDF says who made it: GitaTalk, gitatalk.in. */
const PDF_CREDIT: Record<KundliCopyLang, string> = {
  hi: "Ye Kundli GitaTalk dwara taiyar ki gayi hai — gitatalk.in",
  hinglish: "Ye Kundli GitaTalk dwara taiyar ki gayi hai — gitatalk.in",
  en: "This Kundli was prepared by GitaTalk — gitatalk.in",
  te: "ఈ Kundli GitaTalk ద్వారా తయారు చేయబడింది — gitatalk.in",
  ta: "இந்த Kundli GitaTalk-ஆல் தயாரிக்கப்பட்டது — gitatalk.in",
  kn: "ಈ Kundli ಯನ್ನು GitaTalk ತಯಾರಿಸಿದೆ — gitatalk.in",
  bn: "এই Kundli GitaTalk দ্বারা তৈরি — gitatalk.in",
  mr: "ही Kundli GitaTalk ने तयार केली आहे — gitatalk.in",
  gu: "આ Kundli GitaTalk દ્વારા તૈયાર કરવામાં આવી છે — gitatalk.in",
  ml: "ഈ Kundli GitaTalk തയ്യാറാക്കിയതാണ് — gitatalk.in",
};

export function kundliPdfCredit(lang: string | null | undefined): string {
  return PDF_CREDIT[resolveKundliCopyLang(lang)];
}

/** Exactly ONE next step — from the worry first. */
const NEXT_STEP: Record<KundliCopyLang, Record<KundliWorryId | "default", string>> = {
  hi: {
    marriage: "आज का एक step: अपनी कुंडली का 7th house (विवाह) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।",
    career: "आज का एक step: अपनी कुंडली का 10th house (career) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।",
    money: "आज का एक step: अपनी कुंडली का 2nd/11th house (धन) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।",
    health: "आज का एक step: अपनी कुंडली का 6th house (health) और दशा — Gita ji से एक साफ़ सवाल पूछो, पहली chat FREE है।",
    default: "आज का एक step: Gita ji से बात करके अपना सवाल साफ़ शब्दों में पूछो — पहली chat FREE है।",
  },
  hinglish: {
    marriage: "Aaj ka ek step: apni kundli ka 7th house (vivah) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.",
    career: "Aaj ka ek step: apni kundli ka 10th house (career) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.",
    money: "Aaj ka ek step: apni kundli ka 2nd/11th house (dhan) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.",
    health: "Aaj ka ek step: apni kundli ka 6th house (health) aur dasha — Gita ji se ek saaf sawaal poochho, pehli chat FREE hai.",
    default: "Aaj ka ek step: Gita ji se baat karke apna sawaal saaf shabdon me poochho — pehli chat FREE hai.",
  },
  en: {
    marriage: "One step for today: ask Gita ji one clear question about your 7th house (marriage) and dasha — the first chat is FREE.",
    career: "One step for today: ask Gita ji one clear question about your 10th house (career) and dasha — the first chat is FREE.",
    money: "One step for today: ask Gita ji one clear question about your 2nd/11th house (money) and dasha — the first chat is FREE.",
    health: "One step for today: ask Gita ji one clear question about your 6th house (health) and dasha — the first chat is FREE.",
    default: "One step for today: ask Gita ji your question in plain words — the first chat is FREE.",
  },
  te: {
    marriage: "ఈ రోజు కోసం ఒక అడుగు: మీ 7th house (marriage) మరియు dasha గురించి Gita ji ని ఒక స్పష్టమైన ప్రశ్న అడగండి — the first chat is FREE.",
    career: "ఈ రోజు కోసం ఒక అడుగు: మీ 10th house (career) మరియు dasha గురించి Gita ji ని ఒక స్పష్టమైన ప్రశ్న అడగండి — the first chat is FREE.",
    money: "ఈ రోజు కోసం ఒక అడుగు: మీ 2nd/11th house (money) మరియు dasha గురించి Gita ji ని ఒక స్పష్టమైన ప్రశ్న అడగండి — the first chat is FREE.",
    health: "ఈ రోజు కోసం ఒక అడుగు: మీ 6th house (health) మరియు dasha గురించి Gita ji ని ఒక స్పష్టమైన ప్రశ్న అడగండి — the first chat is FREE.",
    default: "ఈ రోజు కోసం ఒక అడుగు: మీ ప్రశ్నను సాదా మాటల్లో Gita ji ని అడగండి — the first chat is FREE.",
  },
  ta: {
    marriage: "இன்றைக்கு ஒரு படி: உங்கள் 7th house (marriage) மற்றும் dasha பற்றி Gita ji-யிடம் ஒரு தெளிவான கேள்வி கேளுங்கள் — the first chat is FREE.",
    career: "இன்றைக்கு ஒரு படி: உங்கள் 10th house (career) மற்றும் dasha பற்றி Gita ji-யிடம் ஒரு தெளிவான கேள்வி கேளுங்கள் — the first chat is FREE.",
    money: "இன்றைக்கு ஒரு படி: உங்கள் 2nd/11th house (money) மற்றும் dasha பற்றி Gita ji-யிடம் ஒரு தெளிவான கேள்வி கேளுங்கள் — the first chat is FREE.",
    health: "இன்றைக்கு ஒரு படி: உங்கள் 6th house (health) மற்றும் dasha பற்றி Gita ji-யிடம் ஒரு தெளிவான கேள்வி கேளுங்கள் — the first chat is FREE.",
    default: "இன்றைக்கு ஒரு படி: உங்கள் கேள்வியை எளிய வார்த்தைகளில் Gita ji-யிடம் கேளுங்கள் — the first chat is FREE.",
  },
  kn: {
    marriage: "ಇಂದಿಗೆ ಒಂದು ಹೆಜ್ಜೆ: ನಿಮ್ಮ 7th house (marriage) ಮತ್ತು dasha ಬಗ್ಗೆ Gita ji ಅವರನ್ನು ಒಂದು ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ — the first chat is FREE.",
    career: "ಇಂದಿಗೆ ಒಂದು ಹೆಜ್ಜೆ: ನಿಮ್ಮ 10th house (career) ಮತ್ತು dasha ಬಗ್ಗೆ Gita ji ಅವರನ್ನು ಒಂದು ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ — the first chat is FREE.",
    money: "ಇಂದಿಗೆ ಒಂದು ಹೆಜ್ಜೆ: ನಿಮ್ಮ 2nd/11th house (money) ಮತ್ತು dasha ಬಗ್ಗೆ Gita ji ಅವರನ್ನು ಒಂದು ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ — the first chat is FREE.",
    health: "ಇಂದಿಗೆ ಒಂದು ಹೆಜ್ಜೆ: ನಿಮ್ಮ 6th house (health) ಮತ್ತು dasha ಬಗ್ಗೆ Gita ji ಅವರನ್ನು ಒಂದು ಸ್ಪಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ — the first chat is FREE.",
    default: "ಇಂದಿಗೆ ಒಂದು ಹೆಜ್ಜೆ: ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸರಳ ಪದಗಳಲ್ಲಿ Gita ji ಅವರನ್ನು ಕೇಳಿ — the first chat is FREE.",
  },
  bn: {
    marriage: "আজকের জন্য একটি ধাপ: আপনার 7th house (marriage) এবং dasha নিয়ে Gita ji-কে একটি স্পষ্ট প্রশ্ন করুন — the first chat is FREE.",
    career: "আজকের জন্য একটি ধাপ: আপনার 10th house (career) এবং dasha নিয়ে Gita ji-কে একটি স্পষ্ট প্রশ্ন করুন — the first chat is FREE.",
    money: "আজকের জন্য একটি ধাপ: আপনার 2nd/11th house (money) এবং dasha নিয়ে Gita ji-কে একটি স্পষ্ট প্রশ্ন করুন — the first chat is FREE.",
    health: "আজকের জন্য একটি ধাপ: আপনার 6th house (health) এবং dasha নিয়ে Gita ji-কে একটি স্পষ্ট প্রশ্ন করুন — the first chat is FREE.",
    default: "আজকের জন্য একটি ধাপ: আপনার প্রশ্নটি সহজ কথায় Gita ji-কে করুন — the first chat is FREE.",
  },
  mr: {
    marriage: "आजचं एक पाऊल: तुमच्या 7th house (marriage) आणि dasha बद्दल Gita ji यांना एक स्पष्ट प्रश्न विचारा — the first chat is FREE.",
    career: "आजचं एक पाऊल: तुमच्या 10th house (career) आणि dasha बद्दल Gita ji यांना एक स्पष्ट प्रश्न विचारा — the first chat is FREE.",
    money: "आजचं एक पाऊल: तुमच्या 2nd/11th house (money) आणि dasha बद्दल Gita ji यांना एक स्पष्ट प्रश्न विचारा — the first chat is FREE.",
    health: "आजचं एक पाऊल: तुमच्या 6th house (health) आणि dasha बद्दल Gita ji यांना एक स्पष्ट प्रश्न विचारा — the first chat is FREE.",
    default: "आजचं एक पाऊल: तुमचा प्रश्न सोप्या शब्दांत Gita ji यांना विचारा — the first chat is FREE.",
  },
  gu: {
    marriage: "આજ માટે એક પગલું: તમારા 7th house (marriage) અને dasha વિશે Gita ji ને એક સ્પષ્ટ પ્રશ્ન પૂછો — the first chat is FREE.",
    career: "આજ માટે એક પગલું: તમારા 10th house (career) અને dasha વિશે Gita ji ને એક સ્પષ્ટ પ્રશ્ન પૂછો — the first chat is FREE.",
    money: "આજ માટે એક પગલું: તમારા 2nd/11th house (money) અને dasha વિશે Gita ji ને એક સ્પષ્ટ પ્રશ્ન પૂછો — the first chat is FREE.",
    health: "આજ માટે એક પગલું: તમારા 6th house (health) અને dasha વિશે Gita ji ને એક સ્પષ્ટ પ્રશ્ન પૂછો — the first chat is FREE.",
    default: "આજ માટે એક પગલું: તમારો પ્રશ્ન સાદા શબ્દોમાં Gita ji ને પૂછો — the first chat is FREE.",
  },
  ml: {
    marriage: "ഇന്നത്തേക്ക് ഒരു ഘട്ടം: നിങ്ങളുടെ 7th house (marriage), dasha എന്നിവയെക്കുറിച്ച് Gita ji യോട് ഒരു വ്യക്തമായ ചോദ്യം ചോദിക്കൂ — the first chat is FREE.",
    career: "ഇന്നത്തേക്ക് ഒരു ഘട്ടം: നിങ്ങളുടെ 10th house (career), dasha എന്നിവയെക്കുറിച്ച് Gita ji യോട് ഒരു വ്യക്തമായ ചോദ്യം ചോദിക്കൂ — the first chat is FREE.",
    money: "ഇന്നത്തേക്ക് ഒരു ഘട്ടം: നിങ്ങളുടെ 2nd/11th house (money), dasha എന്നിവയെക്കുറിച്ച് Gita ji യോട് ഒരു വ്യക്തമായ ചോദ്യം ചോദിക്കൂ — the first chat is FREE.",
    health: "ഇന്നത്തേക്ക് ഒരു ഘട്ടം: നിങ്ങളുടെ 6th house (health), dasha എന്നിവയെക്കുറിച്ച് Gita ji യോട് ഒരു വ്യക്തമായ ചോദ്യം ചോദിക്കൂ — the first chat is FREE.",
    default: "ഇന്നത്തേക്ക് ഒരു ഘട്ടം: നിങ്ങളുടെ ചോദ്യം ലളിതമായ വാക്കുകളിൽ Gita ji യോട് ചോദിക്കൂ — the first chat is FREE.",
  },
};

export function kundliNextStepFor(
  worry: KundliWorryId | null | undefined,
  lang: string | null | undefined,
): string {
  const table = NEXT_STEP[resolveKundliCopyLang(lang)];
  if (worry === "marriage") return table.marriage;
  if (worry === "career") return table.career;
  if (worry === "money") return table.money;
  if (worry === "health") return table.health;
  return table.default;
}

/** Warm advance warning — shown BEFORE the guest fills the form. Login rule unchanged. */
const LOGIN_WARNING: Record<KundliCopyLang, string> = {
  hi: "Kundli save करने और astrologer से बात करने के लिए login चाहिए। Google से 1 click में हो जाएगा। Kundli में आपको 2 free generation मिलेंगे।",
  hinglish: "Kundli save karne aur astrologer se baat karne ke liye login chahiye. Google se 1 click me ho jayega. Kundli me aapko 2 free generation milenge.",
  en: "Login is needed to save your Kundli and talk to an astrologer. Google sign-in takes 1 click. You get 2 free generations for Kundli.",
  te: "మీ Kundli ని సేవ్ చేయడానికి మరియు astrologer తో మాట్లాడటానికి login అవసరం. Google sign-in 1 click లో అవుతుంది. Kundli కోసం మీకు 2 free generations లభిస్తాయి.",
  ta: "உங்கள் Kundli-யைச் சேமிக்கவும் astrologer-உடன் பேசவும் login தேவை. Google sign-in 1 click-இல் முடியும். Kundli-க்கு உங்களுக்கு 2 free generations கிடைக்கும்.",
  kn: "ನಿಮ್ಮ Kundli ಉಳಿಸಲು ಮತ್ತು astrologer ಜೊತೆ ಮಾತನಾಡಲು login ಬೇಕು. Google sign-in 1 click ನಲ್ಲಿ ಆಗುತ್ತದೆ. Kundli ಗಾಗಿ ನಿಮಗೆ 2 free generations ಸಿಗುತ್ತವೆ.",
  bn: "আপনার Kundli সংরক্ষণ করতে এবং astrologer-এর সঙ্গে কথা বলতে login দরকার। Google sign-in 1 click-এ হয়। Kundli-র জন্য আপনি 2টি free generation পাবেন।",
  mr: "तुमची Kundli जतन करण्यासाठी आणि astrologer शी बोलण्यासाठी login आवश्यक आहे. Google sign-in 1 click मध्ये होतं. Kundli साठी तुम्हाला 2 free generations मिळतात.",
  gu: "તમારી Kundli સાચવવા અને astrologer સાથે વાત કરવા માટે login જરૂરી છે. Google sign-in 1 click માં થાય છે. Kundli માટે તમને 2 free generations મળે છે.",
  ml: "നിങ്ങളുടെ Kundli സേവ് ചെയ്യാനും astrologer യോട് സംസാരിക്കാനും login ആവശ്യമാണ്. Google sign-in 1 click ൽ ആകും. Kundli ക്ക് നിങ്ങൾക്ക് 2 free generations ലഭിക്കും.",
};

export function kundliLoginWarning(lang: string | null | undefined): string {
  return LOGIN_WARNING[resolveKundliCopyLang(lang)];
}

const EMPTY_FORM_ERROR: Record<KundliCopyLang, string> = {
  hi: "कृपया अपना नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें — फिर कुंडली बनाएं।",
  hinglish: "Kripya apna naam, janm tithi, janm samay aur janm sthan sahi bharein — phir kundli banayein.",
  en: "Please fill in your name, birth date, birth time and birth place correctly — then generate your Kundli.",
  te: "దయచేసి మీ పేరు, birth date, birth time మరియు birth place సరిగ్గా నింపండి — తర్వాత మీ Kundli ని generate చేయండి.",
  ta: "தயவுசெய்து உங்கள் பெயர், birth date, birth time மற்றும் birth place ஆகியவற்றைச் சரியாக நிரப்புங்கள் — பிறகு உங்கள் Kundli-யை generate செய்யுங்கள்.",
  kn: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು, birth date, birth time ಮತ್ತು birth place ಅನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ — ಆಮೇಲೆ ನಿಮ್ಮ Kundli generate ಮಾಡಿ.",
  bn: "অনুগ্রহ করে আপনার নাম, birth date, birth time এবং birth place ঠিকভাবে লিখুন — তারপর আপনার Kundli generate করুন।",
  mr: "कृपया तुमचं नाव, birth date, birth time आणि birth place बरोबर भरा — मग तुमची Kundli generate करा.",
  gu: "કૃપા કરીને તમારું નામ, birth date, birth time અને birth place બરાબર ભરો — પછી તમારી Kundli generate કરો.",
  ml: "ദയവായി നിങ്ങളുടെ പേര്, birth date, birth time, birth place എന്നിവ ശരിയായി പൂരിപ്പിക്കൂ — പിന്നെ നിങ്ങളുടെ Kundli generate ചെയ്യൂ.",
};

export function kundliEmptyFormError(lang: string | null | undefined): string {
  return EMPTY_FORM_ERROR[resolveKundliCopyLang(lang)];
}

const CONSENT_ERROR: Record<KundliCopyLang, string> = {
  hi: "आगे बढ़ने के लिए कृपया consent वाले box पर tick करें।",
  hinglish: "Aage badhne ke liye kripya consent wale box par tick karein.",
  en: "Please tick the consent box to continue.",
  te: "కొనసాగడానికి దయచేసి consent box ని tick చేయండి.",
  ta: "தொடர, தயவுசெய்து consent box-ஐ tick செய்யுங்கள்.",
  kn: "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು consent box ಅನ್ನು tick ಮಾಡಿ.",
  bn: "এগিয়ে যেতে অনুগ্রহ করে consent box-এ tick দিন।",
  mr: "पुढे जाण्यासाठी कृपया consent box वर tick करा.",
  gu: "આગળ વધવા માટે કૃપા કરીને consent box પર tick કરો.",
  ml: "തുടരാൻ ദയവായി consent box tick ചെയ്യൂ.",
};

export function kundliConsentError(lang: string | null | undefined): string {
  return CONSENT_ERROR[resolveKundliCopyLang(lang)];
}

/** Plain-language gloss for the hard terms on the result screen. */
const TERM_GLOSS: Record<KundliCopyLang, Record<string, string>> = {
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
  te: {
    lagna: "Lagna — మీ పుట్టిన సమయంలో తూర్పున ఉదయిస్తున్న sign",
    rashi: "Moon Sign — మీ పుట్టిన సమయంలో Moon ఉన్న sign",
    nakshatra: "Nakshatra — మీ పుట్టిన సమయంలో Moon ఉన్న star group",
    dasha: "Dasha — ఇప్పుడు ఏ planet యొక్క period నడుస్తోంది",
  },
  ta: {
    lagna: "Lagna — உங்கள் பிறப்பின்போது கிழக்கில் உதயமான sign",
    rashi: "Moon Sign — உங்கள் பிறப்பின்போது Moon இருந்த sign",
    nakshatra: "Nakshatra — உங்கள் பிறப்பின்போது Moon இருந்த star group",
    dasha: "Dasha — இப்போது எந்த planet-இன் period நடக்கிறது",
  },
  kn: {
    lagna: "Lagna — ನಿಮ್ಮ ಜನನದ ಸಮಯದಲ್ಲಿ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುತ್ತಿದ್ದ sign",
    rashi: "Moon Sign — ನಿಮ್ಮ ಜನನದ ಸಮಯದಲ್ಲಿ Moon ಇದ್ದ sign",
    nakshatra: "Nakshatra — ನಿಮ್ಮ ಜನನದ ಸಮಯದಲ್ಲಿ Moon ಇದ್ದ star group",
    dasha: "Dasha — ಈಗ ಯಾವ planet ನ period ನಡೆಯುತ್ತಿದೆ",
  },
  bn: {
    lagna: "Lagna — আপনার জন্মের সময় পূর্বে উদিত sign",
    rashi: "Moon Sign — আপনার জন্মের সময় Moon যে sign-এ ছিল",
    nakshatra: "Nakshatra — আপনার জন্মের সময় Moon যে star group-এ ছিল",
    dasha: "Dasha — এখন কোন planet-এর period চলছে",
  },
  mr: {
    lagna: "Lagna — तुमच्या जन्माच्या वेळी पूर्वेला उगवत असलेला sign",
    rashi: "Moon Sign — तुमच्या जन्माच्या वेळी Moon ज्या sign मध्ये होता",
    nakshatra: "Nakshatra — तुमच्या जन्माच्या वेळी Moon ज्या star group मध्ये होता",
    dasha: "Dasha — आता कोणत्या planet चा period चालू आहे",
  },
  gu: {
    lagna: "Lagna — તમારા જન્મ સમયે પૂર્વમાં ઉગતો sign",
    rashi: "Moon Sign — તમારા જન્મ સમયે Moon જે sign માં હતો",
    nakshatra: "Nakshatra — તમારા જન્મ સમયે Moon જે star group માં હતો",
    dasha: "Dasha — અત્યારે કયા planet નો period ચાલે છે",
  },
  ml: {
    lagna: "Lagna — നിങ്ങളുടെ ജനന സമയത്ത് കിഴക്കിൽ ഉദിച്ച sign",
    rashi: "Moon Sign — നിങ്ങളുടെ ജനന സമയത്ത് Moon ഉണ്ടായിരുന്ന sign",
    nakshatra: "Nakshatra — നിങ്ങളുടെ ജനന സമയത്ത് Moon ഉണ്ടായിരുന്ന star group",
    dasha: "Dasha — ഇപ്പോൾ ഏത് planet ന്റെ period ആണ് നടക്കുന്നത്",
  },
};

export function kundliTermGloss(
  term: "lagna" | "rashi" | "nakshatra" | "dasha",
  lang: string | null | undefined,
): string {
  return TERM_GLOSS[resolveKundliCopyLang(lang)][term];
}

/** FAQ + footer — in the Page, never in the API route. */
const FAQ_TITLES: Record<KundliCopyLang, string> = {
  hi: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
  hinglish: "Frequently Asked Questions (FAQs)",
  en: "Frequently Asked Questions (FAQs)",
  te: "తరచుగా అడిగే ప్రశ్నలు",
  ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  kn: "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
  bn: "সচরাচর জিজ্ঞাসিত প্রশ্নাবলী",
  mr: "नेहमी विचारले जाणारे प्रश्न",
  gu: "વારંવાર પૂછાતા પ્રશ્નો",
  ml: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
};

const DISCLAIMERS: Record<KundliCopyLang, string> = {
  hi: "ज्योतिष केवल मार्गदर्शन के लिए है। यह पेशेवर सलाह का विकल्प नहीं है।",
  hinglish: "Astrology sirf guidance ke liye hai. Ye professional advice ki jagah nahi le sakta.",
  en: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
  te: "జ్యోతిష్యం మార్గదర్శకత్వం కోసం మాత్రమే. ఇది వృత్తిపరమైన సలహాకు ప్రత్యామ్నాయం కాదు.",
  ta: "ஜோதிடம் வழிகாட்டுதலுக்காக மட்டுமே. இது தொழில்முறை ஆலோசனைக்கு மாற்றாகாது.",
  kn: "ಜ್ಯೋತಿಷ್ಯವು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಇದು ವೃತ್ತಿಪರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ.",
  bn: "জ্যোতিষ শুধুমাত্র পথনির্দেশনার জন্য। এটি পেশাদার পরামর্শের বিকল্প নয়।",
  mr: "ज्योतिष केवळ मार्गदर्शनासाठी आहे. हा व्यावसायिक सल्ल्याचा पर्याय नाही.",
  gu: "જ્યોતિષ ફક્ત માર્ગદર્શન માટે છે. તે વ્યાવસાયિક સલાહનો વિકલ્પ નથી.",
  ml: "ജ്യോതിഷം മാർഗനിർദേശത്തിന് മാത്രമാണ്. ഇത് പ്രൊഫഷണൽ ഉപദേശത്തിന് പകരമല്ല.",
};

export function kundliFaq(lang: string | null | undefined): {
  introTitle: string;
  introBody: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  copyright: string;
  disclaimer: string;
} {
  const l = resolveKundliCopyLang(lang);
  const copyright = "© 2026 GitaTalk (gitatalk.in). All rights reserved.";
  // FAQ heading aur disclaimer bhi user ki bhasha me — pehle ye dono har
  // locale par English rehte the, jabki baaki FAQ usi bhasha me tha.
  const faqTitle = FAQ_TITLES[l];
  const disclaimer = DISCLAIMERS[l];
  if (l === "hi") {
    return {
      introTitle: "Free Online Kundli — अपनी जन्म कुंडली बनाएं",
      introBody:
        "जन्म कुंडली आपके जन्म के समय ग्रहों की स्थिति का नक्शा है — लग्न, चंद्र राशि, नक्षत्र और दशा। GitaTalk की कुंडली खगोलीय गणना (astronomy-engine), Lahiri ayanamsha और Vimshottari Dasha से बनती है। अपनी कुंडली बनाएं और समझें कि आपके ग्रह क्या कह रहे हैं।",
      faqTitle,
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
          a: "हाँ — login के बाद हर tool की तरह कुंडली की भी पहली 2 generation free हैं।",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "hinglish") {
    return {
      introTitle: "Free Online Kundli — Apni Janam Kundli Banayein",
      introBody:
        "Janam Kundli aapke janm ke samay grahon ki sthiti ka naksha hai — Lagna, Moon Sign, Nakshatra aur Dasha. GitaTalk ki Kundli khagoliya ganana (astronomy-engine), Lahiri ayanamsha aur Vimshottari Dasha se banti hai. Apni kundli banayein aur samjhein aapke grah kya keh rahe hain.",
      faqTitle,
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
          a: "Haan — login ke baad har tool ki tarah kundli ki bhi pehli 2 generation free hain.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "te") {
    return {
      introTitle: "Free Online Kundli — మీ Birth Chart ని Generate చేయండి",
      introBody:
        "Birth chart అంటే మీ పుట్టిన క్షణంలో planets యొక్క map — Lagna, Moon Sign, Nakshatra మరియు Dasha. GitaTalk Kundli ఖగోళ గణన (astronomy-engine), Lahiri ayanamsha మరియు Vimshottari Dasha తో తయారవుతుంది. మీ Kundli ని generate చేసి, మీ planets ఏం చెబుతున్నాయో అర్థం చేసుకోండి.",
      faqTitle,
      faqs: [
        {
          q: "Kundli generate చేయడానికి నాకు ఏం కావాలి?",
          a: "కేవలం మూడు విషయాలు — birth date, birth time మరియు birth place. సరైన birth time ఉంటే, Lagna మరియు Dasha ఖచ్చితంగా ఉంటాయి; time తెలియకపోతే, 12:00 PM అనుకోబడుతుంది మరియు Kundli పై స్పష్టంగా రాయబడుతుంది.",
        },
        {
          q: "Kundli లోని విషయాలు ఎంత నమ్మదగినవి?",
          a: "Astrology ప్రకారం, అవును — మీ Kundli లోని yog ఏం చెబుతుందో అదే జరుగుతుంది. Planets timing మరియు దిశను స్పష్టంగా చూపుతాయి, dasha ఆ సమయం ఎప్పుడు వస్తుందో చూపుతుంది.",
        },
        {
          q: "మొదటి Kundli free యా?",
          a: "అవును — login తర్వాత, ప్రతి tool లాగే, మొదటి 2 Kundli generations free.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "ta") {
    return {
      introTitle: "Free Online Kundli — உங்கள் Birth Chart-ஐ Generate செய்யுங்கள்",
      introBody:
        "Birth chart என்பது உங்கள் பிறந்த நேரத்தில் planets இருந்த நிலையின் map — Lagna, Moon Sign, Nakshatra மற்றும் Dasha. GitaTalk Kundli வானியல் கணக்கீடு (astronomy-engine), Lahiri ayanamsha மற்றும் Vimshottari Dasha மூலம் உருவாக்கப்படுகிறது. உங்கள் Kundli-யை generate செய்து, உங்கள் planets என்ன சொல்கின்றன என்று புரிந்துகொள்ளுங்கள்.",
      faqTitle,
      faqs: [
        {
          q: "Kundli generate செய்ய எனக்கு என்ன தேவை?",
          a: "மூன்று விஷயங்கள் மட்டுமே — birth date, birth time மற்றும் birth place. சரியான birth time இருந்தால், Lagna மற்றும் Dasha துல்லியமாக இருக்கும்; time தெரியாவிட்டால், 12:00 PM என்று எடுத்துக்கொள்ளப்பட்டு Kundli-யில் தெளிவாக எழுதப்படும்.",
        },
        {
          q: "Kundli-யில் உள்ளவை எவ்வளவு நம்பகமானவை?",
          a: "Astrology-யின்படி, ஆம் — உங்கள் Kundli-யில் உள்ள yog என்ன சொல்கிறதோ அதுவே நடக்கும். Planets நேரத்தையும் திசையையும் தெளிவாகக் காட்டுகின்றன, dasha அந்த நேரம் எப்போது வரும் என்பதைக் காட்டுகிறது.",
        },
        {
          q: "முதல் Kundli free-யா?",
          a: "ஆம் — login-க்குப் பிறகு, ஒவ்வொரு tool-ஐப் போலவே, முதல் 2 Kundli generations free.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "kn") {
    return {
      introTitle: "Free Online Kundli — ನಿಮ್ಮ Birth Chart Generate ಮಾಡಿ",
      introBody:
        "Birth chart ಎಂದರೆ ನಿಮ್ಮ ಜನನದ ಕ್ಷಣದಲ್ಲಿ planets ಇದ್ದ ಸ್ಥಾನಗಳ map — Lagna, Moon Sign, Nakshatra ಮತ್ತು Dasha. GitaTalk Kundli ಖಗೋಳ ಗಣನೆ (astronomy-engine), Lahiri ayanamsha ಮತ್ತು Vimshottari Dasha ದಿಂದ ತಯಾರಾಗುತ್ತದೆ. ನಿಮ್ಮ Kundli generate ಮಾಡಿ, ನಿಮ್ಮ planets ಏನು ಹೇಳುತ್ತಿವೆ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
      faqTitle,
      faqs: [
        {
          q: "Kundli generate ಮಾಡಲು ನನಗೆ ಏನು ಬೇಕು?",
          a: "ಕೇವಲ ಮೂರು ವಿಷಯಗಳು — birth date, birth time ಮತ್ತು birth place. ಸರಿಯಾದ birth time ಇದ್ದರೆ, Lagna ಮತ್ತು Dasha ನಿಖರವಾಗಿರುತ್ತವೆ; time ಗೊತ್ತಿಲ್ಲದಿದ್ದರೆ, 12:00 PM ಎಂದು ಭಾವಿಸಿ Kundli ಮೇಲೆ ಸ್ಪಷ್ಟವಾಗಿ ಬರೆಯಲಾಗುತ್ತದೆ.",
        },
        {
          q: "Kundli ಯಲ್ಲಿರುವ ವಿಷಯಗಳು ಎಷ್ಟು ವಿಶ್ವಾಸಾರ್ಹ?",
          a: "Astrology ಪ್ರಕಾರ, ಹೌದು — ನಿಮ್ಮ Kundli ಯಲ್ಲಿನ yog ಏನು ಹೇಳುತ್ತದೆಯೋ ಅದೇ ನಡೆಯುತ್ತದೆ. Planets ಸಮಯ ಮತ್ತು ದಿಕ್ಕನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸುತ್ತವೆ, dasha ಆ ಸಮಯ ಯಾವಾಗ ಬರುತ್ತದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.",
        },
        {
          q: "ಮೊದಲ Kundli free ಯೇ?",
          a: "ಹೌದು — login ನಂತರ, ಪ್ರತಿಯೊಂದು tool ನಂತೆ, ಮೊದಲ 2 Kundli generations free.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "bn") {
    return {
      introTitle: "Free Online Kundli — আপনার Birth Chart তৈরি করুন",
      introBody:
        "Birth chart হলো আপনার জন্মের মুহূর্তে planets-এর অবস্থানের map — Lagna, Moon Sign, Nakshatra এবং Dasha। GitaTalk-এর Kundli জ্যোতির্বিজ্ঞান গণনা (astronomy-engine), Lahiri ayanamsha এবং Vimshottari Dasha দিয়ে তৈরি হয়। আপনার Kundli generate করুন এবং আপনার planets কী বলছে, তা বুঝে নিন।",
      faqTitle,
      faqs: [
        {
          q: "Kundli তৈরি করতে আমার কী দরকার?",
          a: "শুধু তিনটি জিনিস — birth date, birth time এবং birth place। সঠিক birth time থাকলে, Lagna এবং Dasha সঠিক হয়; সময় জানা না থাকলে, 12:00 PM ধরা হয় এবং Kundli-তে স্পষ্টভাবে লেখা থাকে।",
        },
        {
          q: "Kundli-র বিষয়গুলো কতটা নির্ভরযোগ্য?",
          a: "Astrology অনুযায়ী, হ্যাঁ — আপনার Kundli-র yog যা বলে, তাই হয়। Planets সময় ও দিক স্পষ্টভাবে দেখায়, আর dasha দেখায় সেই সময় কখন আসবে।",
        },
        {
          q: "প্রথম Kundli কি free?",
          a: "হ্যাঁ — login-এর পর, প্রতিটি tool-এর মতো, প্রথম 2টি Kundli generation free।",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "mr") {
    return {
      introTitle: "Free Online Kundli — तुमचा Birth Chart तयार करा",
      introBody:
        "Birth chart म्हणजे तुमच्या जन्माच्या क्षणी planets च्या स्थानांचा नकाशा — Lagna, Moon Sign, Nakshatra आणि Dasha. GitaTalk ची Kundli खगोलशास्त्रीय गणना (astronomy-engine), Lahiri ayanamsha आणि Vimshottari Dasha ने तयार होते. तुमची Kundli generate करा आणि तुमचे planets काय सांगत आहेत ते समजून घ्या.",
      faqTitle,
      faqs: [
        {
          q: "Kundli तयार करण्यासाठी मला काय लागेल?",
          a: "फक्त तीन गोष्टी — birth date, birth time आणि birth place. बरोबर birth time असेल तर Lagna आणि Dasha अचूक असतात; वेळ माहीत नसेल तर 12:00 PM गृहीत धरली जाते आणि Kundli वर स्पष्टपणे लिहिली जाते.",
        },
        {
          q: "Kundli मधील गोष्टी किती विश्वासार्ह आहेत?",
          a: "Astrology नुसार, होय — तुमच्या Kundli मधील yog जे सांगतं तेच घडतं. Planets वेळ आणि दिशा स्पष्टपणे दाखवतात, आणि dasha ती वेळ कधी येते ते दाखवते.",
        },
        {
          q: "पहिली Kundli मोफत आहे का?",
          a: "होय — login नंतर, प्रत्येक tool प्रमाणेच, पहिल्या 2 Kundli generations मोफत आहेत.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "gu") {
    return {
      introTitle: "Free Online Kundli — તમારો Birth Chart બનાવો",
      introBody:
        "Birth chart એટલે તમારા જન્મની ક્ષણે planets ની સ્થિતિનો નકશો — Lagna, Moon Sign, Nakshatra અને Dasha. GitaTalk ની Kundli ખગોળશાસ્ત્રીય ગણતરી (astronomy-engine), Lahiri ayanamsha અને Vimshottari Dasha થી બને છે. તમારી Kundli generate કરો અને તમારા planets શું કહે છે તે સમજો.",
      faqTitle,
      faqs: [
        {
          q: "Kundli બનાવવા માટે મને શું જોઈએ?",
          a: "ફક્ત ત્રણ વસ્તુઓ — birth date, birth time અને birth place. સાચો birth time હોય તો, Lagna અને Dasha સચોટ હોય છે; સમય ખબર ન હોય તો, 12:00 PM માનવામાં આવે છે અને Kundli પર સ્પષ્ટ લખવામાં આવે છે.",
        },
        {
          q: "Kundli માંની વાતો કેટલી વિશ્વસનીય છે?",
          a: "Astrology પ્રમાણે, હા — તમારી Kundli માંનો yog જે કહે છે તે જ થાય છે. Planets સમય અને દિશા સ્પષ્ટ બતાવે છે, અને dasha તે સમય ક્યારે આવે છે તે બતાવે છે.",
        },
        {
          q: "પહેલી Kundli free છે?",
          a: "હા — login પછી, દરેક tool ની જેમ, પહેલી 2 Kundli generations free છે.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  if (l === "ml") {
    return {
      introTitle: "Free Online Kundli — നിങ്ങളുടെ Birth Chart ഉണ്ടാക്കൂ",
      introBody:
        "Birth chart എന്നത് നിങ്ങളുടെ ജനന നിമിഷത്തിൽ planets ന്റെ സ്ഥാനങ്ങളുടെ map ആണ് — Lagna, Moon Sign, Nakshatra, Dasha. GitaTalk ന്റെ Kundli ജ്യോതിശാസ്ത്ര ഗണന (astronomy-engine), Lahiri ayanamsha, Vimshottari Dasha എന്നിവയാൽ ഉണ്ടാകുന്നു. നിങ്ങളുടെ Kundli generate ചെയ്ത്, നിങ്ങളുടെ planets എന്താണ് പറയുന്നതെന്ന് മനസ്സിലാക്കൂ.",
      faqTitle,
      faqs: [
        {
          q: "Kundli ഉണ്ടാക്കാൻ എനിക്ക് എന്താണ് വേണ്ടത്?",
          a: "മൂന്ന് കാര്യങ്ങൾ മാത്രം — birth date, birth time, birth place. ശരിയായ birth time ഉണ്ടെങ്കിൽ, Lagna, Dasha എന്നിവ കൃത്യമായിരിക്കും; സമയം അറിയില്ലെങ്കിൽ, 12:00 PM എന്ന് കണക്കാക്കുകയും Kundli യിൽ വ്യക്തമായി എഴുതുകയും ചെയ്യും.",
        },
        {
          q: "Kundli യിലെ കാര്യങ്ങൾ എത്രത്തോളം വിശ്വസനീയമാണ്?",
          a: "Astrology അനുസരിച്ച്, അതെ — നിങ്ങളുടെ Kundli യിലെ yog പറയുന്നത് തന്നെയാണ് സംഭവിക്കുന്നത്. Planets സമയവും ദിശയും വ്യക്തമായി കാണിക്കുന്നു, dasha ആ സമയം എപ്പോൾ വരുമെന്ന് കാണിക്കുന്നു.",
        },
        {
          q: "ആദ്യത്തെ Kundli free ആണോ?",
          a: "അതെ — login ന് ശേഷം, എല്ലാ tool ഉം പോലെ, ആദ്യത്തെ 2 Kundli generations free ആണ്.",
        },
      ],
      copyright,
      disclaimer,
    };
  }
  return {
    introTitle: "Free Online Kundli — Generate Your Birth Chart",
    introBody:
      "A birth chart is a map of the planets at the moment of your birth — Lagna, Moon Sign, Nakshatra and Dasha. GitaTalk's Kundli is calculated with the astronomy engine, Lahiri ayanamsha and Vimshottari Dasha. Generate your Kundli and understand what your planets are saying.",
    faqTitle,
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
        a: "Yes — after login, like every tool, the first 2 Kundli generations are free.",
      },
    ],
    copyright,
    disclaimer,
  };
}
