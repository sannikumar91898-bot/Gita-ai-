import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users } from "@/schema";
import { calculateVedicMatching } from "@/lib/vedic-matching";
import { TOOL_PRICE_PAISE, TOOL_PRICE_RUPEES } from "@/lib/tool-pricing";
import { recordWalletCharge } from "@/lib/wallet-ledger";
import { logFunnelEvent } from "@/lib/analytics-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FREE_MATCHING_LIMIT = 2;
const COST_PER_MATCHING_PAISE = TOOL_PRICE_PAISE.matching; // ₹2, unchanged — see lib/tool-pricing.ts

const LANG_KEYS: string[] = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];

interface GeneralMessages {
  soulSummary: string;
  strengths: string[];
  attentionAreas: string[];
  practicalAdvice: string[];
  nextMuhurat: string;
  nextDasha: string;
  nextChat: string;
  nextPdf: string;
  disclaimer: string;
}

const ERR: Record<string, Record<string, string>> = {
  hi: {
    login: "कृपया पहले लॉगिन करें।",
    invalid: "कृपया दोनों का नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें।",
    future: "जन्म तिथि भविष्य की नहीं हो सकती। कृपया सही जन्म तिथि डालें।",
    balance: "आपके फ्री मिलान खत्म हो गए हैं। जारी रखने के लिए वॉलेट रिचार्ज करें।",
    calc: "कुंडली की गणना में समस्या आई। कृपया दोबारा कोशिश करें।",
  },
  hinglish: {
    login: "Kripya pehle login karein.",
    invalid: "Kripya dono ka naam, janm tithi, janm samay aur janm sthan sahi bharein.",
    future: "Janm tithi bhavishya ki nahi ho sakti. Kripya sahi janm tithi daalein.",
    balance: "Aapke free milan khatam ho gaye hain. Jaari rakhne ke liye wallet recharge karein.",
    calc: "Kundli ki ganana mein problem aayi. Kripya dobara try karein.",
  },
  en: {
    login: "Please login first.",
    invalid: "Please fill both names, birth dates, birth times and birth places correctly.",
    future: "Birth date cannot be in the future. Please enter a valid birth date.",
    balance: "Your free matchings are over. Please recharge your wallet to continue.",
    calc: "There was a problem calculating the Kundli. Please try again.",
  },
  te: {
    login: "దయచేసి ముందు login చేయండి.",
    invalid: "దయచేసి రెండు పేర్లు, పుట్టిన తేదీలు, పుట్టిన సమయాలు, పుట్టిన స్థలాలు సరిగ్గా నింపండి.",
    future: "పుట్టిన తేదీ భవిష్యత్తులో ఉండకూడదు. దయచేసి సరైన పుట్టిన తేదీ నమోదు చేయండి.",
    balance: "మీ free matching లు పూర్తయ్యాయి. కొనసాగడానికి దయచేసి wallet recharge చేయండి.",
    calc: "Kundli లెక్కించడంలో సమస్య వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి.",
  },
  ta: {
    login: "தயவுசெய்து முதலில் login செய்யுங்கள்.",
    invalid: "தயவுசெய்து இரு பெயர்கள், பிறந்த தேதிகள், பிறந்த நேரங்கள், பிறந்த இடங்களை சரியாக நிரப்புங்கள்.",
    future: "பிறந்த தேதி எதிர்காலத்தில் இருக்க முடியாது. தயவுசெய்து சரியான பிறந்த தேதியை உள்ளிடுங்கள்.",
    balance: "உங்கள் free matching கள் முடிந்துவிட்டன. தொடர தயவுசெய்து wallet recharge செய்யுங்கள்.",
    calc: "Kundli கணக்கிடுவதில் சிக்கல் ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.",
  },
  kn: {
    login: "ದಯವಿಟ್ಟು ಮೊದಲು login ಮಾಡಿ.",
    invalid: "ದಯವಿಟ್ಟು ಎರಡೂ ಹೆಸರುಗಳು, ಜನ್ಮ ದಿನಾಂಕಗಳು, ಜನ್ಮ ಸಮಯಗಳು, ಜನ್ಮ ಸ್ಥಳಗಳನ್ನು ಸರಿಯಾಗಿ ಭರ್ತಿ ಮಾಡಿ.",
    future: "ಜನ್ಮ ದಿನಾಂಕ ಭವಿಷ್ಯದಲ್ಲಿ ಇರಬಾರದು. ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕ ನಮೂದಿಸಿ.",
    balance: "ನಿಮ್ಮ free matching ಗಳು ಮುಗಿದಿವೆ. ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು wallet recharge ಮಾಡಿ.",
    calc: "Kundli ಲೆಕ್ಕ ಹಾಕುವಲ್ಲಿ ಸಮಸ್ಯೆ ಆಯಿತು. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },
  bn: {
    login: "দয়া করে প্রথমে login করুন।",
    invalid: "দয়া করে দুটি নাম, জন্ম তারিখ, জন্ম সময় ও জন্মস্থান সঠিকভাবে পূরণ করুন।",
    future: "জন্ম তারিখ ভবিষ্যতে হতে পারে না। দয়া করে সঠিক জন্ম তারিখ দিন।",
    balance: "আপনার free matching শেষ হয়ে গেছে। চালিয়ে যেতে দয়া করে wallet recharge করুন।",
    calc: "Kundli হিসাব করতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।",
  },
  mr: {
    login: "कृपया आधी login करा.",
    invalid: "कृपया दोन्ही नावे, जन्मतारखा, जन्मवेळा आणि जन्मस्थाने बरोबर भरा.",
    future: "जन्मतारीख भविष्यात असू शकत नाही. कृपया बरोबर जन्मतारीख भरा.",
    balance: "तुमचे free matching संपले आहेत. पुढे जाण्यासाठी कृपया wallet recharge करा.",
    calc: "Kundli मोजण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा.",
  },
  gu: {
    login: "કૃપા કરીને પહેલા login કરો.",
    invalid: "કૃપા કરીને બંને નામ, જન્મ તારીખો, જન્મ સમય અને જન્મ સ્થળ બરાબર ભરો.",
    future: "જન્મ તારીખ ભવિષ્યમાં હોઈ શકે નહીં. કૃપા કરીને સાચી જન્મ તારીખ આપો.",
    balance: "તમારા free matching પૂરા થઈ ગયા છે. આગળ વધવા કૃપા કરીને wallet recharge કરો.",
    calc: "Kundli ગણવામાં સમસ્યા થઈ. કૃપા કરીને ફરી પ્રયાસ કરો.",
  },
  ml: {
    login: "ദയവായി ആദ്യം login ചെയ്യൂ.",
    invalid: "ദയവായി രണ്ട് പേരുകളും, ജനന തീയതികളും, ജനന സമയങ്ങളും, ജനന സ്ഥലങ്ങളും ശരിയായി പൂരിപ്പിക്കൂ.",
    future: "ജനന തീയതി ഭാവിയിലാകാൻ കഴിയില്ല. ദയവായി ശരിയായ ജനന തീയതി നൽകൂ.",
    balance: "നിങ്ങളുടെ free matching കൾ തീർന്നു. തുടരാൻ ദയവായി wallet recharge ചെയ്യൂ.",
    calc: "Kundli കണക്കാക്കുന്നതിൽ പ്രശ്നമുണ്ടായി. ദയവായി വീണ്ടും ശ്രമിക്കൂ.",
  },
};

function errText(lang: string, key: string): string {
  const d = ERR[lang] || ERR.en;
  return d[key] || ERR.en[key];
}

const DOSHA_TXT: Record<string, Record<string, string>> = {
  hi: { manglik: "मंगल दोष", nadi: "नाड़ी दोष", bhakoot: "भकूट दोष", present: "उपस्थित", cancelled: "निवारित (दोष भंग)", absent: "कोई दोष नहीं" },
  hinglish: { manglik: "Manglik Dosh", nadi: "Nadi Dosh", bhakoot: "Bhakoot Dosh", present: "Upasthit", cancelled: "Nivarit", absent: "Koi dosh nahi" },
  en: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha", present: "Present", cancelled: "Cancelled", absent: "No dosha" },
  te: { manglik: "కుజ దోషం", nadi: "నాడి దోషం", bhakoot: "భకూట దోషం", present: "ఉంది", cancelled: "నివారణ అయ్యింది", absent: "దోషం లేదు" },
  ta: { manglik: "செவ்வாய் தோஷம்", nadi: "நாடி தோஷம்", bhakoot: "பகூட தோஷம்", present: "உள்ளது", cancelled: "நீங்கியது", absent: "தோஷம் இல்லை" },
  kn: { manglik: "ಮಂಗಳ ದೋಷ", nadi: "ನಾಡಿ ದೋಷ", bhakoot: "ಭಕೂಟ ದೋಷ", present: "ಇದೆ", cancelled: "ನಿವಾರಣೆಯಾಗಿದೆ", absent: "ದೋಷ ಇಲ್ಲ" },
  bn: { manglik: "মঙ্গল দোষ", nadi: "নাড়ী দোষ", bhakoot: "ভকূট দোষ", present: "আছে", cancelled: "নিবারিত", absent: "কোনো দোষ নেই" },
  mr: { manglik: "मंगळ दोष", nadi: "नाडी दोष", bhakoot: "भकूट दोष", present: "आहे", cancelled: "निवारण झाले", absent: "कोणताही दोष नाही" },
  gu: { manglik: "મંગળ દોષ", nadi: "નાડી દોષ", bhakoot: "ભકૂટ દોષ", present: "છે", cancelled: "નિવારણ થયું", absent: "કોઈ દોષ નથી" },
  ml: { manglik: "ചൊവ്വാ ദോഷം", nadi: "നാടി ദോഷം", bhakoot: "ഭകൂട ദോഷം", present: "ഉണ്ട്", cancelled: "പരിഹരിച്ചു", absent: "ദോഷമില്ല" },
};

function buildDoshaNotes(lang: string, doshas: any): string[] {
  const t = DOSHA_TXT[lang] || DOSHA_TXT.en;
  return ["manglik", "nadi", "bhakoot"].map(function (k) {
    const d = doshas[k];
    const status = !d.present ? t.absent : d.cancelled ? t.cancelled : t.present;
    let line = t[k] + ": " + status;
    // Dosha reason ab har bhasha me localized hai (lib/vedic-matching.ts
    // REASON_TXT) — pehle sirf hi me dikhta tha, baaki me chhup jata tha.
    if (d.present && d.reason) line += " — " + d.reason;
    return line;
  });
}

// Har koota ka seedha, real-life matlab — 10 bhashaon me poora.
const KOOTA_PLAIN: Record<string, Record<string, string>> = {
  hi: {
    Varna: "सामाजिक तालमेल — आप दोनों एक-दूसरे के साथ सहज रहते हैं",
    Vashya: "एक-दूसरे को समझना और साथ चलना",
    Tara: "भाग्य का साथ — अच्छे समय में एक-दूसरे का सहारा",
    Yoni: "आपसी आकर्षण और रोज़ की लय",
    "Graha Maitri": "सोच और मन का मेल — mental compatibility",
    Gana: "स्वभाव का तालमेल — आदतें एक-दूसरे से मिलती हैं",
    Bhakoot: "भावनात्मक स्थिरता — मुश्किल समय में साथ खड़े रहना",
    Nadi: "स्वास्थ्य और संतान सुख का संकेत",
  },
  hinglish: {
    Varna: "Social taal-mel — aap dono ek-doosre ke saath sahaj rehte hain",
    Vashya: "Ek-doosre ko samajhna aur saath chalna",
    Tara: "Bhagya ka saath — achhe samay me ek-doosre ka sahara",
    Yoni: "Aapsi aakarshan aur roz ki lay",
    "Graha Maitri": "Soch aur mann ka mel — mental compatibility",
    Gana: "Swabhav ka taal-mel — aadatein ek-doosre se milti hain",
    Bhakoot: "Bhavnatmak sthirta — mushkil samay me saath khade rehna",
    Nadi: "Swasthya aur santan sukh ka sanket",
  },
  en: {
    Varna: "Social harmony — you both feel at ease with each other",
    Vashya: "Understanding each other and moving together",
    Tara: "Fortune's support — standing by each other in good times",
    Yoni: "Mutual attraction and everyday rhythm",
    "Graha Maitri": "Meeting of minds — mental compatibility",
    Gana: "Matching temperaments — habits that go together",
    Bhakoot: "Emotional stability — standing together in hard times",
    Nadi: "A sign of health and happiness with children",
  },
  te: {
    Varna: "సామాజిక సామరస్యం — మీ ఇద్దరూ ఒకరితో ఒకరు సుఖంగా ఉంటారు",
    Vashya: "ఒకరినొకరు అర్థం చేసుకోవడం, కలిసి ముందుకు సాగడం",
    Tara: "అదృష్టం తోడు — మంచి సమయంలో ఒకరికి ఒకరు అండగా నిలవడం",
    Yoni: "పరస్పర ఆకర్షణ, రోజువారీ లయ",
    "Graha Maitri": "మనసుల కలయిక — మానసిక అనుకూలత",
    Gana: "కలిసే స్వభావాలు — కలిసిపోయే అలవాట్లు",
    Bhakoot: "భావోద్వేగ స్థిరత్వం — కష్ట సమయంలో కలిసి నిలవడం",
    Nadi: "ఆరోగ్యం, పిల్లలతో సంతోషానికి సంకేతం",
  },
  ta: {
    Varna: "சமூக இணக்கம் — நீங்கள் இருவரும் ஒருவருடன் ஒருவர் வசதியாக இருக்கிறீர்கள்",
    Vashya: "ஒருவரை ஒருவர் புரிந்துகொண்டு ஒன்றாக முன்னேறுவது",
    Tara: "அதிர்ஷ்டத்தின் துணை — நல்ல நேரத்தில் ஒருவருக்கு ஒருவர் துணையாக நிற்பது",
    Yoni: "பரஸ்பர ஈர்ப்பு, அன்றாட தாளம்",
    "Graha Maitri": "மனங்களின் சந்திப்பு — மன பொருத்தம்",
    Gana: "பொருந்தும் இயல்புகள் — ஒத்துப்போகும் பழக்கங்கள்",
    Bhakoot: "உணர்வு நிலைத்தன்மை — கடின நேரத்தில் ஒன்றாக நிற்பது",
    Nadi: "ஆரோக்கியம், குழந்தைகளுடன் மகிழ்ச்சிக்கான அறிகுறி",
  },
  kn: {
    Varna: "ಸಾಮಾಜಿಕ ಸಾಮರಸ್ಯ — ನೀವಿಬ್ಬರೂ ಒಬ್ಬರ ಜೊತೆ ಒಬ್ಬರು ಆರಾಮವಾಗಿರುತ್ತೀರಿ",
    Vashya: "ಒಬ್ಬರನ್ನೊಬ್ಬರು ಅರ್ಥಮಾಡಿಕೊಂಡು ಒಟ್ಟಿಗೆ ಮುಂದುವರಿಯುವುದು",
    Tara: "ಅದೃಷ್ಟದ ಬೆಂಬಲ — ಒಳ್ಳೆಯ ಸಮಯದಲ್ಲಿ ಒಬ್ಬರಿಗೊಬ್ಬರು ಬೆಂಬಲವಾಗಿ ನಿಲ್ಲುವುದು",
    Yoni: "ಪರಸ್ಪರ ಆಕರ್ಷಣೆ, ದಿನನಿತ್ಯದ ಲಯ",
    "Graha Maitri": "ಮನಸ್ಸುಗಳ ಸಂಧಿ — ಮಾನಸಿಕ ಹೊಂದಾಣಿಕೆ",
    Gana: "ಹೊಂದುವ ಸ್ವಭಾವಗಳು — ಒಟ್ಟಿಗೆ ಹೋಗುವ ಅಭ್ಯಾಸಗಳು",
    Bhakoot: "ಭಾವನಾತ್ಮಕ ಸ್ಥಿರತೆ — ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಒಟ್ಟಿಗೆ ನಿಲ್ಲುವುದು",
    Nadi: "ಆರೋಗ್ಯ, ಮಕ್ಕಳೊಂದಿಗೆ ಸಂತೋಷದ ಸಂಕೇತ",
  },
  bn: {
    Varna: "সামাজিক সামঞ্জস্য — আপনারা দুজন একে অপরের সঙ্গে স্বাচ্ছন্দ্যে থাকেন",
    Vashya: "একে অপরকে বুঝে একসঙ্গে এগিয়ে চলা",
    Tara: "ভাগ্যের সহায়তা — ভালো সময়ে একে অপরের পাশে দাঁড়ানো",
    Yoni: "পারস্পরিক আকর্ষণ, দৈনন্দিন ছন্দ",
    "Graha Maitri": "মনের মিলন — মানসিক মানানসই",
    Gana: "মানানসই স্বভাব — একসঙ্গে যায় এমন অভ্যাস",
    Bhakoot: "মানসিক স্থিতি — কঠিন সময়ে একসঙ্গে দাঁড়ানো",
    Nadi: "স্বাস্থ্য ও সন্তানদের সঙ্গে সুখের চিহ্ন",
  },
  mr: {
    Varna: "सामाजिक सुसंवाद — तुम्ही दोघे एकमेकांसोबत सहज वाटता",
    Vashya: "एकमेकांना समजून घेऊन एकत्र पुढे जाणे",
    Tara: "नशिबाची साथ — चांगल्या काळात एकमेकांच्या पाठीशी उभे राहणे",
    Yoni: "परस्पर आकर्षण, रोजची लय",
    "Graha Maitri": "मनांची भेट — मानसिक जुळवणी",
    Gana: "जुळणारे स्वभाव — एकत्र जाणाऱ्या सवयी",
    Bhakoot: "भावनिक स्थिरता — कठीण काळात एकत्र उभे राहणे",
    Nadi: "आरोग्य आणि मुलांसोबत आनंदाचे लक्षण",
  },
  gu: {
    Varna: "સામાજિક સુમેળ — તમે બંને એકબીજા સાથે આરામથી રહો છો",
    Vashya: "એકબીજાને સમજીને સાથે આગળ વધવું",
    Tara: "નસીબનો સાથ — સારા સમયમાં એકબીજાની પડખે ઊભા રહેવું",
    Yoni: "પરસ્પર આકર્ષણ, રોજિંદી લય",
    "Graha Maitri": "મનનું મિલન — માનસિક સુસંગતતા",
    Gana: "મળતા સ્વભાવ — સાથે જતી ટેવો",
    Bhakoot: "ભાવનાત્મક સ્થિરતા — મુશ્કેલ સમયમાં સાથે ઊભા રહેવું",
    Nadi: "આરોગ્ય અને બાળકો સાથે સુખની નિશાની",
  },
  ml: {
    Varna: "സാമൂഹിക യോജിപ്പ് — നിങ്ങൾ രണ്ടുപേരും പരസ്പരം സുഖമായി ഇരിക്കുന്നു",
    Vashya: "പരസ്പരം മനസ്സിലാക്കി ഒരുമിച്ച് മുന്നോട്ട് പോകൽ",
    Tara: "ഭാഗ്യത്തിന്റെ പിന്തുണ — നല്ല സമയത്ത് പരസ്പരം താങ്ങായി നിൽക്കൽ",
    Yoni: "പരസ്പര ആകർഷണം, ദൈനംദിന താളം",
    "Graha Maitri": "മനസ്സുകളുടെ കൂടിച്ചേരൽ — മാനസിക ചേരുവ",
    Gana: "ചേരുന്ന സ്വഭാവങ്ങൾ — ഒരുമിച്ച് പോകുന്ന ശീലങ്ങൾ",
    Bhakoot: "വൈകാരിക സ്ഥിരത — പ്രയാസ സമയത്ത് ഒരുമിച്ച് നിൽക്കൽ",
    Nadi: "ആരോഗ്യം, കുട്ടികളോടൊപ്പമുള്ള സന്തോഷത്തിന്റെ സൂചന",
  },
};

const BAND_WORD: Record<string, Record<string, string>> = {
  hi: { excellent: "बहुत ही अच्छा", "very-good": "बहुत अच्छा", good: "अच्छा", average: "ठीक-ठाक", "needs-improvement": "ध्यान देने लायक" },
  hinglish: { excellent: "bahut hi achha", "very-good": "bahut achha", good: "achha", average: "theek-thaak", "needs-improvement": "dhyaan dene layak" },
  en: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  te: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  ta: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  kn: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  bn: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  mr: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  gu: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
  ml: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
};

const MSG_TXT: Record<string, Record<string, string>> = {
  hi: {
    soulPrefix: "{boy} और {girl} का मिलान",
    soulSuffix: "है। हर रिश्ते में कुछ बातें अच्छी होती हैं, कुछ पर थोड़ा ध्यान देना होता है — नीचे दोनों साफ-साफ बताई गई हैं।",
    attentionPrefix: "ध्यान देने वाली बात: ",
    noAttention: "कोई खास चिंता की बात नहीं दिख रही — सब कुछ संतुलित है।",
    adviceDosha: "मांगलिक दोष के बारे में शांति से समझने के लिए गीता जी से एक बार बात करें — पहली चैट FREE है।",
    adviceCare: "जिन बातों पर ध्यान देना है, उन पर रोज़ थोड़ी बातचीत और एक-दूसरे को सुनना ही सबसे अच्छा उपाय है।",
    adviceGood: "परिणाम को साथ बैठकर देखें, और आगे की बात परिवार से आराम से करें।",
    nextMuhurat: "शुभ मुहूर्त के लिए गीता जी से चैट करें — कुंडली देखकर बताएँगी।",
    nextDasha: "दशा की detail के लिए गीता जी से बात करें।",
    nextChat: "ज्योतिषी से बात करें — पहली चैट FREE",
    nextPdf: "PDF डाउनलोड करें",
    disclaimer: "यह मिलान एक मार्गदर्शक है, अंतिम फैसला नहीं।",
  },
  hinglish: {
    soulPrefix: "{boy} aur {girl} ka milan",
    soulSuffix: "hai. Har rishte me kuch baatein achhi hoti hain, kuch par thoda dhyaan dena hota hai — neeche dono saaf-saaf batayi gayi hain.",
    attentionPrefix: "Dhyaan dene wali baat: ",
    noAttention: "Koi khaas chinta ki baat nahi dikh rahi — sab kuch santulit hai.",
    adviceDosha: "Manglik dosh ke baare me shaanti se samajhne ke liye Gita ji se ek baar baat karein — pehli chat FREE hai.",
    adviceCare: "Jin baaton par dhyaan dena hai, un par roz thodi baat-cheet aur ek-doosre ko sunna hi sabse achha upaay hai.",
    adviceGood: "Result ko saath baith kar dekhein, aur aage ki baat parivaar se aaram se karein.",
    nextMuhurat: "Shubh muhurat ke liye Gita ji se chat karein — kundli dekh kar batayengi.",
    nextDasha: "Dasha ki detail ke liye Gita ji se baat karein.",
    nextChat: "Jyotishi se baat karein — First Chat FREE",
    nextPdf: "Download PDF",
    disclaimer: "Ye milan ek guide hai, final faisla nahi.",
  },
  en: {
    soulPrefix: "The match of {boy} and {girl}",
    soulSuffix: "is. Every relationship has some strong points and some things that need a little care — both are listed clearly below.",
    attentionPrefix: "Something to be mindful of: ",
    noAttention: "Nothing worrying stands out — everything looks balanced.",
    adviceDosha: "To understand the Manglik dosha calmly, talk to Gita ji once — the first chat is FREE.",
    adviceCare: "For the points that need care, a little daily conversation and listening to each other is the best remedy.",
    adviceGood: "Go through the result together, and discuss the next steps with the family calmly.",
    nextMuhurat: "For an auspicious muhurat, chat with Gita ji — she will check the Kundli and tell you.",
    nextDasha: "For dasha details, talk to Gita ji.",
    nextChat: "Talk to the astrologer — First Chat FREE",
    nextPdf: "Download PDF",
    disclaimer: "This match is a guide, not a final decision.",
  },
  te: {
    soulPrefix: "{boy}, {girl} ల జోడీ",
    soulSuffix: "ఇలా ఉంది. ప్రతి సంబంధంలో కొన్ని బలమైన అంశాలు, కొంత జాగ్రత్త అవసరమైన విషయాలు ఉంటాయి — రెండూ కింద స్పష్టంగా ఉన్నాయి.",
    attentionPrefix: "జాగ్రత్తగా గమనించాల్సిన విషయం: ",
    noAttention: "చింతించే విషయం ఏదీ కనిపించడం లేదు — అన్నీ సమతుల్యంగా ఉన్నాయి.",
    adviceDosha: "Manglik dosha ను ప్రశాంతంగా అర్థం చేసుకోవడానికి, Gita ji తో ఒకసారి మాట్లాడండి — మొదటి చాట్ FREE.",
    adviceCare: "జాగ్రత్త అవసరమైన విషయాలకు, ప్రతిరోజూ కొంచెం మాట్లాడుకోవడం, ఒకరినొకరు వినడం ఉత్తమ పరిహారం.",
    adviceGood: "ఫలితాన్ని కలిసి చూడండి, తర్వాత అడుగుల గురించి కుటుంబంతో ప్రశాంతంగా చర్చించండి.",
    nextMuhurat: "శుభ ముహూర్తం కోసం Gita ji తో చాట్ చేయండి — ఆమె Kundli చూసి చెబుతారు.",
    nextDasha: "Dasha వివరాల కోసం Gita ji తో మాట్లాడండి.",
    nextChat: "జ్యోతిష్యుడితో మాట్లాడండి — First Chat FREE",
    nextPdf: "PDF డౌన్‌లోడ్ చేయండి",
    disclaimer: "ఈ match ఒక మార్గదర్శకం మాత్రమే, తుది నిర్ణయం కాదు.",
  },
  ta: {
    soulPrefix: "{boy}, {girl} பொருத்தம்",
    soulSuffix: "இப்படி உள்ளது. ஒவ்வொரு உறவிலும் சில வலுவான அம்சங்களும், சிறிது கவனம் தேவைப்படும் விஷயங்களும் இருக்கும் — இரண்டும் கீழே தெளிவாக உள்ளன.",
    attentionPrefix: "கவனத்தில் கொள்ள வேண்டியது: ",
    noAttention: "கவலை தரும் விஷயம் எதுவும் தெரியவில்லை — அனைத்தும் சமநிலையில் உள்ளன.",
    adviceDosha: "Manglik dosha வை அமைதியாக புரிந்துகொள்ள, Gita ji யிடம் ஒருமுறை பேசுங்கள் — முதல் chat FREE.",
    adviceCare: "கவனம் தேவைப்படும் விஷயங்களுக்கு, தினமும் சிறிது பேசுவதும் ஒருவரை ஒருவர் கேட்பதுமே சிறந்த பரிகாரம்.",
    adviceGood: "முடிவை ஒன்றாக பாருங்கள், அடுத்த படிகள் பற்றி குடும்பத்துடன் அமைதியாக பேசுங்கள்.",
    nextMuhurat: "சுப முகூர்த்தத்திற்கு Gita ji யுடன் chat செய்யுங்கள் — அவர் Kundli பார்த்து சொல்வார்.",
    nextDasha: "Dasha விவரங்களுக்கு Gita ji யிடம் பேசுங்கள்.",
    nextChat: "ஜோதிடரிடம் பேசுங்கள் — First Chat FREE",
    nextPdf: "PDF பதிவிறக்கம்",
    disclaimer: "இந்த match ஒரு வழிகாட்டி மட்டுமே, இறுதி முடிவு அல்ல.",
  },
  kn: {
    soulPrefix: "{boy}, {girl} ಜೋಡಿ",
    soulSuffix: "ಹೀಗಿದೆ. ಪ್ರತಿ ಸಂಬಂಧದಲ್ಲೂ ಕೆಲವು ಬಲವಾದ ಅಂಶಗಳು, ಸ್ವಲ್ಪ ಕಾಳಜಿ ಬೇಕಾದ ವಿಷಯಗಳು ಇರುತ್ತವೆ — ಎರಡೂ ಕೆಳಗೆ ಸ್ಪಷ್ಟವಾಗಿವೆ.",
    attentionPrefix: "ಗಮನದಲ್ಲಿಡಬೇಕಾದ ವಿಷಯ: ",
    noAttention: "ಚಿಂತೆ ಮಾಡುವ ವಿಷಯ ಏನೂ ಕಾಣುತ್ತಿಲ್ಲ — ಎಲ್ಲವೂ ಸಮತೋಲನದಲ್ಲಿದೆ.",
    adviceDosha: "Manglik dosha ವನ್ನು ಶಾಂತವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು, Gita ji ಅವರೊಂದಿಗೆ ಒಮ್ಮೆ ಮಾತನಾಡಿ — ಮೊದಲ chat FREE.",
    adviceCare: "ಕಾಳಜಿ ಬೇಕಾದ ವಿಷಯಗಳಿಗೆ, ಪ್ರತಿದಿನ ಸ್ವಲ್ಪ ಮಾತನಾಡುವುದು, ಒಬ್ಬರನ್ನೊಬ್ಬರು ಕೇಳುವುದು ಉತ್ತಮ ಪರಿಹಾರ.",
    adviceGood: "ಫಲಿತಾಂಶವನ್ನು ಒಟ್ಟಿಗೆ ನೋಡಿ, ಮುಂದಿನ ಹೆಜ್ಜೆಗಳ ಬಗ್ಗೆ ಕುಟುಂಬದೊಂದಿಗೆ ಶಾಂತವಾಗಿ ಚರ್ಚಿಸಿ.",
    nextMuhurat: "ಶುಭ ಮುಹೂರ್ತಕ್ಕಾಗಿ Gita ji ಅವರೊಂದಿಗೆ chat ಮಾಡಿ — ಅವರು Kundli ನೋಡಿ ಹೇಳುತ್ತಾರೆ.",
    nextDasha: "Dasha ವಿವರಗಳಿಗಾಗಿ Gita ji ಅವರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
    nextChat: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ — First Chat FREE",
    nextPdf: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    disclaimer: "ಈ match ಒಂದು ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ, ಅಂತಿಮ ನಿರ್ಧಾರವಲ್ಲ.",
  },
  bn: {
    soulPrefix: "{boy} ও {girl}-এর জুটি",
    soulSuffix: "এমন। প্রতিটি সম্পর্কে কিছু শক্তিশালী দিক ও কিছুটা যত্নের প্রয়োজন এমন বিষয় থাকে — দুটোই নিচে স্পষ্টভাবে দেওয়া আছে।",
    attentionPrefix: "যা মনে রাখা ভালো: ",
    noAttention: "চিন্তার মতো কিছু চোখে পড়ছে না — সবকিছু ভারসাম্যপূর্ণ দেখাচ্ছে।",
    adviceDosha: "Manglik dosha শান্তভাবে বুঝতে, Gita ji-র সঙ্গে একবার কথা বলুন — প্রথম chat FREE।",
    adviceCare: "যত্নের প্রয়োজন এমন বিষয়গুলির জন্য, প্রতিদিন একটু কথা বলা ও একে অপরকে শোনাই সেরা প্রতিকার।",
    adviceGood: "ফলাফলটি একসঙ্গে দেখুন, ও পরের ধাপগুলি নিয়ে পরিবারের সঙ্গে শান্তভাবে আলোচনা করুন।",
    nextMuhurat: "শুভ মুহূর্তের জন্য Gita ji-র সঙ্গে chat করুন — তিনি Kundli দেখে বলবেন।",
    nextDasha: "Dasha-র বিবরণের জন্য Gita ji-র সঙ্গে কথা বলুন।",
    nextChat: "জ্যোতিষীর সঙ্গে কথা বলুন — First Chat FREE",
    nextPdf: "PDF ডাউনলোড করুন",
    disclaimer: "এই match শুধু একটি নির্দেশনা, চূড়ান্ত সিদ্ধান্ত নয়।",
  },
  mr: {
    soulPrefix: "{boy} आणि {girl} यांची जोडी",
    soulSuffix: "अशी आहे. प्रत्येक नात्यात काही मजबूत बाजू असतात आणि काही गोष्टींना थोडी काळजी लागते — दोन्ही खाली स्पष्टपणे दिल्या आहेत।",
    attentionPrefix: "लक्षात ठेवण्यासारखी गोष्ट: ",
    noAttention: "चिंता करण्यासारखे काही दिसत नाही — सगळे संतुलित दिसते.",
    adviceDosha: "Manglik dosha शांतपणे समजून घेण्यासाठी, Gita ji यांच्याशी एकदा बोला — पहिली chat FREE आहे.",
    adviceCare: "काळजी लागणाऱ्या गोष्टींसाठी, रोज थोडे बोलणे आणि एकमेकांचे ऐकणे हाच उत्तम उपाय आहे.",
    adviceGood: "निकाल एकत्र पाहा, आणि पुढच्या पायऱ्यांबद्दल कुटुंबाशी शांतपणे चर्चा करा.",
    nextMuhurat: "शुभ मुहूर्तासाठी Gita ji यांच्याशी chat करा — त्या Kundli पाहून सांगतील.",
    nextDasha: "Dasha च्या तपशीलांसाठी Gita ji यांच्याशी बोला.",
    nextChat: "ज्योतिषांशी बोला — First Chat FREE",
    nextPdf: "PDF डाउनलोड करा",
    disclaimer: "हे match फक्त एक मार्गदर्शक आहे, अंतिम निर्णय नाही.",
  },
  gu: {
    soulPrefix: "{boy} અને {girl} ની જોડી",
    soulSuffix: "આવી છે. દરેક સંબંધમાં કેટલીક મજબૂત બાબતો અને થોડી કાળજી જોઈતી બાબતો હોય છે — બંને નીચે સ્પષ્ટ રીતે આપેલી છે.",
    attentionPrefix: "ધ્યાનમાં રાખવા જેવી બાબત: ",
    noAttention: "ચિંતા જેવું કંઈ દેખાતું નથી — બધું સંતુલિત દેખાય છે.",
    adviceDosha: "Manglik dosha ને શાંતિથી સમજવા, Gita ji સાથે એક વાર વાત કરો — પહેલી chat FREE છે.",
    adviceCare: "કાળજી જોઈતી બાબતો માટે, દરરોજ થોડી વાત કરવી અને એકબીજાને સાંભળવું એ શ્રેષ્ઠ ઉપાય છે.",
    adviceGood: "પરિણામ સાથે જુઓ, અને આગળના પગલાં વિશે પરિવાર સાથે શાંતિથી ચર્ચા કરો.",
    nextMuhurat: "શુભ મુહૂર્ત માટે Gita ji સાથે chat કરો — તેઓ Kundli જોઈને કહેશે.",
    nextDasha: "Dasha ની વિગતો માટે Gita ji સાથે વાત કરો.",
    nextChat: "જ્યોતિષી સાથે વાત કરો — First Chat FREE",
    nextPdf: "PDF ડાઉનલોડ કરો",
    disclaimer: "આ match ફક્ત એક માર્ગદર્શક છે, અંતિમ નિર્ણય નથી.",
  },
  ml: {
    soulPrefix: "{boy}, {girl} എന്നിവരുടെ ജോഡി",
    soulSuffix: "ഇങ്ങനെയാണ്. ഓരോ ബന്ധത്തിലും ചില ശക്തമായ വശങ്ങളും കുറച്ച് ശ്രദ്ധ വേണ്ട കാര്യങ്ങളും ഉണ്ടാകും — രണ്ടും താഴെ വ്യക്തമായി കൊടുത്തിട്ടുണ്ട്.",
    attentionPrefix: "ശ്രദ്ധിക്കേണ്ട കാര്യം: ",
    noAttention: "വിഷമിപ്പിക്കുന്നതായി ഒന്നും കാണുന്നില്ല — എല്ലാം സന്തുലിതമായി കാണുന്നു.",
    adviceDosha: "Manglik dosha ശാന്തമായി മനസ്സിലാക്കാൻ, Gita ji യോട് ഒരിക്കൽ സംസാരിക്കൂ — ആദ്യ chat FREE ആണ്.",
    adviceCare: "ശ്രദ്ധ വേണ്ട കാര്യങ്ങൾക്ക്, ദിവസവും കുറച്ച് സംസാരിക്കുന്നതും പരസ്പരം കേൾക്കുന്നതുമാണ് ഏറ്റവും നല്ല പരിഹാരം.",
    adviceGood: "ഫലം ഒരുമിച്ച് നോക്കൂ, അടുത്ത ചുവടുകളെക്കുറിച്ച് കുടുംബത്തോട് ശാന്തമായി ചർച്ച ചെയ്യൂ.",
    nextMuhurat: "ശുഭ മുഹൂർത്തത്തിന് Gita ji യോട് chat ചെയ്യൂ — അവർ Kundli നോക്കി പറയും.",
    nextDasha: "Dasha വിശദാംശങ്ങൾക്ക് Gita ji യോട് സംസാരിക്കൂ.",
    nextChat: "ജ്യോതിഷിയോട് സംസാരിക്കൂ — First Chat FREE",
    nextPdf: "PDF ഡൗൺലോഡ് ചെയ്യൂ",
    disclaimer: "ഈ match ഒരു മാർഗനിർദേശം മാത്രമാണ്, അന്തിമ തീരുമാനമല്ല.",
  },
};

// getGeneral: computed result se messages banao — koi date/dasha/muhurat invent NAHI karte.
// Pehle yeh function thi hi nahi (undefined call -> 500, charge ke BAAD), isliye user
// paise dekar bhi result nahi paata tha. Ab yeh charge se PEHLE chalta hai.
function getGeneral(lang: string, result: any): GeneralMessages {
  const plain = KOOTA_PLAIN[lang] || KOOTA_PLAIN.en;
  const txt = MSG_TXT[lang] || MSG_TXT.en;
  const band = BAND_WORD[lang] || BAND_WORD.en;
  const label = getLabel(result.totalScore);
  const bandWord = band[label] || band.good;

  const details = Array.isArray(result.details) ? result.details : [];
  const byFractionDesc = [...details].sort(function (a, b) {
    return b.score / b.max - a.score / a.max;
  });
  const byFractionAsc = [...details].sort(function (a, b) {
    return a.score / a.max - b.score / b.max;
  });

  // GOOD: sabse strong 2-3 koota (score > 0 wale)
  const strengths = byFractionDesc
    .filter(function (d) { return d.score > 0; })
    .slice(0, 3)
    .map(function (d) { return d.name + " — " + (plain[d.name] || d.meaning || ""); });
  if (strengths.length === 0) {
    strengths.push(txt.noAttention);
  }

  // CARE: sabse kamzor 1-2 koota (full score nahi mila), narmi se
  let attentionAreas = byFractionAsc
    .filter(function (d) { return d.score < d.max; })
    .slice(0, 2)
    .map(function (d) { return txt.attentionPrefix + d.name + " — " + (plain[d.name] || d.meaning || ""); });
  if (attentionAreas.length === 0) {
    attentionAreas = [txt.noAttention];
  }

  // Sirf EK clear next step — dosha ho to usi par, warna kamzor koota par, warna aage ki baat par
  const manglikOpen = result.doshas && result.doshas.manglik && result.doshas.manglik.present && !result.doshas.manglik.cancelled;
  const practicalAdvice = [manglikOpen ? txt.adviceDosha : attentionAreas.length > 0 && byFractionAsc[0] && byFractionAsc[0].score < byFractionAsc[0].max ? txt.adviceCare : txt.adviceGood];

  const soulSummary = txt.soulPrefix + " " + result.totalScore + "/36 (" + bandWord + ") " + txt.soulSuffix;

  return {
    soulSummary: soulSummary,
    strengths: strengths,
    attentionAreas: attentionAreas,
    practicalAdvice: practicalAdvice,
    nextMuhurat: txt.nextMuhurat,
    nextDasha: txt.nextDasha,
    nextChat: txt.nextChat,
    nextPdf: txt.nextPdf,
    disclaimer: txt.disclaimer,
  };
}

function getLabel(score: number): string {
  if (score >= 32) return "excellent";
  if (score >= 25) return "very-good";
  if (score >= 18) return "good";
  if (score >= 12) return "average";
  return "needs-improvement";
}

interface PersonInput {
  name: string;
  dob: string;
  time: string;
  lat: number;
  lon: number;
  tz?: string;
}

function readPerson(raw: any): PersonInput | null {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").replace(/[<>]/g, "").trim().slice(0, 40);
  const dob = String(raw.dob || "");
  const time = String(raw.time || "").slice(0, 5);
  const lat = Number(raw.lat);
  const lon = Number(raw.lon);
  if (!name) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  if (!/^\d{2}:\d{2}$/.test(time)) return null;
  if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  const tz = typeof raw.tz === "string" ? raw.tz : undefined;
  return { name: name, dob: dob, time: time, lat: lat, lon: lon, tz: tz };
}

function getOffsetMinutes(p: PersonInput, guessMs: number): number {
  if (p.tz) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: p.tz,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).formatToParts(new Date(guessMs));
      const v: Record<string, number> = {};
      parts.forEach(function (x) {
        if (x.type !== "literal") v[x.type] = Number(x.value);
      });
      const asUtc = Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute);
      return Math.round((asUtc - guessMs) / 60000);
    } catch (e) {
      // neeche fallback chalega
    }
  }
  if (p.lat >= 6 && p.lat <= 38 && p.lon >= 68 && p.lon <= 98) return 330;
  return Math.round(p.lon / 15) * 60;
}

