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
 * - Language: all 10 supported languages (hi / hinglish / en / te / ta /
 *   kn / bn / mr / gu / ml) have full copy here — no English fallback,
 *   no Hindi leak into other languages (SANNI rule, 2026-12-05).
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

export type MatchingCopyLang = "hi" | "hinglish" | "en" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";

/** All 10 supported languages have full copy — no English fallback. */
export function resolveMatchingLang(lang: string | null | undefined): MatchingCopyLang {
  if (
    lang === "hi" || lang === "hinglish" || lang === "en" || lang === "te" ||
    lang === "ta" || lang === "kn" || lang === "bn" || lang === "mr" ||
    lang === "gu" || lang === "ml"
  ) return lang;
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
  te: {
    delay: "వివాహంలో ఆలస్యం",
    family: "కుటుంబం అంగీకరిస్తుందా?",
    "love-arranged": "ప్రేమ వివాహమా లేక పెద్దలు కుదిర్చినదా?",
    manglik: "Manglik dosha ఉందా?",
  },
  ta: {
    delay: "திருமணத்தில் தாமதம்",
    family: "குடும்பம் ஒப்புக்கொள்ளுமா?",
    "love-arranged": "காதல் திருமணமா அல்லது பெரியவர்கள் நிச்சயித்ததா?",
    manglik: "Manglik dosha உள்ளதா?",
  },
  kn: {
    delay: "ಮದುವೆಯಲ್ಲಿ ವಿಳಂಬ",
    family: "ಕುಟುಂಬ ಒಪ್ಪುತ್ತದೆಯೇ?",
    "love-arranged": "ಪ್ರೇಮ ವಿವಾಹವೋ ಅಥವಾ ಹಿರಿಯರು ನಿಶ್ಚಯಿಸಿದ್ದೋ?",
    manglik: "Manglik dosha ಇದೆಯೇ?",
  },
  bn: {
    delay: "বিয়েতে দেরি",
    family: "পরিবার কি রাজি হবে?",
    "love-arranged": "প্রেমের বিয়ে নাকি পরিবারের ঠিক করা বিয়ে?",
    manglik: "Manglik dosha আছে কি?",
  },
  mr: {
    delay: "लग्नात उशीर",
    family: "कुटुंब मान्य करेल का?",
    "love-arranged": "प्रेमविवाह की ठरवलेले लग्न?",
    manglik: "Manglik dosha आहे का?",
  },
  gu: {
    delay: "લગ્નમાં વિલંબ",
    family: "પરિવાર માનશે?",
    "love-arranged": "પ્રેમ લગ્ન કે પરિવારે નક્કી કરેલું લગ્ન?",
    manglik: "Manglik dosha છે?",
  },
  ml: {
    delay: "വിവാഹത്തിൽ കാലതാമസം",
    family: "കുടുംബം സമ്മതിക്കുമോ?",
    "love-arranged": "പ്രണയ വിവാഹമോ അതോ വീട്ടുകാർ ഉറപ്പിച്ചതോ?",
    manglik: "Manglik dosha ഉണ്ടോ?",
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
  te: {
    title: "వివాహం గురించి నిర్ణయం తీసుకునే ముందు, మనసుతో తెలుసుకోండి — మీ ఇద్దరి అనుకూలత ఎలా ఉంది?",
    sub: "36 గుణాల Milan + Manglik తనిఖీ, సరళమైన మాటల్లో. భయం లేదు, స్పష్టమైన సమాధానం మాత్రమే.",
    trust: "స్కోరు ఒక మార్గదర్శకం మాత్రమే, తుది తీర్పు కాదు. పూర్తి నివేదికలో ఏది బాగుందో, దేనికి జాగ్రత్త అవసరమో, తర్వాత ఏం చేయాలో — అన్నీ సరళమైన మాటల్లో ఉంటాయి.",
  },
  ta: {
    title: "திருமணம் பற்றி முடிவு செய்வதற்கு முன், மனதார தெரிந்துகொள்ளுங்கள் — நீங்கள் இருவரும் எவ்வளவு பொருந்துகிறீர்கள்?",
    sub: "36 குணங்கள் Milan + Manglik சோதனை, எளிய வார்த்தைகளில். பயம் இல்லை, தெளிவான பதில் மட்டுமே.",
    trust: "மதிப்பெண் ஒரு வழிகாட்டி மட்டுமே, இறுதி தீர்ப்பு அல்ல. முழு அறிக்கையில் எது நன்றாக உள்ளது, எதில் கவனம் தேவை, அடுத்து என்ன செய்ய வேண்டும் — அனைத்தும் எளிய வார்த்தைகளில் இருக்கும்.",
  },
  kn: {
    title: "ಮದುವೆಯ ಬಗ್ಗೆ ನಿರ್ಧರಿಸುವ ಮೊದಲು, ಮನಸ್ಸಿನಿಂದ ತಿಳಿಯಿರಿ — ನೀವಿಬ್ಬರು ಎಷ್ಟು ಹೊಂದುತ್ತೀರಿ?",
    sub: "36 ಗುಣಗಳ Milan + Manglik ಪರಿಶೀಲನೆ, ಸರಳ ಮಾತುಗಳಲ್ಲಿ. ಭಯವಿಲ್ಲ, ಸ್ಪಷ್ಟ ಉತ್ತರ ಮಾತ್ರ.",
    trust: "ಸ್ಕೋರ್ ಒಂದು ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ, ಅಂತಿಮ ತೀರ್ಪಲ್ಲ. ಪೂರ್ಣ ವರದಿಯಲ್ಲಿ ಯಾವುದು ಚೆನ್ನಾಗಿದೆ, ಯಾವುದಕ್ಕೆ ಕಾಳಜಿ ಬೇಕು, ಮುಂದೆ ಏನು ಮಾಡಬೇಕು — ಎಲ್ಲವೂ ಸರಳ ಮಾತುಗಳಲ್ಲಿ ಇರುತ್ತದೆ.",
  },
  bn: {
    title: "বিয়ের সিদ্ধান্ত নেওয়ার আগে, মন থেকে জেনে নিন — আপনারা দুজন কতটা মানানসই?",
    sub: "36 গুণ Milan + Manglik পরীক্ষা, সহজ কথায়। ভয় নেই, শুধু স্পষ্ট উত্তর।",
    trust: "স্কোর শুধু একটি নির্দেশনা, চূড়ান্ত রায় নয়। সম্পূর্ণ রিপোর্টে কী ভালো, কীসে যত্ন দরকার, এরপর কী করবেন — সব সহজ কথায় থাকবে।",
  },
  mr: {
    title: "लग्नाचा निर्णय घेण्याआधी, मनापासून जाणून घ्या — तुम्ही दोघे किती जुळता?",
    sub: "36 गुण Milan + Manglik तपासणी, सोप्या शब्दांत. भीती नाही, फक्त स्पष्ट उत्तर.",
    trust: "गुण हा फक्त एक मार्गदर्शक आहे, अंतिम निर्णय नाही. पूर्ण अहवालात काय चांगले आहे, कशाची काळजी घ्यायची आहे, पुढे काय करायचे — हे सर्व सोप्या शब्दांत असेल.",
  },
  gu: {
    title: "લગ્નનો નિર્ણય લેતા પહેલા, મનથી જાણો — તમે બંને કેટલા સુસંગત છો?",
    sub: "36 ગુણ Milan + Manglik તપાસ, સરળ શબ્દોમાં. ડર નથી, ફક્ત સ્પષ્ટ જવાબ.",
    trust: "સ્કોર ફક્ત એક માર્ગદર્શક છે, અંતિમ ચુકાદો નથી. સંપૂર્ણ રિપોર્ટમાં શું સારું છે, શાની કાળજી જોઈએ છે, પછી શું કરવું — બધું સરળ શબ્દોમાં હશે.",
  },
  ml: {
    title: "വിവാഹത്തെക്കുറിച്ച് തീരുമാനിക്കുന്നതിന് മുമ്പ്, മനസ്സുകൊണ്ട് അറിയൂ — നിങ്ങൾ രണ്ടുപേരും എത്രത്തോളം ചേരുന്നു?",
    sub: "36 ഗുണ Milan + Manglik പരിശോധന, ലളിതമായ വാക്കുകളിൽ. ഭയമില്ല, വ്യക്തമായ ഉത്തരം മാത്രം.",
    trust: "സ്കോർ ഒരു മാർഗനിർദേശം മാത്രമാണ്, അന്തിമ വിധിയല്ല. മുഴുവൻ റിപ്പോർട്ടിലും എന്താണ് നല്ലത്, എന്തിന് ശ്രദ്ധ വേണം, അടുത്തത് എന്ത് ചെയ്യണം — എല്ലാം ലളിതമായ വാക്കുകളിൽ ഉണ്ടാകും.",
  },
};

export function matchingHook(lang: string | null | undefined): {
  title: string;
  sub: string;
  trust: string;
} {
  return HOOK[resolveMatchingLang(lang)];
}

const WORRY_QUESTION: Record<MatchingCopyLang, string> = {
  hi: "आपको सबसे ज़्यादा किस बात की चिंता है?",
  hinglish: "Aapko sabse zyada kis baat ki chinta hai?",
  en: "What worries you the most?",
  te: "మీకు అన్నిటికంటే ఎక్కువగా చింత కలిగించేది ఏమిటి?",
  ta: "உங்களுக்கு மிகவும் கவலை தருவது எது?",
  kn: "ನಿಮಗೆ ಹೆಚ್ಚು ಚಿಂತೆ ತರುವುದು ಯಾವುದು?",
  bn: "আপনাকে সবচেয়ে বেশি কী চিন্তায় ফেলছে?",
  mr: "तुम्हाला सगळ्यात जास्त कशाची चिंता वाटते?",
  gu: "તમને સૌથી વધુ શાની ચિંતા છે?",
  ml: "നിങ്ങളെ ഏറ്റവും കൂടുതൽ വിഷമിപ്പിക്കുന്നത് എന്താണ്?",
};

export function worryQuestion(lang: string | null | undefined): string {
  return WORRY_QUESTION[resolveMatchingLang(lang)];
}

/** One-line reassurance by score band — never a verdict, never fear.
 *  Order per language: [>=32, 25–31, 18–24, below 18]. */
const REASSURANCE: Record<MatchingCopyLang, [string, string, string, string]> = {
  hi: [
    "उत्तम मिलान है — दोनों की सोच और nature में बहुत अच्छी समझ दिख रही है।",
    "बहुत अच्छा मिलान है — दोनों की सोच और nature में अच्छी understanding दिख रही है।",
    "अच्छा, workable मिलान है — इसी range में ज़्यादातर शादियाँ होती हैं। कुछ चीज़ें ध्यान से समझनी होंगी।",
    "Score कम है, इसका मतलब ये नहीं कि शादी नहीं हो सकती। पहले पूरा pattern और dosh cancellation देखो, फिर decide करो।",
  ],
  hinglish: [
    "Uttam milan hai — dono ki soch aur nature me bahut achhi samajh dikh rahi hai.",
    "Bahut achha milan hai — dono ki soch aur nature me achhi understanding dikh rahi hai.",
    "Achha, workable milan hai — isi range me zyadatar shaadiyaan hoti hain. Kuch cheezein dhyaan se samajhni hongi.",
    "Score kam hai, iska matlab ye nahi ki shaadi nahi ho sakti. Pehle poora pattern aur dosh cancellation dekho, phir decide karo.",
  ],
  en: [
    "An excellent match — your thinking and nature show a very good understanding of each other.",
    "A very good match — your thinking and nature show a good understanding of each other.",
    "A good, workable match — most marriages happen in this range. A few things are worth understanding with care.",
    "The score is low, but that does not mean marriage cannot happen. Look at the full pattern and the dosha cancellations first, then decide.",
  ],
  te: [
    "అద్భుతమైన జోడీ — మీ ఆలోచనలు, స్వభావం ఒకరినొకరు చాలా బాగా అర్థం చేసుకుంటున్నాయని చూపిస్తున్నాయి.",
    "చాలా మంచి జోడీ — మీ ఆలోచనలు, స్వభావం ఒకరినొకరు బాగా అర్థం చేసుకుంటున్నాయని చూపిస్తున్నాయి.",
    "మంచి, కుదిరే జోడీ — చాలా వివాహాలు ఈ పరిధిలోనే జరుగుతాయి. కొన్ని విషయాలను జాగ్రత్తగా అర్థం చేసుకోవడం మంచిది.",
    "స్కోరు తక్కువగా ఉంది, కానీ వివాహం జరగదని దాని అర్థం కాదు. ముందు పూర్తి నమూనాను, dosha రద్దులను చూడండి, ఆ తర్వాత నిర్ణయించండి.",
  ],
  ta: [
    "மிகச் சிறந்த பொருத்தம் — உங்கள் சிந்தனையும் இயல்பும் ஒருவரை ஒருவர் மிக நன்றாக புரிந்துகொள்வதை காட்டுகிறது.",
    "மிக நல்ல பொருத்தம் — உங்கள் சிந்தனையும் இயல்பும் ஒருவரை ஒருவர் நன்றாக புரிந்துகொள்வதை காட்டுகிறது.",
    "நல்ல, ஒத்துப்போகும் பொருத்தம் — பெரும்பாலான திருமணங்கள் இந்த அளவில்தான் நடக்கின்றன. சில விஷயங்களை கவனமாக புரிந்துகொள்வது நல்லது.",
    "மதிப்பெண் குறைவாக உள்ளது, ஆனால் திருமணம் நடக்காது என்று அர்த்தமில்லை. முதலில் முழு அமைப்பையும் dosha நீக்கங்களையும் பாருங்கள், பிறகு முடிவு செய்யுங்கள்.",
  ],
  kn: [
    "ಅತ್ಯುತ್ತಮ ಜೋಡಿ — ನಿಮ್ಮ ಆಲೋಚನೆ, ಸ್ವಭಾವ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಬಹಳ ಚೆನ್ನಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತವೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
    "ಬಹಳ ಒಳ್ಳೆಯ ಜೋಡಿ — ನಿಮ್ಮ ಆಲೋಚನೆ, ಸ್ವಭಾವ ಒಬ್ಬರನ್ನೊಬ್ಬರು ಚೆನ್ನಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತವೆ ಎಂದು ತೋರಿಸುತ್ತವೆ.",
    "ಒಳ್ಳೆಯ, ಹೊಂದುವ ಜೋಡಿ — ಬಹುತೇಕ ಮದುವೆಗಳು ಈ ವ್ಯಾಪ್ತಿಯಲ್ಲೇ ನಡೆಯುತ್ತವೆ. ಕೆಲವು ವಿಷಯಗಳನ್ನು ಕಾಳಜಿಯಿಂದ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಒಳ್ಳೆಯದು.",
    "ಸ್ಕೋರ್ ಕಡಿಮೆ ಇದೆ, ಆದರೆ ಮದುವೆ ಆಗುವುದಿಲ್ಲ ಎಂದರ್ಥವಲ್ಲ. ಮೊದಲು ಪೂರ್ಣ ಮಾದರಿ, dosha ರದ್ದುಗಳನ್ನು ನೋಡಿ, ನಂತರ ನಿರ್ಧರಿಸಿ.",
  ],
  bn: [
    "একটি চমৎকার জুটি — আপনাদের চিন্তা ও স্বভাব একে অপরকে খুব ভালোভাবে বোঝে বলে দেখাচ্ছে।",
    "একটি খুব ভালো জুটি — আপনাদের চিন্তা ও স্বভাব একে অপরকে ভালোভাবে বোঝে বলে দেখাচ্ছে।",
    "একটি ভালো, মানানসই জুটি — বেশিরভাগ বিয়ে এই সীমার মধ্যেই হয়। কয়েকটি বিষয় যত্ন নিয়ে বোঝা ভালো।",
    "স্কোর কম, তবে এর মানে এই নয় যে বিয়ে হতে পারে না। প্রথমে পুরো ধাঁচ ও dosha বাতিলগুলো দেখুন, তারপর সিদ্ধান্ত নিন।",
  ],
  mr: [
    "एक उत्तम जोडी — तुमचे विचार आणि स्वभाव एकमेकांना खूप चांगल्या प्रकारे समजून घेतात हे दिसते.",
    "एक खूप चांगली जोडी — तुमचे विचार आणि स्वभाव एकमेकांना चांगल्या प्रकारे समजून घेतात हे दिसते.",
    "एक चांगली, जुळणारी जोडी — बहुतेक लग्ने याच मर्यादेत होतात. काही गोष्टी काळजीपूर्वक समजून घेणे चांगले.",
    "गुण कमी आहेत, पण याचा अर्थ लग्न होऊ शकत नाही असा नाही. आधी पूर्ण नमुना आणि dosha रद्द होण्याचे प्रकार पहा, मग निर्णय घ्या.",
  ],
  gu: [
    "એક ઉત્તમ જોડી — તમારા વિચારો અને સ્વભાવ એકબીજાને ખૂબ સારી રીતે સમજે છે એમ દેખાય છે.",
    "એક ખૂબ સારી જોડી — તમારા વિચારો અને સ્વભાવ એકબીજાને સારી રીતે સમજે છે એમ દેખાય છે.",
    "એક સારી, બંધબેસતી જોડી — મોટાભાગના લગ્ન આ મર્યાદામાં જ થાય છે. કેટલીક બાબતો કાળજીથી સમજવી સારી.",
    "સ્કોર ઓછો છે, પણ એનો અર્થ એ નથી કે લગ્ન થઈ શકે નહીં. પહેલા સંપૂર્ણ પેટર્ન અને dosha રદ જુઓ, પછી નિર્ણય લો.",
  ],
  ml: [
    "മികച്ച ജോഡി — നിങ്ങളുടെ ചിന്തയും സ്വഭാവവും പരസ്പരം വളരെ നന്നായി മനസ്സിലാക്കുന്നുവെന്ന് കാണിക്കുന്നു.",
    "വളരെ നല്ല ജോഡി — നിങ്ങളുടെ ചിന്തയും സ്വഭാവവും പരസ്പരം നന്നായി മനസ്സിലാക്കുന്നുവെന്ന് കാണിക്കുന്നു.",
    "നല്ല, ചേരുന്ന ജോഡി — മിക്ക വിവാഹങ്ങളും ഈ പരിധിയിലാണ് നടക്കുന്നത്. ചില കാര്യങ്ങൾ ശ്രദ്ധയോടെ മനസ്സിലാക്കുന്നത് നല്ലതാണ്.",
    "സ്കോർ കുറവാണ്, പക്ഷേ വിവാഹം നടക്കില്ല എന്ന് അതിനർത്ഥമില്ല. ആദ്യം മുഴുവൻ രീതിയും dosha റദ്ദുകളും നോക്കൂ, പിന്നീട് തീരുമാനിക്കൂ.",
  ],
};

export function reassuranceForScore(score: number, lang: string | null | undefined): string {
  const r = REASSURANCE[resolveMatchingLang(lang)];
  if (score >= 32) return r[0];
  if (score >= 25) return r[1];
  if (score >= 18) return r[2];
  return r[3];
}

/** Score band words, e.g. 27/36 → "Very Good".
 *  Order per language: [excellent, very-good, good, average, needs-improvement]. */
const SCORE_BAND: Record<MatchingCopyLang, [string, string, string, string, string]> = {
  hi: ["उत्तम", "बहुत अच्छा", "अच्छा", "औसत", "सुधार की ज़रूरत"],
  hinglish: ["Uttam", "Bahut Achha", "Achha", "Average", "Sudhar ki zaroorat"],
  en: ["Excellent", "Very Good", "Good", "Average", "Needs Improvement"],
  te: ["అద్భుతం", "చాలా మంచిది", "మంచిది", "సగటు", "కొంత జాగ్రత్త అవసరం"],
  ta: ["சிறப்பு", "மிக நல்லது", "நல்லது", "சராசரி", "சிறிது கவனம் தேவை"],
  kn: ["ಅತ್ಯುತ್ತಮ", "ಬಹಳ ಒಳ್ಳೆಯದು", "ಒಳ್ಳೆಯದು", "ಸರಾಸರಿ", "ಸ್ವಲ್ಪ ಕಾಳಜಿ ಬೇಕು"],
  bn: ["চমৎকার", "খুব ভালো", "ভালো", "মাঝারি", "কিছুটা যত্ন দরকার"],
  mr: ["उत्तम", "खूप चांगले", "चांगले", "सरासरी", "थोडी काळजी हवी"],
  gu: ["ઉત્તમ", "ખૂબ સારું", "સારું", "સરેરાશ", "થોડી કાળજી જોઈએ છે"],
  ml: ["മികച്ചത്", "വളരെ നല്ലത്", "നല്ലത്", "ശരാശരി", "കുറച്ച് ശ്രദ്ധ വേണം"],
};

export function scoreBand(score: number, lang: string | null | undefined): string {
  const b = SCORE_BAND[resolveMatchingLang(lang)];
  if (score >= 32) return b[0];
  if (score >= 25) return b[1];
  if (score >= 18) return b[2];
  if (score >= 12) return b[3];
  return b[4];
}

const SCORE_NOTE: Record<MatchingCopyLang, string> = {
  hi: "18 से ऊपर acceptable माना जाता है। 36 चाहिए ही नहीं।",
  hinglish: "18 se upar acceptable mana jata hai. 36 chahiye hi nahi.",
  en: "18 and above is considered acceptable. You do not need 36.",
  te: "18 మరియు అంతకంటే ఎక్కువ ఆమోదయోగ్యంగా భావిస్తారు. మీకు 36 అవసరం లేదు.",
  ta: "18 மற்றும் அதற்கு மேல் ஏற்கத்தக்கதாக கருதப்படுகிறது. உங்களுக்கு 36 தேவையில்லை.",
  kn: "18 ಮತ್ತು ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸ್ವೀಕಾರಾರ್ಹ ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ನಿಮಗೆ 36 ಬೇಕಾಗಿಲ್ಲ.",
  bn: "18 বা তার বেশি গ্রহণযোগ্য বলে মনে করা হয়। আপনার 36 দরকার নেই।",
  mr: "18 आणि त्यापेक्षा जास्त गुण स्वीकारार्ह मानले जातात. तुम्हाला 36 ची गरज नाही.",
  gu: "18 અને તેથી વધુ સ્વીકાર્ય ગણાય છે. તમને 36 ની જરૂર નથી.",
  ml: "18 ഉം അതിൽ കൂടുതലും സ്വീകാര്യമായി കണക്കാക്കുന്നു. നിങ്ങൾക്ക് 36 വേണ്ട.",
};

export function scoreNote(lang: string | null | undefined): string {
  return SCORE_NOTE[resolveMatchingLang(lang)];
}

/** PDF branding — Kundli wali `kundliPdfCredit` jaisi (PR #95): result
 * screen par halki line, aur #matching-result ke andar hone se PDF
 * (html2pdf + window.print) me bhi aati hai — isse pehchan ho ki ye
 * Milan GitaTalk dwara, gitatalk.in se bana hai. */
const MATCH_CREDIT: Record<MatchingCopyLang, string> = {
  hi: "Ye Milan GitaTalk dwara taiyar kiya gaya hai — gitatalk.in",
  hinglish: "Ye Milan GitaTalk dwara taiyar kiya gaya hai — gitatalk.in",
  en: "This Match was prepared by GitaTalk — gitatalk.in",
  te: "ఈ Milan GitaTalk ద్వారా తయారు చేయబడింది — gitatalk.in",
  ta: "இந்த Milan GitaTalk-ஆல் தயாரிக்கப்பட்டது — gitatalk.in",
  kn: "ಈ Milan ವನ್ನು GitaTalk ತಯಾರಿಸಿದೆ — gitatalk.in",
  bn: "এই Milan GitaTalk দ্বারা তৈরি — gitatalk.in",
  mr: "हे Milan GitaTalk ने तयार केले आहे — gitatalk.in",
  gu: "આ Milan GitaTalk દ્વારા તૈયાર કરવામાં આવ્યું છે — gitatalk.in",
  ml: "ഈ Milan GitaTalk തയ്യാറാക്കിയതാണ് — gitatalk.in",
};

export function matchingPdfCredit(lang: string | null | undefined): string {
  return MATCH_CREDIT[resolveMatchingLang(lang)];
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
  te: {
    Varna: "Varna — అహం, జీవన విధానం కలవడం",
    Vashya: "Vashya — ఒకరినొకరు అర్థం చేసుకోవడం, ఇచ్చిపుచ్చుకోవడం",
    Tara: "Tara — ఆరోగ్యం, అదృష్టం కలవడం",
    Yoni: "Yoni — శారీరక సౌకర్యం, సాన్నిహిత్యం",
    "Graha Maitri": "Graha Maitri — మనసుల స్నేహం, మాట్లాడుకోవడం వల్ల బంధం బలపడుతుంది",
    Gana: "Gana — ఒత్తిడిలో స్వభావం, కోపం వచ్చినప్పుడు ఎలా స్పందిస్తారో",
    Bhakoot: "Bhakoot — డబ్బు, కుటుంబం, భావోద్వేగ స్థిరత్వం",
    Nadi: "Nadi — ఆరోగ్యానికి సంబంధించిన అనుకూలత",
  },
  ta: {
    Varna: "Varna — அகங்காரம், வாழ்க்கை அணுகுமுறை பொருத்தம்",
    Vashya: "Vashya — ஒருவரை ஒருவர் புரிந்துகொள்வது, கொடுக்கல் வாங்கல்",
    Tara: "Tara — ஆரோக்கியம், அதிர்ஷ்ட பொருத்தம்",
    Yoni: "Yoni — உடல் வசதி, நெருக்கம்",
    "Graha Maitri": "Graha Maitri — மனங்களின் நட்பு, பேசுவதால் பந்தம் வலுவாகும்",
    Gana: "Gana — மன அழுத்தத்தில் இயல்பு, கோபம் வரும்போது எப்படி நடந்துகொள்கிறீர்கள்",
    Bhakoot: "Bhakoot — பணம், குடும்பம், உணர்வு நிலைத்தன்மை",
    Nadi: "Nadi — ஆரோக்கியம் தொடர்பான பொருத்தம்",
  },
  kn: {
    Varna: "Varna — ಅಹಂ, ಜೀವನ ವಿಧಾನ ಹೊಂದಾಣಿಕೆ",
    Vashya: "Vashya — ಒಬ್ಬರನ್ನೊಬ್ಬರು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು, ಕೊಡುಕೊಳ್ಳುವುದು",
    Tara: "Tara — ಆರೋಗ್ಯ, ಅದೃಷ್ಟ ಹೊಂದಾಣಿಕೆ",
    Yoni: "Yoni — ದೈಹಿಕ ಸೌಕರ್ಯ, ನಿಕಟತೆ",
    "Graha Maitri": "Graha Maitri — ಮನಸ್ಸುಗಳ ಸ್ನೇಹ, ಮಾತನಾಡುವುದರಿಂದ ಬಂಧ ಬಲಗೊಳ್ಳುತ್ತದೆ",
    Gana: "Gana — ಒತ್ತಡದಲ್ಲಿ ಸ್ವಭಾವ, ಕೋಪ ಬಂದಾಗ ಹೇಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೀರಿ",
    Bhakoot: "Bhakoot — ಹಣ, ಕುಟುಂಬ, ಭಾವನಾತ್ಮಕ ಸ್ಥಿರತೆ",
    Nadi: "Nadi — ಆರೋಗ್ಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಹೊಂದಾಣಿಕೆ",
  },
  bn: {
    Varna: "Varna — অহং, জীবনের দৃষ্টিভঙ্গির মিল",
    Vashya: "Vashya — একে অপরকে বোঝা, দেওয়া-নেওয়া",
    Tara: "Tara — স্বাস্থ্য, ভাগ্যের মিল",
    Yoni: "Yoni — শারীরিক স্বাচ্ছন্দ্য, ঘনিষ্ঠতা",
    "Graha Maitri": "Graha Maitri — মনের বন্ধুত্ব, কথা বললে বন্ধন গভীর হয়",
    Gana: "Gana — চাপের মধ্যে স্বভাব, রাগ হলে কেমন প্রতিক্রিয়া করেন",
    Bhakoot: "Bhakoot — টাকা, পরিবার, মানসিক স্থিতি",
    Nadi: "Nadi — স্বাস্থ্য-সংক্রান্ত মানানসই",
  },
  mr: {
    Varna: "Varna — अहंकार, जीवनाकडे पाहण्याचा दृष्टिकोन जुळणे",
    Vashya: "Vashya — एकमेकांना समजून घेणे, देणे-घेणे",
    Tara: "Tara — आरोग्य, नशीब जुळणे",
    Yoni: "Yoni — शारीरिक सुख, जवळीक",
    "Graha Maitri": "Graha Maitri — मनांची मैत्री, बोलण्याने नाते घट्ट होते",
    Gana: "Gana — तणावात स्वभाव, राग आल्यावर कशी प्रतिक्रिया देता",
    Bhakoot: "Bhakoot — पैसा, कुटुंब, भावनिक स्थिरता",
    Nadi: "Nadi — आरोग्याशी संबंधित जुळवणी",
  },
  gu: {
    Varna: "Varna — અહંકાર, જીવન તરફનો અભિગમ મળે છે",
    Vashya: "Vashya — એકબીજાને સમજવું, આપવું-લેવું",
    Tara: "Tara — આરોગ્ય, નસીબ મળે છે",
    Yoni: "Yoni — શારીરિક આરામ, નિકટતા",
    "Graha Maitri": "Graha Maitri — મનની મિત્રતા, વાત કરવાથી બંધન મજબૂત થાય છે",
    Gana: "Gana — તણાવમાં સ્વભાવ, ગુસ્સો આવે ત્યારે કેવી પ્રતિક્રિયા આપો છો",
    Bhakoot: "Bhakoot — પૈસા, પરિવાર, ભાવનાત્મક સ્થિરતા",
    Nadi: "Nadi — આરોગ્યને લગતી સુસંગતતા",
  },
  ml: {
    Varna: "Varna — അഹം, ജീവിത സമീപനം ചേരുന്നു",
    Vashya: "Vashya — പരസ്പരം മനസ്സിലാക്കൽ, കൊടുക്കൽ-വാങ്ങൽ",
    Tara: "Tara — ആരോഗ്യം, ഭാഗ്യം ചേരുന്നു",
    Yoni: "Yoni — ശാരീരിക സുഖം, അടുപ്പം",
    "Graha Maitri": "Graha Maitri — മനസ്സുകളുടെ സൗഹൃദം, സംസാരിക്കുന്നതിലൂടെ ബന്ധം ദൃഢമാകുന്നു",
    Gana: "Gana — സമ്മർദ്ദത്തിൽ സ്വഭാവം, ദേഷ്യം വരുമ്പോൾ എങ്ങനെ പ്രതികരിക്കുന്നു",
    Bhakoot: "Bhakoot — പണം, കുടുംബം, വൈകാരിക സ്ഥിരത",
    Nadi: "Nadi — ആരോഗ്യവുമായി ബന്ധപ്പെട്ട ചേരുവ",
  },
};

export function kootaPlain(name: string, lang: string | null | undefined): string {
  return KOOTA_PLAIN[resolveMatchingLang(lang)][name] ?? name;
}

/** Exactly ONE next step — from the worry first, then the weakest koota.
 *  The "weakest" line carries a "{plain}" slot for the koota plain line. */
const NEXT_STEP: Record<MatchingCopyLang, { manglik: string; family: string; delay: string; loveArranged: string; weakest: string; default: string }> = {
  hi: {
    manglik: "आज का एक step: पहले Manglik cancellation check करो — बिना cancellation देखे कोई फैसला मत लो।",
    family: "आज का एक step: दोनों families के साथ पैसा और रहने को लेकर एक साफ़ बात-चीत करो।",
    delay: "आज का एक step: शादी के लिए एक साफ़ timeline पर दोनों families से बात करो — देरी का कारण समझना ही पहला step है।",
    loveArranged: "आज का एक step: एक-दूसरे की expectations — शादी के बाद रहना, काम और family — पर खुलकर बात करो।",
    weakest: "आज का एक step: सबसे कमज़ोर गुण ({plain}) पर बात-चीत से काम करो — समझ ही सबसे बड़ा उपाय है।",
    default: "आज का एक step: Gita ji से बात करके अपना सवाल साफ़ शब्दों में पूछो — पहली chat FREE है।",
  },
  hinglish: {
    manglik: "Aaj ka ek step: pehle Manglik cancellation check karo — bina cancellation dekhe koi faisla mat lo.",
    family: "Aaj ka ek step: dono families ke saath paisa aur rehne ko lekar ek saaf baat-cheet karo.",
    delay: "Aaj ka ek step: shaadi ke liye ek saaf timeline par dono families se baat karo — deri ka kaaran samajhna hi pehla step hai.",
    loveArranged: "Aaj ka ek step: ek dusre ki expectations — shaadi ke baad rehna, kaam aur family — par khulkar baat karo.",
    weakest: "Aaj ka ek step: sabse kamzor guna ({plain}) par baat-cheet se kaam karo — samajh hi sabse bada upay hai.",
    default: "Aaj ka ek step: Gita ji se baat karke apna sawaal saaf shabdon me poochho — pehli chat FREE hai.",
  },
  en: {
    manglik: "One step for today: check the Manglik cancellation first — do not decide before seeing it.",
    family: "One step for today: have one clear conversation with both families about money and living arrangements.",
    delay: "One step for today: talk with both families about a clear timeline for the marriage — understanding the reason for the delay is the first step.",
    loveArranged: "One step for today: talk openly about each other's expectations — living arrangements, work and family after marriage.",
    weakest: "One step for today: work on the weakest guna together by talking it through ({plain}) — understanding is the biggest remedy.",
    default: "One step for today: ask Gita ji your question in plain words — the first chat is FREE.",
  },
  te: {
    manglik: "ఈ రోజు ఒక అడుగు: ముందు Manglik రద్దును చూడండి — దాన్ని చూడకుండా నిర్ణయించవద్దు.",
    family: "ఈ రోజు ఒక అడుగు: డబ్బు, నివాసం గురించి రెండు కుటుంబాలతో ఒక స్పష్టమైన మాట్లాడుకోండి.",
    delay: "ఈ రోజు ఒక అడుగు: వివాహానికి స్పష్టమైన సమయం గురించి రెండు కుటుంబాలతో మాట్లాడండి — ఆలస్యానికి కారణం అర్థం చేసుకోవడమే మొదటి అడుగు.",
    loveArranged: "ఈ రోజు ఒక అడుగు: ఒకరి అంచనాల గురించి — వివాహం తర్వాత నివాసం, పని, కుటుంబం — బహిరంగంగా మాట్లాడండి.",
    weakest: "ఈ రోజు ఒక అడుగు: బలహీనమైన గుణంపై కలిసి మాట్లాడుకుని పని చేయండి ({plain}) — అర్థం చేసుకోవడమే అతిపెద్ద పరిహారం.",
    default: "ఈ రోజు ఒక అడుగు: Gita ji ని మీ ప్రశ్నను సరళమైన మాటల్లో అడగండి — మొదటి చాట్ FREE.",
  },
  ta: {
    manglik: "இன்று ஒரு படி: முதலில் Manglik நீக்கத்தை பாருங்கள் — அதை பார்க்காமல் முடிவு செய்யாதீர்கள்.",
    family: "இன்று ஒரு படி: பணம், வசிப்பிடம் பற்றி இரு குடும்பங்களுடன் ஒரு தெளிவான உரையாடல் நடத்துங்கள்.",
    delay: "இன்று ஒரு படி: திருமணத்திற்கான தெளிவான கால அட்டவணை பற்றி இரு குடும்பங்களுடன் பேசுங்கள் — தாமதத்தின் காரணத்தை புரிந்துகொள்வதே முதல் படி.",
    loveArranged: "இன்று ஒரு படி: ஒருவரின் எதிர்பார்ப்புகள் பற்றி — திருமணத்திற்கு பிறகு வசிப்பிடம், வேலை, குடும்பம் — வெளிப்படையாக பேசுங்கள்.",
    weakest: "இன்று ஒரு படி: பலவீனமான குணத்தில் ஒன்றாக பேசி வேலை செய்யுங்கள் ({plain}) — புரிந்துகொள்வதே மிகப்பெரிய பரிகாரம்.",
    default: "இன்று ஒரு படி: Gita ji யிடம் உங்கள் கேள்வியை எளிய வார்த்தைகளில் கேளுங்கள் — முதல் chat FREE.",
  },
  kn: {
    manglik: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: ಮೊದಲು Manglik ರದ್ದನ್ನು ನೋಡಿ — ಅದನ್ನು ನೋಡದೆ ನಿರ್ಧರಿಸಬೇಡಿ.",
    family: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: ಹಣ, ವಾಸದ ಬಗ್ಗೆ ಎರಡೂ ಕುಟುಂಬಗಳೊಂದಿಗೆ ಒಂದು ಸ್ಪಷ್ಟ ಸಂಭಾಷಣೆ ನಡೆಸಿ.",
    delay: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: ಮದುವೆಗೆ ಸ್ಪಷ್ಟ ಸಮಯದ ಬಗ್ಗೆ ಎರಡೂ ಕುಟುಂಬಗಳೊಂದಿಗೆ ಮಾತನಾಡಿ — ವಿಳಂಬದ ಕಾರಣ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದೇ ಮೊದಲ ಹೆಜ್ಜೆ.",
    loveArranged: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: ಒಬ್ಬರ ನಿರೀಕ್ಷೆಗಳ ಬಗ್ಗೆ — ಮದುವೆಯ ನಂತರ ವಾಸ, ಕೆಲಸ, ಕುಟುಂಬ — ಮುಕ್ತವಾಗಿ ಮಾತನಾಡಿ.",
    weakest: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: ದುರ್ಬಲ ಗುಣದ ಮೇಲೆ ಒಟ್ಟಿಗೆ ಮಾತನಾಡಿ ಕೆಲಸ ಮಾಡಿ ({plain}) — ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದೇ ದೊಡ್ಡ ಪರಿಹಾರ.",
    default: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ: Gita ji ಅವರನ್ನು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ಕೇಳಿ — ಮೊದಲ chat FREE.",
  },
  bn: {
    manglik: "আজকের একটি ধাপ: প্রথমে Manglik বাতিল দেখুন — তা না দেখে সিদ্ধান্ত নেবেন না।",
    family: "আজকের একটি ধাপ: টাকা ও থাকার ব্যবস্থা নিয়ে দুই পরিবারের সঙ্গে একটি স্পষ্ট কথা বলুন।",
    delay: "আজকের একটি ধাপ: বিয়ের জন্য একটি স্পষ্ট সময়সূচি নিয়ে দুই পরিবারের সঙ্গে কথা বলুন — দেরির কারণ বোঝাই প্রথম ধাপ।",
    loveArranged: "আজকের একটি ধাপ: একে অপরের প্রত্যাশা নিয়ে — বিয়ের পর থাকা, কাজ, পরিবার — খোলাখুলিভাবে কথা বলুন।",
    weakest: "আজকের একটি ধাপ: সবচেয়ে দুর্বল গুণটি নিয়ে একসঙ্গে কথা বলে কাজ করুন ({plain}) — বোঝাই সবচেয়ে বড় প্রতিকার।",
    default: "আজকের একটি ধাপ: Gita ji কে আপনার প্রশ্নটি সহজ কথায় জিজ্ঞাসা করুন — প্রথম chat FREE।",
  },
  mr: {
    manglik: "आजची एक पायरी: आधी Manglik रद्द होणे तपासा — ते पाहिल्याशिवाय निर्णय घेऊ नका.",
    family: "आजची एक पायरी: पैसा आणि राहण्याची व्यवस्था याबद्दल दोन्ही कुटुंबांशी एक स्पष्ट संवाद साधा.",
    delay: "आजची एक पायरी: लग्नासाठी स्पष्ट वेळापत्रकाबद्दल दोन्ही कुटुंबांशी बोला — उशिराचे कारण समजून घेणे हीच पहिली पायरी आहे.",
    loveArranged: "आजची एक पायरी: एकमेकांच्या अपेक्षांबद्दल — लग्नानंतर राहणे, काम, कुटुंब — मोकळेपणाने बोला.",
    weakest: "आजची एक पायरी: सर्वात कमकुवत गुणावर एकत्र बोलून काम करा ({plain}) — समजून घेणे हाच सर्वात मोठा उपाय आहे.",
    default: "आजची एक पायरी: Gita ji यांना तुमचा प्रश्न सोप्या शब्दांत विचारा — पहिली chat FREE आहे.",
  },
  gu: {
    manglik: "આજે એક પગલું: પહેલા Manglik રદ જુઓ — તે જોયા વિના નિર્ણય ન લો.",
    family: "આજે એક પગલું: પૈસા અને રહેવાની વ્યવસ્થા વિશે બંને પરિવારો સાથે એક સ્પષ્ટ વાત કરો.",
    delay: "આજે એક પગલું: લગ્ન માટે સ્પષ્ટ સમયપત્રક વિશે બંને પરિવારો સાથે વાત કરો — વિલંબનું કારણ સમજવું એ પહેલું પગલું છે.",
    loveArranged: "આજે એક પગલું: એકબીજાની અપેક્ષાઓ વિશે — લગ્ન પછી રહેવું, કામ, પરિવાર — ખુલ્લેઆમ વાત કરો.",
    weakest: "આજે એક પગલું: સૌથી નબળા ગુણ પર સાથે વાત કરીને કામ કરો ({plain}) — સમજવું એ સૌથી મોટો ઉપાય છે.",
    default: "આજે એક પગલું: Gita ji ને તમારો પ્રશ્ન સરળ શબ્દોમાં પૂછો — પહેલી chat FREE છે.",
  },
  ml: {
    manglik: "ഇന്ന് ഒരു ചുവട്: ആദ്യം Manglik റദ്ദ് നോക്കൂ — അത് കാണാതെ തീരുമാനിക്കരുത്.",
    family: "ഇന്ന് ഒരു ചുവട്: പണം, താമസം എന്നിവയെക്കുറിച്ച് രണ്ട് കുടുംബങ്ങളുമായി ഒരു വ്യക്തമായ സംഭാഷണം നടത്തൂ.",
    delay: "ഇന്ന് ഒരു ചുവട്: വിവാഹത്തിന് വ്യക്തമായ സമയക്രമത്തെക്കുറിച്ച് രണ്ട് കുടുംബങ്ങളുമായി സംസാരിക്കൂ — കാലതാമസത്തിന്റെ കാരണം മനസ്സിലാക്കുന്നതാണ് ആദ്യ ചുവട്.",
    loveArranged: "ഇന്ന് ഒരു ചുവട്: പരസ്പര പ്രതീക്ഷകളെക്കുറിച്ച് — വിവാഹത്തിന് ശേഷം താമസം, ജോലി, കുടുംബം — തുറന്ന് സംസാരിക്കൂ.",
    weakest: "ഇന്ന് ഒരു ചുവട്: ഏറ്റവും ദുർബലമായ ഗുണത്തിൽ ഒരുമിച്ച് സംസാരിച്ച് പ്രവർത്തിക്കൂ ({plain}) — മനസ്സിലാക്കുന്നതാണ് ഏറ്റവും വലിയ പരിഹാരം.",
    default: "ഇന്ന് ഒരു ചുവട്: Gita ji യോട് നിങ്ങളുടെ ചോദ്യം ലളിതമായ വാക്കുകളിൽ ചോദിക്കൂ — ആദ്യ chat FREE ആണ്.",
  },
};

export function nextStepFor(
  worry: MatchingWorryId | null | undefined,
  weakestKoota: string | null | undefined,
  lang: string | null | undefined,
): string {
  const s = NEXT_STEP[resolveMatchingLang(lang)];
  if (worry === "manglik") return s.manglik;
  if (worry === "family") return s.family;
  if (worry === "delay") return s.delay;
  if (worry === "love-arranged") return s.loveArranged;
  if (weakestKoota) return s.weakest.replace("{plain}", kootaPlain(weakestKoota, lang));
  return s.default;
}

/** Warm advance warning — shown BEFORE the guest fills the form. Login rule unchanged. */
const LOGIN_WARNING: Record<MatchingCopyLang, string> = {
  hi: "Result save करने और astrologer से बात करने के लिए login चाहिए। Google से 1 click में हो जाएगा। Matching में आपको 2 free generation मिलेंगे।",
  hinglish: "Result save karne aur astrologer se baat karne ke liye login chahiye. Google se 1 click me ho jayega. Matching me aapko 2 free generation milenge.",
  en: "Login is needed to save your result and talk to an astrologer. Google sign-in takes 1 click. You get 2 free generations for Matching.",
  te: "ఫలితాన్ని భద్రపరచడానికి, జ్యోతిష్యుడితో మాట్లాడటానికి Login అవసరం. Google sign-in 1 క్లిక్‌లో అవుతుంది. Matching కోసం మీకు 2 free generations లభిస్తాయి.",
  ta: "முடிவை சேமிக்கவும், ஜோதிடரிடம் பேசவும் Login தேவை. Google sign-in 1 கிளிக்கில் முடியும். Matching க்கு உங்களுக்கு 2 free generations கிடைக்கும்.",
  kn: "ಫಲಿತಾಂಶ ಉಳಿಸಲು, ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಲು Login ಬೇಕು. Google sign-in 1 ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಆಗುತ್ತದೆ. Matching ಗಾಗಿ ನಿಮಗೆ 2 free generations ಸಿಗುತ್ತವೆ.",
  bn: "ফলাফল সংরক্ষণ করতে ও জ্যোতিষীর সঙ্গে কথা বলতে Login দরকার। Google sign-in 1 ক্লিকে হয়। Matching-এর জন্য আপনি 2 free generations পাবেন।",
  mr: "निकाल जतन करण्यासाठी आणि ज्योतिषांशी बोलण्यासाठी Login आवश्यक आहे. Google sign-in 1 क्लिकमध्ये होते. Matching साठी तुम्हाला 2 free generations मिळतात.",
  gu: "પરિણામ સાચવવા અને જ્યોતિષી સાથે વાત કરવા Login જરૂરી છે. Google sign-in 1 ક્લિકમાં થાય છે. Matching માટે તમને 2 free generations મળે છે.",
  ml: "ഫലം സേവ് ചെയ്യാനും ജ്യോതിഷിയോട് സംസാരിക്കാനും Login ആവശ്യമാണ്. Google sign-in 1 ക്ലിക്കിൽ കഴിയും. Matching ന് നിങ്ങൾക്ക് 2 free generations ലഭിക്കും.",
};

export function loginWarning(lang: string | null | undefined): string {
  return LOGIN_WARNING[resolveMatchingLang(lang)];
}

const EMPTY_FORM_ERROR: Record<MatchingCopyLang, string> = {
  hi: "कृपया दोनों का नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें — फिर मिलान करें।",
  hinglish: "Kripya dono ka naam, janm tithi, janm samay aur janm sthan sahi bharein — phir milan karein.",
  en: "Please fill in both names, birth dates, birth times and birth places correctly — then match.",
  te: "దయచేసి రెండు పేర్లు, పుట్టిన తేదీలు, పుట్టిన సమయాలు, పుట్టిన స్థలాలు సరిగ్గా నింపండి — ఆ తర్వాత match చేయండి.",
  ta: "தயவுசெய்து இரு பெயர்கள், பிறந்த தேதிகள், பிறந்த நேரங்கள், பிறந்த இடங்களை சரியாக நிரப்புங்கள் — பிறகு match செய்யுங்கள்.",
  kn: "ದಯವಿಟ್ಟು ಎರಡೂ ಹೆಸರುಗಳು, ಜನ್ಮ ದಿನಾಂಕಗಳು, ಜನ್ಮ ಸಮಯಗಳು, ಜನ್ಮ ಸ್ಥಳಗಳನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ — ನಂತರ match ಮಾಡಿ.",
  bn: "দয়া করে দুটি নাম, জন্ম তারিখ, জন্ম সময় ও জন্মস্থান সঠিকভাবে পূরণ করুন — তারপর match করুন।",
  mr: "कृपया दोन्ही नावे, जन्मतारखा, जन्मवेळा आणि जन्मस्थाने बरोबर भरा — मग match करा.",
  gu: "કૃપા કરીને બંને નામ, જન્મ તારીખો, જન્મ સમય અને જન્મ સ્થળ બરાબર ભરો — પછી match કરો.",
  ml: "ദയവായി രണ്ട് പേരുകളും, ജനന തീയതികളും, ജനന സമയങ്ങളും, ജനന സ്ഥലങ്ങളും ശരിയായി പൂരിപ്പിക്കൂ — പിന്നീട് match ചെയ്യൂ.",
};

export function emptyFormError(lang: string | null | undefined): string {
  return EMPTY_FORM_ERROR[resolveMatchingLang(lang)];
}

/** Place lookup failed (not an empty form): the city name itself could not be found. */
const PLACE_NOT_FOUND_ERROR: Record<MatchingCopyLang, string> = {
  hi: "जन्म स्थान नहीं मिला — कृपया शहर का नाम सही लिखें या सुझावों में से चुनें, फिर मिलान करें।",
  hinglish: "Janm sthan nahi mila — kripya sheher ka naam sahi likhein ya suggestions me se chunein, phir milan karein.",
  en: "We could not find that birth place — please check the city spelling or pick it from the suggestions, then match.",
  te: "ఆ పుట్టిన స్థలం మాకు కనిపించలేదు — దయచేసి నగరం పేరు స్పెల్లింగ్ చూసుకోండి లేదా సూచనల నుండి ఎంచుకోండి, ఆ తర్వాత match చేయండి.",
  ta: "அந்த பிறந்த இடத்தை எங்களால் கண்டுபிடிக்க முடியவில்லை — தயவுசெய்து நகரத்தின் எழுத்துப்பிழையை சரிபார்க்கவும் அல்லது பரிந்துரைகளில் இருந்து தேர்ந்தெடுக்கவும், பிறகு match செய்யுங்கள்.",
  kn: "ಆ ಜನ್ಮ ಸ್ಥಳ ನಮಗೆ ಸಿಗಲಿಲ್ಲ — ದಯವಿಟ್ಟು ನಗರದ ಕಾಗುಣಿತ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಸಲಹೆಗಳಿಂದ ಆಯ್ಕೆಮಾಡಿ, ನಂತರ match ಮಾಡಿ.",
  bn: "সেই জন্মস্থানটি আমরা খুঁজে পাইনি — দয়া করে শহরের বানান দেখুন বা পরামর্শ থেকে বেছে নিন, তারপর match করুন।",
  mr: "ते जन्मस्थान आम्हाला सापडले नाही — कृपया शहराचे स्पेलिंग तपासा किंवा सूचनांमधून निवडा, मग match करा.",
  gu: "તે જન્મ સ્થળ અમને મળ્યું નથી — કૃપા કરીને શહેરની જોડણી તપાસો અથવા સૂચનોમાંથી પસંદ કરો, પછી match કરો.",
  ml: "ആ ജനന സ്ഥലം ഞങ്ങൾക്ക് കണ്ടെത്താനായില്ല — ദയവായി നഗരത്തിന്റെ അക്ഷരവിന്യാസം പരിശോധിക്കൂ അല്ലെങ്കിൽ നിർദ്ദേശങ്ങളിൽ നിന്ന് തിരഞ്ഞെടുക്കൂ, പിന്നീട് match ചെയ്യൂ.",
};

export function placeNotFoundError(lang: string | null | undefined): string {
  return PLACE_NOT_FOUND_ERROR[resolveMatchingLang(lang)];
}

/** FAQ + footer — SANNI's exact content, in the Page, never in the API route.
 *  faqTitle / footer / copyright / disclaimer stay the same English lines
 *  in every language, exactly as they already were for hi / hinglish / en. */
const FAQ_BODY: Record<MatchingCopyLang, { introTitle: string; introBody: string; faqs: { q: string; a: string }[] }> = {
  hi: {
    introTitle: "Free Kundli Matching for Marriage",
    introBody:
      "विवाह जीवन का सबसे महत्वपूर्ण निर्णय है। कुंडली मिलान (Gun Milan) में 36 गुणों का मिलान किया जाता है जिसमें वर्ण, वश्य, तारा, योनि, ग्रह मैत्री, गण, भकूट और नाड़ी शामिल हैं। GitaTalk के AI ज्योतिषी से मुफ्त कुंडली मिलान करें और जानें कि आपका और आपके पार्टनर का मिलान कैसा है।",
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
  },
  hinglish: {
    introTitle: "Free Kundli Matching for Marriage",
    introBody:
      "Vivah jeevan ka sabse mahatvapurna nirnay hai. Kundli Milan (Gun Milan) me 36 gunon ka milan kiya jata hai — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot aur Nadi. GitaTalk ke AI Jyotishi se muft Kundli Milan karein aur jaanein aapka aur aapke partner ka milan kaisa hai.",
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
  },
  en: {
    introTitle: "Free Kundli Matching for Marriage",
    introBody:
      "Marriage is the most important decision of life. In Kundli Milan (Gun Milan), 36 gunas are matched — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot and Nadi. Do a free Kundli Milan with GitaTalk's AI astrologer and know how you and your partner match.",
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
  },
  te: {
    introTitle: "వివాహం కోసం ఉచిత Kundli Matching",
    introBody:
      "వివాహం జీవితంలో అత్యంత ముఖ్యమైన నిర్ణయం. Kundli Milan (Gun Milan) లో 36 గుణాలు కలుపుతారు — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi. GitaTalk AI జ్యోతిష్యుడితో ఉచిత Kundli Milan చేసి, మీరు, మీ భాగస్వామి ఎలా కలుస్తారో తెలుసుకోండి.",
    faqs: [
      {
        q: "వివాహానికి ఎన్ని గుణాలు కలవడం మంచిదిగా భావిస్తారు?",
        a: "36 గుణాల్లో 18 లేదా అంతకంటే ఎక్కువ కలవడం వివాహానికి మంచిదిగా భావిస్తారు. గుణాలు తక్కువ ఉన్నా, Kundli లో dosha రద్దు (Cancellation) ఉంటే సంబంధం బలంగా మారుతుంది.",
      },
      {
        q: "Manglik Dosha రద్దు అవుతుందా?",
        a: "అవును — ఇద్దరు భాగస్వాములు Manglik అయితే, లేదా Kundli లో Guru/Shani దృష్టి ఉంటే, Manglik Dosha ప్రభావం రద్దు అవుతుంది.",
      },
    ],
  },
  ta: {
    introTitle: "திருமணத்திற்கான இலவச Kundli Matching",
    introBody:
      "திருமணம் வாழ்க்கையின் மிக முக்கியமான முடிவு. Kundli Milan (Gun Milan) இல் 36 குணங்கள் பொருத்தப்படுகின்றன — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi. GitaTalk AI ஜோதிடருடன் இலவச Kundli Milan செய்து, நீங்களும் உங்கள் துணையும் எப்படி பொருந்துகிறீர்கள் என்று தெரிந்துகொள்ளுங்கள்.",
    faqs: [
      {
        q: "திருமணத்திற்கு எத்தனை குணங்கள் பொருந்துவது நல்லதாக கருதப்படுகிறது?",
        a: "36 குணங்களில் 18 அல்லது அதற்கு மேல் பொருந்துவது திருமணத்திற்கு நல்லதாக கருதப்படுகிறது. குணங்கள் குறைவாக இருந்தாலும், Kundli யில் dosha நீக்கம் (Cancellation) இருந்தால் உறவு வலுவாக மாறும்.",
      },
      {
        q: "Manglik Dosha நீங்குமா?",
        a: "ஆம் — இரு துணைகளும் Manglik ஆக இருந்தால், அல்லது Kundli யில் Guru/Shani பார்வை இருந்தால், Manglik Dosha விளைவு நீங்கும்.",
      },
    ],
  },
  kn: {
    introTitle: "ಮದುವೆಗಾಗಿ ಉಚಿತ Kundli Matching",
    introBody:
      "ಮದುವೆ ಜೀವನದ ಅತ್ಯಂತ ಮುಖ್ಯ ನಿರ್ಧಾರ. Kundli Milan (Gun Milan) ನಲ್ಲಿ 36 ಗುಣಗಳನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತದೆ — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi. GitaTalk AI ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಉಚಿತ Kundli Milan ಮಾಡಿ, ನೀವು, ನಿಮ್ಮ ಸಂಗಾತಿ ಹೇಗೆ ಹೊಂದುತ್ತೀರಿ ಎಂದು ತಿಳಿಯಿರಿ.",
    faqs: [
      {
        q: "ಮದುವೆಗೆ ಎಷ್ಟು ಗುಣಗಳು ಹೊಂದುವುದು ಒಳ್ಳೆಯದು ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ?",
        a: "36 ಗುಣಗಳಲ್ಲಿ 18 ಅಥವಾ ಹೆಚ್ಚು ಹೊಂದುವುದು ಮದುವೆಗೆ ಒಳ್ಳೆಯದು ಎಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ. ಗುಣಗಳು ಕಡಿಮೆ ಇದ್ದರೂ, Kundli ನಲ್ಲಿ dosha ರದ್ದು (Cancellation) ಇದ್ದರೆ ಸಂಬಂಧ ಬಲವಾಗುತ್ತದೆ.",
      },
      {
        q: "Manglik Dosha ರದ್ದಾಗುತ್ತದೆಯೇ?",
        a: "ಹೌದು — ಇಬ್ಬರೂ ಸಂಗಾತಿಗಳು Manglik ಆಗಿದ್ದರೆ, ಅಥವಾ Kundli ನಲ್ಲಿ Guru/Shani ದೃಷ್ಟಿ ಇದ್ದರೆ, Manglik Dosha ಪರಿಣಾಮ ರದ್ದಾಗುತ್ತದೆ.",
      },
    ],
  },
  bn: {
    introTitle: "বিয়ের জন্য বিনামূল্যে Kundli Matching",
    introBody:
      "বিয়ে জীবনের সবচেয়ে গুরুত্বপূর্ণ সিদ্ধান্ত। Kundli Milan (Gun Milan)-এ 36টি গুণ মেলানো হয় — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot ও Nadi। GitaTalk-এর AI জ্যোতিষীর সঙ্গে বিনামূল্যে Kundli Milan করুন ও জানুন আপনি ও আপনার সঙ্গী কতটা মানানসই।",
    faqs: [
      {
        q: "বিয়ের জন্য কত গুণ মেলা ভালো বলে মনে করা হয়?",
        a: "36 গুণের মধ্যে 18 বা তার বেশি মেলা বিয়ের জন্য ভালো বলে মনে করা হয়। গুণ কম হলেও, Kundli-তে dosha বাতিল (Cancellation) থাকলে সম্পর্ক শক্তিশালী হয়ে ওঠে।",
      },
      {
        q: "Manglik Dosha কি বাতিল হতে পারে?",
        a: "হ্যাঁ — দুই সঙ্গীই Manglik হলে, অথবা Kundli-তে Guru/Shani-র দৃষ্টি থাকলে, Manglik Dosha-র প্রভাব বাতিল হয়।",
      },
    ],
  },
  mr: {
    introTitle: "लग्नासाठी मोफत Kundli Matching",
    introBody:
      "लग्न हा आयुष्यातील सर्वात महत्त्वाचा निर्णय आहे. Kundli Milan (Gun Milan) मध्ये 36 गुण जुळवले जातात — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot आणि Nadi. GitaTalk च्या AI ज्योतिषांबरोबर मोफत Kundli Milan करा आणि तुम्ही व तुमचे जोडीदार किती जुळता हे जाणून घ्या.",
    faqs: [
      {
        q: "लग्नासाठी किती गुण जुळणे चांगले मानले जाते?",
        a: "36 गुणांपैकी 18 किंवा त्यापेक्षा जास्त गुण जुळणे लग्नासाठी चांगले मानले जाते. गुण कमी असले तरी, Kundli मध्ये dosha रद्द (Cancellation) असेल तर नाते मजबूत होते.",
      },
      {
        q: "Manglik Dosha रद्द होऊ शकतो का?",
        a: "होय — दोन्ही जोडीदार Manglik असतील, किंवा Kundli मध्ये Guru/Shani ची दृष्टी असेल, तर Manglik Dosha चा प्रभाव रद्द होतो.",
      },
    ],
  },
  gu: {
    introTitle: "લગ્ન માટે મફત Kundli Matching",
    introBody:
      "લગ્ન એ જીવનનો સૌથી મહત્વપૂર્ણ નિર્ણય છે. Kundli Milan (Gun Milan) માં 36 ગુણ મેળવવામાં આવે છે — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot અને Nadi. GitaTalk ના AI જ્યોતિષી સાથે મફત Kundli Milan કરો અને જાણો કે તમે અને તમારા સાથી કેટલા મળો છો.",
    faqs: [
      {
        q: "લગ્ન માટે કેટલા ગુણ મળવા સારા ગણાય છે?",
        a: "36 ગુણમાંથી 18 કે તેથી વધુ મળવા લગ્ન માટે સારા ગણાય છે. ગુણ ઓછા હોય તો પણ, Kundli માં dosha રદ (Cancellation) હોય તો સંબંધ મજબૂત બને છે.",
      },
      {
        q: "Manglik Dosha રદ થઈ શકે?",
        a: "હા — બંને સાથી Manglik હોય, અથવા Kundli માં Guru/Shani ની દૃષ્ટિ હોય, તો Manglik Dosha ની અસર રદ થાય છે.",
      },
    ],
  },
  ml: {
    introTitle: "വിവാഹത്തിന് സൗജന്യ Kundli Matching",
    introBody:
      "വിവാഹം ജീവിതത്തിലെ ഏറ്റവും പ്രധാനപ്പെട്ട തീരുമാനമാണ്. Kundli Milan (Gun Milan) ൽ 36 ഗുണങ്ങൾ ചേർക്കുന്നു — Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi. GitaTalk AI ജ്യോതിഷിയോടൊപ്പം സൗജന്യ Kundli Milan ചെയ്ത് നിങ്ങളും നിങ്ങളുടെ പങ്കാളിയും എങ്ങനെ ചേരുന്നുവെന്ന് അറിയൂ.",
    faqs: [
      {
        q: "വിവാഹത്തിന് എത്ര ഗുണങ്ങൾ ചേരുന്നത് നല്ലതായി കണക്കാക്കുന്നു?",
        a: "36 ഗുണങ്ങളിൽ 18 അല്ലെങ്കിൽ അതിൽ കൂടുതൽ ചേരുന്നത് വിവാഹത്തിന് നല്ലതായി കണക്കാക്കുന്നു. ഗുണങ്ങൾ കുറവാണെങ്കിലും, Kundli യിൽ dosha റദ്ദ് (Cancellation) ഉണ്ടെങ്കിൽ ബന്ധം ശക്തമാകും.",
      },
      {
        q: "Manglik Dosha റദ്ദ് ആകുമോ?",
        a: "അതെ — രണ്ട് പങ്കാളികളും Manglik ആണെങ്കിൽ, അല്ലെങ്കിൽ Kundli യിൽ Guru/Shani ദൃഷ്ടി ഉണ്ടെങ്കിൽ, Manglik Dosha യുടെ ഫലം റദ്ദ് ആകും.",
      },
    ],
  },
};

export function matchingFaq(lang: string | null | undefined): {
  introTitle: string;
  introBody: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerNote: string;
  copyright: string;
  disclaimer: string;
} {
  const b = FAQ_BODY[resolveMatchingLang(lang)];
  return {
    introTitle: b.introTitle,
    introBody: b.introBody,
    faqTitle: "Frequently Asked Questions (FAQs)",
    faqs: b.faqs,
    footerNote: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
    copyright: "© 2026 GitaTalk (gitatalk.in). All rights reserved.",
    disclaimer: "Astrology is for guidance purposes only. Not a substitute for professional advice.",
  };
}