function toUtcDate(p: PersonInput): Date | null {
  const y = Number(p.dob.slice(0, 4));
  const mo = Number(p.dob.slice(5, 7));
  const d = Number(p.dob.slice(8, 10));
  const hh = Number(p.time.slice(0, 2));
  const mm = Number(p.time.slice(3, 5));
  if (y < 1900 || mo < 1 || mo > 12 || d < 1 || d > 31 || hh > 23 || mm > 59) return null;
  const guess = Date.UTC(y, mo - 1, d, hh, mm);
  const chk = new Date(guess);
  if (chk.getUTCMonth() !== mo - 1 || chk.getUTCDate() !== d) return null;
  const offset = getOffsetMinutes(p, guess);
  return new Date(guess - offset * 60000);
}

// Free count ya wallet se ek matching ka charge. Race-safe (compare-and-set).
async function chargeOnce(userId: string): Promise<"free" | "paid" | "none"> {
  for (let i = 0; i < 3; i++) {
    const rows = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    const row = rows[0];
    if (!row) return "none";
    const used = row.matchingCount || 0;
    const wallet = row.walletBalancePaise || 0;
    if (used < FREE_MATCHING_LIMIT) {
      const upd = await db
        .update(users)
        .set({ matchingCount: used + 1 })
        .where(and(eq(users.id, userId), eq(users.matchingCount, used)))
        .returning({ id: users.id });
      if (upd.length > 0) return "free";
    } else if (wallet >= COST_PER_MATCHING_PAISE) {
      const upd = await db
        .update(users)
        .set({ walletBalancePaise: wallet - COST_PER_MATCHING_PAISE })
        .where(and(eq(users.id, userId), eq(users.walletBalancePaise, wallet)))
        .returning({ id: users.id });
      if (upd.length > 0) return "paid";
    } else {
      return "none";
    }
  }
  return "none";
}

export async function POST(request: Request) {
  let lang = "en";
  try {
    const user = await getUser();

    let body: any = null;
    try {
      body = await request.json();
    } catch (e) {
      body = null;
    }
    const rawLang = body && typeof body.language === "string" ? body.language : "en";
    lang = LANG_KEYS.indexOf(rawLang) >= 0 ? rawLang : "en";

    if (!user || user.isGuest) {
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: errText(lang, "login") }, { status: 401 });
    }

    await logFunnelEvent("tool_start", "matching");

    const boy = readPerson(body ? body.boy : null);
    const girl = readPerson(body ? body.girl : null);
    if (!boy || !girl) {
      return NextResponse.json({ code: "INVALID_INPUT", error: errText(lang, "invalid") }, { status: 400 });
    }

    const boyDate = toUtcDate(boy);
    const girlDate = toUtcDate(girl);
    if (!boyDate || !girlDate) {
      return NextResponse.json({ code: "INVALID_INPUT", error: errText(lang, "invalid") }, { status: 400 });
    }
    if (boyDate.getTime() > Date.now() || girlDate.getTime() > Date.now()) {
      return NextResponse.json({ code: "FUTURE_DATE", error: errText(lang, "future") }, { status: 400 });
    }

    const rows = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
    const row = rows[0];
    if (!row) {
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: errText(lang, "login") }, { status: 401 });
    }
    const isPremium = Boolean(row.premiumUntil && new Date(row.premiumUntil) > new Date());
    const used = row.matchingCount || 0;
    const wallet = row.walletBalancePaise || 0;
    const freeLeft = Math.max(0, FREE_MATCHING_LIMIT - used);

    if (!isPremium && freeLeft === 0 && wallet < COST_PER_MATCHING_PAISE) {
      return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: errText(lang, "balance"), pricePaise: COST_PER_MATCHING_PAISE, priceRupees: TOOL_PRICE_RUPEES.matching, freeLeft: 0 }, { status: 402 });
    }

    let result: any;
    try {
      result = calculateVedicMatching(
        boyDate,
        girlDate,
        { latitude: boy.lat, longitude: boy.lon },
        { latitude: girl.lat, longitude: girl.lon },
        lang,
      );
    } catch (calcError: any) {
      console.error("Matching calculation failed:", calcError && calcError.message);
      return NextResponse.json({ code: "CALC_ERROR", error: errText(lang, "calc") }, { status: 500 });
    }

    // Score guard (SANNI, 2026-12-05): the result circle once showed
    // only "/ 36" with no number. totalScore must always be a finite
    // 0–36 number — if the calculation ever yields nothing usable,
    // rebuild it from the 8 koota scores (they always add up to /36).
    if (!Number.isFinite(result.totalScore)) {
      const sum = (Array.isArray(result.details) ? result.details : []).reduce(
        (a: number, d: any) => a + (Number(d?.score) || 0),
        0,
      );
      result.totalScore = Math.round(Math.min(36, Math.max(0, sum)) * 10) / 10;
    }

    // Pehle saare messages banao — agar yahan kuch gadbad ho to charge NAHI hoga.
    // (Pehle charge pehle hota tha, phir undefined getGeneral() 500 deta tha — user paise dekar bhi result nahi paata tha.)
    let g: GeneralMessages;
    try {
      g = getGeneral(lang, result);
    } catch (msgError: any) {
      console.error("Matching messages failed:", msgError && msgError.message);
      return NextResponse.json({ code: "CALC_ERROR", error: errText(lang, "calc") }, { status: 500 });
    }

    let charged: string = "premium";
    if (!isPremium) {
      charged = await chargeOnce(user.id);
      if (charged === "none") {
        return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: errText(lang, "balance"), pricePaise: COST_PER_MATCHING_PAISE, priceRupees: TOOL_PRICE_RUPEES.matching, freeLeft: 0 }, { status: 402 });
      }
      // Paid generation succeeded: record the ₹2 deduction in the
      // wallet ledger (for /wallet history). Never throws.
      if (charged === "paid") {
        await recordWalletCharge(user.id, "matching", COST_PER_MATCHING_PAISE);
      }
    }

    const soul = g.soulSummary.replace("{boy}", boy.name).replace("{girl}", girl.name);

    await logFunnelEvent("tool_complete", "matching");

    return NextResponse.json({
      success: true,
      totalScore: result.totalScore,
      label: getLabel(result.totalScore),
      details: result.details,
      doshas: result.doshas,
      boy: result.boy,
      girl: result.girl,
      messages: {
        soulSummary: soul,
        strengths: g.strengths,
        attentionAreas: g.attentionAreas,
        practicalAdvice: g.practicalAdvice,
        nextMuhurat: g.nextMuhurat,
        nextDasha: g.nextDasha,
        nextChat: g.nextChat,
        nextPdf: g.nextPdf,
        disclaimer: g.disclaimer,
        doshaNotes: buildDoshaNotes(lang, result.doshas),
      },
      charged: charged,
      freeLeft: isPremium ? "unlimited" : charged === "free" ? Math.max(0, freeLeft - 1) : 0,
    });
  } catch (error: any) {
    console.error("Matching API error:", error);
    return NextResponse.json({ code: "SERVER_ERROR", error: errText(lang, "calc") }, { status: 500 });
  }
}