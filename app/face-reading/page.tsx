// app/face-reading/page.tsx
"use client";

import { useRef, useState, useEffect, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, ScanFace, MessageCircle, Upload,
  AlertCircle, RefreshCw, Lock, X, Sparkles
} from "lucide-react";
import Link from "next/link";
import { useApp } from "../Providers";
import SiteHeader from "../../components/SiteHeader";
import SiteBottomNav from "../../components/SiteBottomNav";
import ReviewPrompt from "../../components/ReviewPrompt";
import ShareResultCard from "../../components/ShareResultCard";
import CheckAnotherTool from "../../components/CheckAnotherTool";
import LanguageChooser from "../../components/LanguageChooser";
import {
  buildChatSummary,
  saveChatContext,
  chatRouteForTool,
} from "@/lib/chat-context";
import { walletAllowsPaidUse } from "@/lib/wallet-gate";
import {
  KUNDLI_WORRY_IDS,
  kundliWorryLabel,
  type KundliWorryId,
} from "@/lib/kundli-copy";

const FACE_WORRY_KEY = "face_reading_worry";

type FaceResult = { title: string; insight: string; hook: string; };

// 🔥 Loading Text in 10 Languages
const getLoadingSteps = (lang: string) => {
  const steps: Record<string, string[]> = {
    hi: ["चेहरे की बनावट स्कैन हो रही है...", "ग्रहों की स्थिति देखी जा रही है...", "भाग्य का विश्लेषण हो रहा है...", "रिपोर्ट तैयार हो रही है..."],
    hinglish: ["Chehre ko scan kiya ja raha hai...", "Planets check kiye ja rahe hain...", "Bhagya decode ho raha hai...", "Report taiyaar ho rahi hai..."],
    en: ["Scanning facial symmetry...", "Analyzing planetary alignments...", "Decoding destiny markers...", "Generating Vedic report..."],
    te: ["ముఖం స్కాన్ అవుతోంది...", "గ్రహాల స్థితి విశ్లేషిస్తోంది...", "విధి విశ్లేషిస్తోంది...", "నివేదిక సిద్ధమవుతోంది..."],
    ta: ["முகம் ஸ்கேன் செய்யப்படுகிறது...", "கிரக நிலைகள் ஆராயப்படுகிறது...", "விதி பகுப்பாய்வு செய்யப்படுகிறது...", "அறிக்கை தயாராகிறது..."],
    kn: ["ಮುಖ ಸ್ಕ್ಯಾನ್ ಆಗುತ್ತಿದೆ...", "ಗ್ರಹಗಳ ಸ್ಥಿತಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...", "ಭವಿಷ್ಯ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...", "ವರದಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ..."],
    bn: ["মুখ স্ক্যান হচ্ছে...", "গ্রহের অবস্থান বিশ্লেষণ হচ্ছে...", "ভাগ্য বিশ্লেষণ হচ্ছে...", "রিপোর্ট তৈরি হচ্ছে..."],
    mr: ["चेहरा स्कॅन होत आहे...", "ग्रहांची स्थिती तपासत आहे...", "नशीब विश्लेषण करत आहे...", "अहवाल तयार होत आहे..."],
    gu: ["ચહેરો સ્કેન થઈ રહ્યો છે...", "ગ્રહોની સ્થિતિ તપાસાઈ રહી છે...", "ભાગ્ય વિશ્લેષણ થઈ રહ્યું છે...", "રિપોર્ટ તૈયાર થઈ રહ્યો છે..."],
    ml: ["മുഖം സ്കാൻ ചെയ്യുന്നു...", "ഗ്രഹങ്ങളുടെ സ്ഥിതി പരിശോധിക്കുന്നു...", "വിധി വിശകലനം ചെയ്യുന്നു...", "റിപ്പോർട്ട് തയ്യാറാക്കുന്നു..."],
  };
  return steps[lang] || steps["hinglish"];
};

// 🔥 10 Languages Translation Helper
const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: {
      title: "फेस रीडिंग", subtitle: "वैदिक विश्लेषण", free: "FREE", errorTitle: "Error", errSize: "फोटो 10MB से छोटी होनी चाहिए।", errType: "सिर्फ JPG, PNG या WEBP फोटो अपलोड करें।", uploadTitle: "अपना फोटो अपलोड करें", uploadDesc: "आपके चेहरे के लक्षण आपके भाग्य की दिशा बताते हैं (सिर्फ साफ चेहरे की फोटो डालें, Max 10MB)", chooseBtn: "फोटो चुनें", complete: "विश्लेषण पूरा हुआ", talkAstro: "ज्योतिषी से बात करें — FREE", tryAnother: "दूसरी फोटो अपलोड करें", bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "अपनी समस्या का समाधान पाएं – पहली चैट FREE", home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल",
      chatNow: "इस रिपोर्ट पर ज्योतिषी से बात करें", errNotFace: "आपने जो फोटो भेजी है वह चेहरे की नहीं लग रही। कृपया साफ चेहरे की फोटो भेजें।", privacyNote: "आपकी फोटो सुरक्षित है – सर्वर पर सेव नहीं होती।", reassure: "आपका चेहरा आपकी कहानी है — जो भी दिखे, वह एक मार्गदर्शन है, फैसला नहीं। एक-एक कदम, शांति से।", loginWarning: "फेस रीडिंग के लिए लॉगिन करें — Google, Email या Phone OTP से लॉगिन करें। पहली 2 रीडिंग फ्री हैं।", worryQuestion: "आज किस बात की चिंता है?", worryChip: "आपकी चिंता", scansLeft: "बचे हुए फ्री स्कैन", faceFaqTitle: "मुफ्त AI फेस रीडिंग ऑनलाइन", faceFaqDesc: "सामुद्रिक शास्त्र के अनुसार, किसी व्यक्ति के चेहरे की बनावट, माथे, आँखों और नाक की बनावट उसके स्वभाव और भविष्य के बारे में बहुत कुछ बताती है। GitaTalk का AI फेस रीडिंग टूल आपकी फोटो को स्कैन करके आपके चेहरे के लक्षणों का विश्लेषण करता है और करियर, रिश्तों और समृद्धि के बारे में जानकारी देता है।", faceQTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)", faceQ1: "AI फेस रीडिंग कैसे काम करती है?", faceA1: "हमारा AI आपके चेहरे की बनावट और समरूपता का विश्लेषण सामुद्रिक शास्त्र के नियमों के आधार पर करता है और फिर ग्रहों के प्रभाव से इसका मिलान करके रिपोर्ट बनाता है।", faceQ2: "क्या मेरी फोटो सुरक्षित है?", faceA2: "बिल्कुल! आपकी प्राइवेसी हमारी प्राथमिकता है। हम आपकी इमेज को रियल-टाइम में प्रोसेस करते हैं और उसे सर्वर पर सेव नहीं करते हैं।", faceQ3: "कितनी फेस रीडिंग फ्री हैं?", faceA3: "पहली 2 फेस रीडिंग फ्री हैं। उसके बाद आप चाहें तो ज्योतिषी से चैट करके अपनी रिपोर्ट पर विस्तार से बात कर सकते हैं — पहली चैट FREE है।", faceQ4: "रिपोर्ट में कुछ चिंता वाली बात आए तो क्या करें?", faceA4: "चेहरे के लक्षण मार्गदर्शन हैं, फैसला नहीं। रिपोर्ट को शांति से पढ़ें, और मन में कोई सवाल हो तो ज्योतिषी से चैट करें — वे आपकी स्थिति को समझकर अगला एक छोटा कदम बताएंगे।"
    },
    hinglish: {
      title: "Face Reading", subtitle: "Vedic Analysis", free: "FREE", errorTitle: "Error", errSize: "Photo 10MB se chhoti honi chahiye.", errType: "Sirf JPG, PNG ya WEBP upload karein.", uploadTitle: "Apna photo upload karein", uploadDesc: "Aapke chehre ke lakshan aapke bhagya ki disha batate hain (Sirf face ki clear photo daalein, Max 10MB)", chooseBtn: "Choose Photo", complete: "Analysis Complete", talkAstro: "Talk to Astrologer — FREE", tryAnother: "Try another photo", bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Apni samasya ka samadhan paayein – Pehli Chat FREE", home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      chatNow: "Is report par jyotishi se baat karein", errNotFace: "Aapne jo photo bheji hai wo chehre ki nahi lag rahi. Kripya saaf chehre ki photo bhejein.", privacyNote: "Aapki photo safe hai – server par save nahi hoti.", reassure: "Aapka chehra aapki kahani hai — jo bhi dikhe, woh ek guidance hai, faisla nahi. Ek-ek kadam, shaanti se.", loginWarning: "Face Reading ke liye login karein — Google, Email ya Phone OTP se login karein. Pehli 2 reading FREE hain.", worryQuestion: "Aaj kis baat ki chinta hai?", worryChip: "Aapki chinta", scansLeft: "Free Scans Bache Hain", faceFaqTitle: "Free AI Face Reading Online", faceFaqDesc: "Samudrik Shastra ke anusaar, kisi vyakti ke chehre ki banawat, maathe, aankhon aur naak ki banawat uske swabhav aur bhavishya ke baare mein bahut kuch batati hai. GitaTalk ka AI Face Reading tool aapki photo ko scan karke aapke chehre ke lakshanon ka vishleshan karta hai aur career, rishton aur samriddhi ke baare mein jaankari deta hai.", faceQTitle: "Frequently Asked Questions (FAQs)", faceQ1: "AI Face Reading kaise kaam karti hai?", faceA1: "Humara AI aapke chehre ki banawat aur symmetry ka vishleshan Samudrik Shastra ke niyamon ke aadhar par karta hai aur phir grahon ke prabhav se iska milaan karke report banata hai.", faceQ2: "Kya meri photo safe hai?", faceA2: "Bilkul! Aapki privacy humari prathmikta hai. Hum aapki image ko real-time mein process karte hain aur use server par save nahi karte hain.", faceQ3: "Kitni Face Reading FREE hain?", faceA3: "Pehli 2 Face Reading FREE hain. Uske baad aap chahein to jyotishi se chat karke apni report par vistaar se baat kar sakte hain — pehli chat FREE hai.", faceQ4: "Report mein kuch chinta wali baat aaye to kya karein?", faceA4: "Chehre ke lakshan guidance hain, faisla nahi. Report ko shaanti se padhein, aur mann mein koi sawal ho to jyotishi se chat karein — woh aapki sthiti ko samajhkar agla ek chhota kadam batayenge."
    },
    en: {
      title: "Face Reading", subtitle: "Vedic Analysis", free: "FREE", errorTitle: "Error", errSize: "Photo must be under 10MB.", errType: "Only JPG, PNG or WEBP are supported.", uploadTitle: "Upload your photo", uploadDesc: "Your facial features reveal your destiny (Upload clear face only, Max 10MB)", chooseBtn: "Choose Photo", complete: "Analysis Complete", talkAstro: "Talk to Astrologer — FREE", tryAnother: "Try another photo", bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Get solutions to your problems – First Chat FREE", home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      chatNow: "Talk to Astrologer about this", errNotFace: "The photo you sent does not look like a face. Please send a clear photo of your face.", privacyNote: "Your photo is safe — it is not saved on the server.", reassure: "Your face is your story — whatever it shows, it is guidance, not a verdict. One calm step at a time.", loginWarning: "Login for Face Reading — with Google, Email or Phone OTP. Your first 2 readings are FREE.", worryQuestion: "What is worrying you today?", worryChip: "Your worry", scansLeft: "Free Scans Left", faceFaqTitle: "Free AI Face Reading Online", faceFaqDesc: "According to Samudrik Shastra (Physiognomy), a person's facial structure — forehead, eyes and nose — says a lot about their nature and future. GitaTalk's AI Face Reading tool scans your photo, analyses your facial features and gives insights about career, relationships and prosperity.", faceQTitle: "Frequently Asked Questions (FAQs)", faceQ1: "How does AI Face Reading work?", faceA1: "Our AI analyses your facial structure and symmetry based on the rules of Samudrik Shastra, then matches it with planetary influences to build your report.", faceQ2: "Is my photo safe?", faceA2: "Absolutely. Your privacy is our priority. We process your image in real time and do not save it on our servers.", faceQ3: "How many face readings are free?", faceA3: "Your first 2 face readings are FREE. After that, you can chat with an astrologer to discuss your report in detail — your first chat is FREE.", faceQ4: "What if the report says something worrying?", faceA4: "Facial features are guidance, not a verdict. Read the report calmly, and if anything is on your mind, chat with an astrologer — they will understand your situation and suggest one small next step."
    },
    te: { title: "ఫేస్ రీడింగ్", subtitle: "వేద విశ్లేషణ", free: "ఉచితం", errorTitle: "లోపం", errSize: "ఫోటో 10MB కంటే తక్కువ ఉండాలి.", errType: "JPG, PNG లేదా WEBP మాత్రమే.", uploadTitle: "మీ ఫోటో అప్‌లోడ్ చేయండి", uploadDesc: "మీ ముఖ లక్షణాలు మీ విధిని వెల్లడిస్తాయి (స్పష్టమైన ఫోటో మాత్రమే, Max 10MB)", chooseBtn: "ఫోటో ఎంచుకోండి", complete: "విశ్లేషణ పూర్తయింది", talkAstro: "జ్యోతిష్యుడితో మాట్లాడండి — ఉచితం", tryAnother: "మరో ఫోటో ప్రయత్నించండి", bannerTitle: "జ్యోతిష్యుడు - 24x7 అందుబాటులో", bannerSub: "ఇప్పుడే మాట్లాడండి — మొదటి చాట్ ఉచితం", home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", chatNow: "ఈ నివేదిక గురించి జ్యోతిష్యుడితో మాట్లాడండి", errNotFace: "మీరు పంపిన ఫోటో ముఖం అనిపించడం లేదు. దయచేసి ముఖం స్పష్టంగా కనిపించే ఫోటో పంపండి.", privacyNote: "మీ ఫోటో సురక్షితం — సర్వర్‌లో సేవ్ అవ్వదు.", loginWarning: "ఫేస్ రీడింగ్ కోసం లాగిన్ చేయండి — Google, Email లేదా Phone OTP తో లాగిన్ చేయండి. మొదటి 2 రీడింగ్‌లు ఉచితం.", reassure: "మీ ముఖం మీ కథ — ఏది కనిపించినా అది మార్గదర్శకమే, తీర్పు కాదు. ఒక్కో అడుగు, ప్రశాంతంగా.", worryQuestion: "ఈరోజు మిమ్మల్ని ఏ విషయం చింతింపజేస్తోంది?", worryChip: "మీ చింత", scansLeft: "మిగిలిన ఉచిత స్కాన్‌లు", faceFaqTitle: "ఉచిత AI ఫేస్ రీడింగ్ ఆన్‌లైన్", faceFaqDesc: "సాముద్రిక శాస్త్రం ప్రకారం, ఒక వ్యక్తి ముఖ ఆకృతి, నుదురు, కళ్ళు, ముక్కు ఆకృతి అతని స్వభావం మరియు భవిష్యత్తు గురించి చాలా చెబుతాయి. GitaTalk AI ఫేస్ రీడింగ్ టూల్ మీ ఫోటోను స్కాన్ చేసి మీ ముఖ లక్షణాలను విశ్లేషించి కెరీర్, సంబంధాలు మరియు అభివృద్ధి గురించి సమాచారం ఇస్తుంది.", faceQTitle: "తరచుగా అడిగే ప్రశ్నలు (FAQs)", faceQ1: "AI ఫేస్ రీడింగ్ ఎలా పనిచేస్తుంది?", faceA1: "మా AI మీ ముఖ ఆకృతిని మరియు సమరూపతను సాముద్రిక శాస్త్ర నియమాల ఆధారంగా విశ్లేషించి, గ్రహాల ప్రభావంతో సరిపోల్చి నివేదిక తయారు చేస్తుంది.", faceQ2: "నా ఫోటో సురక్షితమేనా?", faceA2: "ఖచ్చితంగా! మీ గోప్యత మా ప్రాధాన్యత. మీ చిత్రాన్ని మేము రియల్ టైమ్‌లో ప్రాసెస్ చేస్తాము, సర్వర్‌లో సేవ్ చేయము.", faceQ3: "ఎన్ని ఫేస్ రీడింగ్‌లు ఉచితం?", faceA3: "మొదటి 2 ఫేస్ రీడింగ్‌లు ఉచితం. ఆ తర్వాత మీ నివేదిక గురించి జ్యోతిష్యుడితో చాట్ చేసి వివరంగా మాట్లాడవచ్చు — మొదటి చాట్ ఉచితం.", faceQ4: "నివేదికలో ఆందోళన కలిగించే విషయం ఉంటే ఏం చేయాలి?", faceA4: "ముఖ లక్షణాలు మార్గదర్శకమే, తీర్పు కాదు. నివేదికను ప్రశాంతంగా చదవండి, మనసులో ఏదైనా ప్రశ్న ఉంటే జ్యోతిష్యుడితో చాట్ చేయండి — వారు మీ పరిస్థితిని అర్థం చేసుకుని తదుపరి ఒక చిన్న అడుగు సూచిస్తారు." },
    ta: { title: "முக படிப்பு", subtitle: "வேத பகுப்பாய்வு", free: "இலவசம்", errorTitle: "பிழை", errSize: "புகைப்படம் 10MB க்குள் இருக்க வேண்டும்.", errType: "JPG, PNG அல்லது WEBP மட்டும்.", uploadTitle: "உங்கள் புகைப்படத்தை பதிவேற்றவும்", uploadDesc: "உங்கள் முக அம்சங்கள் உங்கள் விதியை வெளிப்படுத்துகின்றன (தெளிவான முகம் மட்டும், Max 10MB)", chooseBtn: "புகைப்படத்தை தேர்ந்தெடு", complete: "பகுப்பாய்வு முடிந்தது", talkAstro: "ஜோதிடரிடம் பேசுங்கள் — இலவசம்", tryAnother: "மற்றொரு புகைப்படத்தை முயற்சிக்கவும்", bannerTitle: "ஜோதிடர் - 24x7 கிடைக்கும்", bannerSub: "இப்போது பேசுங்கள் — முதல் அரட்டை இலவசம்", home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", chatNow: "இந்த அறிக்கை பற்றி ஜோதிடரிடம் பேசுங்கள்", errNotFace: "நீங்கள் அனுப்பிய புகைப்படம் முகமாக தெரியவில்லை. தயவுசெய்து தெளிவான முக புகைப்படத்தை அனுப்புங்கள்.", privacyNote: "உங்கள் புகைப்படம் பாதுகாப்பானது — சர்வரில் சேமிக்கப்படாது.", loginWarning: "முக படிப்புக்கு உள்நுழைக — Google, Email அல்லது Phone OTP மூலம் உள்நுழைக. முதல் 2 வாசிப்புகள் இலவசம்.", reassure: "உங்கள் முகம் உங்கள் கதை — எது தெரிந்தாலும் அது வழிகாட்டுதலே, தீர்ப்பு அல்ல. ஒவ்வொரு அடியும், அமைதியாக.", worryQuestion: "இன்று உங்களை எது கவலைப்படுத்துகிறது?", worryChip: "உங்கள் கவலை", scansLeft: "மீதமுள்ள இலவச ஸ்கேன்கள்", faceFaqTitle: "இலவச AI முக வாசிப்பு ஆன்லைன்", faceFaqDesc: "சாமுத்திரிக சாஸ்திரத்தின் படி, ஒருவரின் முக அமைப்பு, நெற்றி, கண்கள் மற்றும் மூக்கின் அமைப்பு அவரது இயல்பு மற்றும் எதிர்காலம் பற்றி நிறைய சொல்கிறது. GitaTalk AI முக வாசிப்பு கருவி உங்கள் புகைப்படத்தை ஸ்கேன் செய்து உங்கள் முக அம்சங்களை ஆராய்ந்து வேலை, உறவுகள் மற்றும் செழிப்பு பற்றி தகவல் தருகிறது.", faceQTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQs)", faceQ1: "AI முக வாசிப்பு எப்படி வேலை செய்கிறது?", faceA1: "எங்கள் AI உங்கள் முக அமைப்பு மற்றும் சமச்சீர்மையை சாமுத்திரிக சாஸ்திர விதிகளின் அடிப்படையில் ஆராய்ந்து, பின்னர் கிரகங்களின் தாக்கத்துடன் பொருத்தி அறிக்கையை உருவாக்குகிறது.", faceQ2: "என் புகைப்படம் பாதுகாப்பானதா?", faceA2: "நிச்சயமாக! உங்கள் தனியுரிமை எங்கள் முன்னுரிமை. உங்கள் படத்தை நாங்கள் நேரடியாக செயலாக்குகிறோம், சர்வரில் சேமிப்பதில்லை.", faceQ3: "எத்தனை முக வாசிப்புகள் இலவசம்?", faceA3: "முதல் 2 முக வாசிப்புகள் இலவசம். அதன் பிறகு உங்கள் அறிக்கை பற்றி ஜோதிடரிடம் அரட்டை அடித்து விரிவாகப் பேசலாம் — முதல் அரட்டை இலவசம்.", faceQ4: "அறிக்கையில் கவலை தரும் விஷயம் இருந்தால் என்ன செய்வது?", faceA4: "முக அம்சங்கள் வழிகாட்டுதலே, தீர்ப்பு அல்ல. அறிக்கையை அமைதியாகப் படியுங்கள், மனதில் ஏதேனும் கேள்வி இருந்தால் ஜோதிடரிடம் பேசுங்கள் — அவர் உங்கள் நிலையைப் புரிந்துகொண்டு அடுத்த ஒரு சிறிய அடியைச் சொல்வார்." },
    kn: { title: "ಮುಖ ಓದುವಿಕೆ", subtitle: "ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ", free: "ಉಚಿತ", errorTitle: "ದೋಷ", errSize: "ಫೋಟೋ 10MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.", errType: "JPG, PNG ಅಥವಾ WEBP ಮಾತ್ರ.", uploadTitle: "ನಿಮ್ಮ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ", uploadDesc: "ನಿಮ್ಮ ಮುಖದ ಲಕ್ಷಣಗಳು ನಿಮ್ಮ ಭವಿಷ್ಯವನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತವೆ (ಸ್ಪಷ್ಟ ಮುಖ ಮಾತ್ರ, Max 10MB)", chooseBtn: "ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ", complete: "ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ", talkAstro: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ — ಉಚಿತ", tryAnother: "ಇನ್ನೊಂದು ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ", bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7 ಲಭ್ಯವಿದೆ", bannerSub: "ಈಗ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", chatNow: "ಈ ವರದಿ ಬಗ್ಗೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", errNotFace: "ನೀವು ಕಳುಹಿಸಿದ ಫೋಟೋ ಮುಖದಂತೆ ಕಾಣುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಮುಖದ ಫೋಟೋ ಕಳುಹಿಸಿ.", privacyNote: "ನಿಮ್ಮ ಫೋಟೋ ಸುರಕ್ಷಿತವಾಗಿದೆ — ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಯುವುದಿಲ್ಲ.", loginWarning: "ಫೇಸ್ ರೀಡಿಂಗ್‌ಗಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ — Google, Email ಅಥವಾ Phone OTP ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ. ಮೊದಲ 2 ರೀಡಿಂಗ್‌ಗಳು ಉಚಿತ.", reassure: "ನಿಮ್ಮ ಮುಖ ನಿಮ್ಮ ಕಥೆ — ಏನು ಕಂಡರೂ ಅದು ಮಾರ್ಗದರ್ಶನವೇ, ತೀರ್ಪಲ್ಲ. ಒಂದೊಂದೇ ಹೆಜ್ಜೆ, ಶಾಂತವಾಗಿ.", worryQuestion: "ಇಂದು ನಿಮಗೆ ಯಾವ ವಿಷಯದ ಚಿಂತೆ?", worryChip: "ನಿಮ್ಮ ಚಿಂತೆ", scansLeft: "ಉಳಿದ ಉಚಿತ ಸ್ಕ್ಯಾನ್‌ಗಳು", faceFaqTitle: "ಉಚಿತ AI ಮುಖ ಓದುವಿಕೆ ಆನ್‌ಲೈನ್", faceFaqDesc: "ಸಾಮುದ್ರಿಕ ಶಾಸ್ತ್ರದ ಪ್ರಕಾರ, ವ್ಯಕ್ತಿಯ ಮುಖದ ರಚನೆ, ಹಣೆ, ಕಣ್ಣುಗಳು ಮತ್ತು ಮೂಗಿನ ರಚನೆ ಅವರ ಸ್ವಭಾವ ಮತ್ತು ಭವಿಷ್ಯದ ಬಗ್ಗೆ ಬಹಳಷ್ಟು ಹೇಳುತ್ತದೆ. GitaTalk AI ಮುಖ ಓದುವಿಕೆ ಟೂಲ್ ನಿಮ್ಮ ಫೋಟೋವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ ಮುಖದ ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ ವೃತ್ತಿ, ಸಂಬಂಧಗಳು ಮತ್ತು ಸಮೃದ್ಧಿಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ.", faceQTitle: "ಆಗಾಗ್ಗೆ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQs)", faceQ1: "AI ಮುಖ ಓದುವಿಕೆ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?", faceA1: "ನಮ್ಮ AI ನಿಮ್ಮ ಮುಖದ ರಚನೆ ಮತ್ತು ಸಮರೂಪತೆಯನ್ನು ಸಾಮುದ್ರಿಕ ಶಾಸ್ತ್ರದ ನಿಯಮಗಳ ಆಧಾರದ ಮೇಲೆ ವಿಶ್ಲೇಷಿಸಿ, ನಂತರ ಗ್ರಹಗಳ ಪ್ರಭಾವದೊಂದಿಗೆ ಹೊಂದಿಸಿ ವರದಿಯನ್ನು ತಯಾರಿಸುತ್ತದೆ.", faceQ2: "ನನ್ನ ಫೋಟೋ ಸುರಕ್ಷಿತವೇ?", faceA2: "ಖಂಡಿತ! ನಿಮ್ಮ ಗೌಪ್ಯತೆ ನಮ್ಮ ಆದ್ಯತೆ. ನಿಮ್ಮ ಚಿತ್ರವನ್ನು ನಾವು ನೇರವಾಗಿ ಸಂಸ್ಕರಿಸುತ್ತೇವೆ, ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಸುವುದಿಲ್ಲ.", faceQ3: "ಎಷ್ಟು ಮುಖ ಓದುವಿಕೆಗಳು ಉಚಿತ?", faceA3: "ಮೊದಲ 2 ಮುಖ ಓದುವಿಕೆಗಳು ಉಚಿತ. ನಂತರ ನಿಮ್ಮ ವರದಿಯ ಬಗ್ಗೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ ವಿವರವಾಗಿ ಮಾತನಾಡಬಹುದು — ಮೊದಲ ಚಾಟ್ ಉಚಿತ.", faceQ4: "ವರದಿಯಲ್ಲಿ ಆತಂಕದ ವಿಷಯ ಇದ್ದರೆ ಏನು ಮಾಡಬೇಕು?", faceA4: "ಮುಖದ ಲಕ್ಷಣಗಳು ಮಾರ್ಗದರ್ಶನವೇ, ತೀರ್ಪಲ್ಲ. ವರದಿಯನ್ನು ಶಾಂತವಾಗಿ ಓದಿ, ಮನಸ್ಸಿನಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ — ಅವರು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಮುಂದಿನ ಒಂದು ಸಣ್ಣ ಹೆಜ್ಜೆಯನ್ನು ಸೂಚಿಸುತ್ತಾರೆ." },
    bn: { title: "মুখ পাঠ", subtitle: "বৈদিক বিশ্লেষণ", free: "ফ্রি", errorTitle: "ত্রুটি", errSize: "ছবি 10MB এর কম হতে হবে।", errType: "শুধুমাত্র JPG, PNG বা WEBP।", uploadTitle: "আপনার ছবি আপলোড করুন", uploadDesc: "আপনার মুখের বৈশিষ্ট্য আপনার ভাগ্য প্রকাশ করে (শুধুমাত্র স্পষ্ট মুখ, Max 10MB)", chooseBtn: "ছবি চয়ন করুন", complete: "বিশ্লেষণ সম্পন্ন", talkAstro: "জ্যোতিষীর সাথে কথা বলুন — ফ্রি", tryAnother: "অন্য ছবি চেষ্টা করুন", bannerTitle: "জ্যোতিষী - 24x7 উপলব্ধ", bannerSub: "এখনই কথা বলুন — প্রথম চ্যাট ফ্রি", home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", chatNow: "এই রিপোর্ট সম্পর্কে জ্যোতিষীর সাথে কথা বলুন", errNotFace: "আপনি যে ছবি পাঠিয়েছেন তা মুখ বলে মনে হচ্ছে না। অনুগ্রহ করে মুখ স্পষ্ট দেখা যায় এমন ছবি পাঠান।", privacyNote: "আপনার ছবি নিরাপদ — সার্ভারে সংরক্ষণ করা হয় না।", loginWarning: "ফেস রিডিংয়ের জন্য লগইন করুন — Google, Email বা Phone OTP দিয়ে লগইন করুন। প্রথম ২টি রিডিং ফ্রি।", reassure: "আপনার মুখ আপনার গল্প — যা দেখা যায় তা একটি নির্দেশনা, রায় নয়। এক ধাপ করে, শান্তভাবে।", worryQuestion: "আজ কিসের চিন্তা করছেন?", worryChip: "আপনার চিন্তা", scansLeft: "বাকি ফ্রি স্ক্যান", faceFaqTitle: "বিনামূল্যে AI মুখ পাঠ অনলাইন", faceFaqDesc: "সামুদ্রিক শাস্ত্র অনুসারে, একজন ব্যক্তির মুখের গঠন, কপাল, চোখ এবং নাকের গঠন তার স্বভাব ও ভবিষ্যৎ সম্পর্কে অনেক কিছু বলে। GitaTalk-এর AI মুখ পাঠ টুল আপনার ছবি স্ক্যান করে আপনার মুখের বৈশিষ্ট্য বিশ্লেষণ করে এবং ক্যারিয়ার, সম্পর্ক ও সমৃদ্ধি সম্পর্কে তথ্য দেয়।", faceQTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্ন (FAQs)", faceQ1: "AI মুখ পাঠ কীভাবে কাজ করে?", faceA1: "আমাদের AI আপনার মুখের গঠন ও প্রতিসাম্য সামুদ্রিক শাস্ত্রের নিয়ম অনুযায়ী বিশ্লেষণ করে এবং তারপর গ্রহের প্রভাবের সঙ্গে মিলিয়ে রিপোর্ট তৈরি করে।", faceQ2: "আমার ছবি কি নিরাপদ?", faceA2: "অবশ্যই! আপনার গোপনীয়তা আমাদের অগ্রাধিকার। আমরা আপনার ছবি রিয়েল-টাইমে প্রক্রিয়া করি এবং সার্ভারে সংরক্ষণ করি না।", faceQ3: "কটি মুখ পাঠ ফ্রি?", faceA3: "প্রথম ২টি মুখ পাঠ ফ্রি। এরপর আপনি চাইলে জ্যোতিষীর সঙ্গে চ্যাট করে আপনার রিপোর্ট নিয়ে বিস্তারিত কথা বলতে পারেন — প্রথম চ্যাট ফ্রি।", faceQ4: "রিপোর্টে চিন্তার মতো কিছু থাকলে কী করবেন?", faceA4: "মুখের বৈশিষ্ট্যগুলি নির্দেশনা, রায় নয়। রিপোর্টটি শান্তভাবে পড়ুন, আর মনে কোনো প্রশ্ন থাকলে জ্যোতিষীর সঙ্গে চ্যাট করুন — তিনি আপনার পরিস্থিতি বুঝে পরের একটি ছোট পদক্ষেপ বলবেন।" },
    mr: { title: "चेहरा वाचन", subtitle: "वैदिक विश्लेषण", free: "मोफत", errorTitle: "त्रुटी", errSize: "फोटो 10MB पेक्षा लहान असावा.", errType: "फक्त JPG, PNG किंवा WEBP.", uploadTitle: "तुमचा फोटो अपलोड करा", uploadDesc: "तुमची चेहऱ्याची वैशिष्ट्ये तुमचे भविष्य सांगतात (फक्त स्पष्ट चेहरा, Max 10MB)", chooseBtn: "फोटो निवडा", complete: "विश्लेषण पूर्ण", talkAstro: "ज्योतिषाशी बोला — मोफत", tryAnother: "दुसरा फोटो वापरून पहा", bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "आता बोला — पहिली चॅट मोफत", home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", chatNow: "या अहवालाबद्दल ज्योतिषाशी बोला", errNotFace: "तुम्ही पाठवलेला फोटो चेहऱ्यासारखा वाटत नाही. कृपया स्पष्ट चेहऱ्याचा फोटो पाठवा.", privacyNote: "तुमचा फोटो सुरक्षित आहे — सर्व्हरवर सेव्ह होत नाही.", loginWarning: "चेहरा वाचनासाठी लॉगिन करा — Google, Email किंवा Phone OTP ने लॉगिन करा. पहिली २ वाचने मोफत आहेत.", reassure: "तुमचा चेहरा तुमची कहाणी आहे — जे काही दिसेल, ते एक मार्गदर्शन आहे, निर्णय नाही. एकेक पाऊल, शांतपणे.", worryQuestion: "आज कशाची चिंता आहे?", worryChip: "तुमची चिंता", scansLeft: "उरलेले मोफत स्कॅन", faceFaqTitle: "मोफत AI चेहरा वाचन ऑनलाइन", faceFaqDesc: "सामुद्रिक शास्त्रानुसार, एखाद्या व्यक्तीच्या चेहऱ्याची रचना, कपाळ, डोळे आणि नाकाची रचना त्याच्या स्वभाव आणि भविष्याबद्दल बरेच काही सांगते. GitaTalk चे AI चेहरा वाचन टूल तुमचा फोटो स्कॅन करून तुमच्या चेहऱ्याच्या वैशिष्ट्यांचे विश्लेषण करते आणि करिअर, नाती आणि समृद्धीबद्दल माहिती देते.", faceQTitle: "नेहमी विचारले जाणारे प्रश्न (FAQs)", faceQ1: "AI चेहरा वाचन कसे काम करते?", faceA1: "आमचे AI तुमच्या चेहऱ्याची रचना आणि सममितीचे विश्लेषण सामुद्रिक शास्त्राच्या नियमांनुसार करते आणि मग ग्रहांच्या प्रभावाशी जुळवून अहवाल तयार करते.", faceQ2: "माझा फोटो सुरक्षित आहे का?", faceA2: "नक्कीच! तुमची गोपनीयता आमची प्राधान्यता आहे. आम्ही तुमची इमेज रिअल-टाइममध्ये प्रोसेस करतो आणि सर्व्हरवर सेव्ह करत नाही.", faceQ3: "किती चेहरा वाचने मोफत आहेत?", faceA3: "पहिली २ चेहरा वाचने मोफत आहेत. त्यानंतर तुम्ही ज्योतिषाशी चॅट करून तुमच्या अहवालाबद्दल सविस्तर बोलू शकता — पहिली चॅट मोफत आहे.", faceQ4: "अहवालात काळजी वाटणारी गोष्ट आली तर काय करावे?", faceA4: "चेहऱ्याची वैशिष्ट्ये मार्गदर्शन आहेत, निर्णय नाही. अहवाल शांतपणे वाचा, आणि मनात काही प्रश्न असेल तर ज्योतिषाशी चॅट करा — ते तुमची परिस्थिती समजून घेऊन पुढचे एक छोटे पाऊल सांगतील." },
    gu: { title: "ચહેરો વાંચન", subtitle: "વૈદિક વિશ્લેષણ", free: "મફત", errorTitle: "ભૂલ", errSize: "ફોટો 10MB થી ઓછો હોવો જોઈએ.", errType: "ફક્ત JPG, PNG અથવા WEBP.", uploadTitle: "તમારો ફોટો અપલોડ કરો", uploadDesc: "તમારા ચહેરાના લક્ષણો તમારું ભાગ્ય જણાવે છે (ફક્ત સ્પષ્ટ ચહેરો, Max 10MB)", chooseBtn: "ફોટો પસંદ કરો", complete: "વિશ્લેષણ પૂર્ણ", talkAstro: "જ્યોતિષી સાથે વાત કરો — મફત", tryAnother: "બીજો ફોટો પ્રયાસ કરો", bannerTitle: "જ્યોતિષી - 24x7 ઉપલબ્ધ", bannerSub: "હમણાં વાત કરો — પ્રથમ ચેટ મફત", home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", chatNow: "આ રિપોર્ટ વિશે જ્યોતિષી સાથે વાત કરો", errNotFace: "તમે મોકલેલો ફોટો ચહેરા જેવો લાગતો નથી. કૃપા કરીને સ્પષ્ટ ચહેરાનો ફોટો મોકલો.", privacyNote: "તમારો ફોટો સુરક્ષિત છે — સર્વર પર સેવ થતો નથી.", loginWarning: "ફેસ રીડિંગ માટે લોગિન કરો — Google, Email અથવા Phone OTP થી લોગિન કરો. પહેલી ૨ રીડિંગ મફત છે.", reassure: "તમારો ચહેરો તમારી વાર્તા છે — જે કંઈ દેખાય તે માર્ગદર્શન છે, નિર્ણય નથી. એક એક પગલું, શાંતિથી.", worryQuestion: "આજે શાની ચિંતા છે?", worryChip: "તમારી ચિંતા", scansLeft: "બાકી મફત સ્કેન", faceFaqTitle: "મફત AI ચહેરો વાંચન ઓનલાઇન", faceFaqDesc: "સામુદ્રિક શાસ્ત્ર અનુસાર, વ્યક્તિના ચહેરાનું બંધારણ, કપાળ, આંખો અને નાકનું બંધારણ તેના સ્વભાવ અને ભવિષ્ય વિશે ઘણું કહે છે. GitaTalk નું AI ચહેરો વાંચન ટૂલ તમારો ફોટો સ્કેન કરીને તમારા ચહેરાના લક્ષણોનું વિશ્લેષણ કરે છે અને કારકિર્દી, સંબંધો અને સમૃદ્ધિ વિશે માહિતી આપે છે.", faceQTitle: "વારંવાર પૂછાતા પ્રશ્નો (FAQs)", faceQ1: "AI ચહેરો વાંચન કેવી રીતે કામ કરે છે?", faceA1: "અમારું AI તમારા ચહેરાના બંધારણ અને સમમિતિનું વિશ્લેષણ સામુદ્રિક શાસ્ત્રના નિયમો અનુસાર કરે છે અને પછી ગ્રહોના પ્રભાવ સાથે મેળવીને રિપોર્ટ બનાવે છે.", faceQ2: "મારો ફોટો સુરક્ષિત છે?", faceA2: "ચોક્કસ! તમારી ગોપનીયતા અમારી પ્રાથમિકતા છે. અમે તમારી ઈમેજ રીઅલ-ટાઈમમાં પ્રોસેસ કરીએ છીએ અને સર્વર પર સેવ કરતા નથી.", faceQ3: "કેટલા ચહેરો વાંચન મફત છે?", faceA3: "પહેલા ૨ ચહેરો વાંચન મફત છે. ત્યારબાદ તમે જ્યોતિષી સાથે ચેટ કરીને તમારા રિપોર્ટ વિશે વિગતે વાત કરી શકો છો — પહેલી ચેટ મફત છે.", faceQ4: "રિપોર્ટમાં ચિંતા જેવી વાત આવે તો શું કરવું?", faceA4: "ચહેરાના લક્ષણો માર્ગદર્શન છે, નિર્ણય નથી. રિપોર્ટ શાંતિથી વાંચો, અને મનમાં કોઈ પ્રશ્ન હોય તો જ્યોતિષી સાથે ચેટ કરો — તેઓ તમારી પરિસ્થિતિ સમજીને આગળનું એક નાનું પગલું બતાવશે." },
    ml: { title: "മുഖ വായന", subtitle: "വൈദിക വിശകലനം", free: "സൗജന്യം", errorTitle: "പിശക്", errSize: "ഫോട്ടോ 10MB-യിൽ കുറവായിരിക്കണം.", errType: "JPG, PNG അല്ലെങ്കിൽ WEBP മാത്രം.", uploadTitle: "നിങ്ങളുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", uploadDesc: "നിങ്ങളുടെ മുഖ സവിശേഷതകൾ നിങ്ങളുടെ വിധി വെളിപ്പെടുത്തുന്നു (വ്യക്തമായ മുഖം മാത്രം, Max 10MB)", chooseBtn: "ഫോട്ടോ തിരഞ്ഞെടുക്കുക", complete: "വിശകലനം പൂർത്തിയായി", talkAstro: "ജ്യോതിഷിയോട് സംസാരിക്കുക — സൗജന്യം", tryAnother: "മറ്റൊരു ഫോട്ടോ പരീക്ഷിക്കുക", bannerTitle: "ജ്യോതിഷി - 24x7 ലഭ്യമാണ്", bannerSub: "ഇപ്പോൾ സംസാരിക്കുക — ആദ്യ ചാറ്റ് സൗജന്യം", home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", profile: "പ്രൊഫൈൽ", chatNow: "ഈ റിപ്പോർട്ടിനെക്കുറിച്ച് ജ്യോതിഷിയോട് സംസാരിക്കുക", errNotFace: "നിങ്ങൾ അയച്ച ഫോട്ടോ മുഖം പോലെ തോന്നുന്നില്ല. മുഖം വ്യക്തമായി കാണുന്ന ഫോട്ടോ അയയ്ക്കുക.", privacyNote: "നിങ്ങളുടെ ഫോട്ടോ സുരക്ഷിതമാണ് — സെർവറിൽ സേവ് ചെയ്യില്ല.", loginWarning: "ഫേസ് റീഡിങ്ങിനായി ലോഗിൻ ചെയ്യുക — Google, Email അല്ലെങ്കിൽ Phone OTP ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക. ആദ്യ 2 റീഡിങ്ങുകൾ സൗജന്യമാണ്.", reassure: "നിങ്ങളുടെ മുഖം നിങ്ങളുടെ കഥയാണ് — എന്ത് കണ്ടാലും അത് മാർഗ്ഗനിർദ്ദേശമാണ്, വിധിയല്ല. ഓരോ ചുവടും ശാന്തമായി.", worryQuestion: "ഇന്ന് എന്തിനെക്കുറിച്ചാണ് ആശങ്ക?", worryChip: "നിങ്ങളുടെ ആശങ്ക", scansLeft: "ബാക്കിയുള്ള സൗജന്യ സ്കാനുകൾ", faceFaqTitle: "സൗജന്യ AI മുഖ വായന ഓൺലൈൻ", faceFaqDesc: "സാമുദ്രിക ശാസ്ത്ര പ്രകാരം, ഒരു വ്യക്തിയുടെ മുഖഘടന, നെറ്റി, കണ്ണുകൾ, മൂക്ക് എന്നിവയുടെ ഘടന അവരുടെ സ്വഭാവത്തെയും ഭാവിയെയും കുറിച്ച് ഏറെ പറയുന്നു. GitaTalk AI മുഖ വായന ടൂൾ നിങ്ങളുടെ ഫോട്ടോ സ്കാൻ ചെയ്ത് നിങ്ങളുടെ മുഖ സവിശേഷതകൾ വിശകലനം ചെയ്ത് കരിയർ, ബന്ധങ്ങൾ, അഭിവൃദ്ധി എന്നിവയെക്കുറിച്ച് വിവരം നൽകുന്നു.", faceQTitle: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ (FAQs)", faceQ1: "AI മുഖ വായന എങ്ങനെ പ്രവർത്തിക്കുന്നു?", faceA1: "ഞങ്ങളുടെ AI നിങ്ങളുടെ മുഖഘടനയും സമമിതിയും സാമുദ്രിക ശാസ്ത്ര നിയമങ്ങൾ അടിസ്ഥാനമാക്കി വിശകലനം ചെയ്ത്, ഗ്രഹങ്ങളുടെ സ്വാധീനവുമായി ചേർത്ത് റിപ്പോർട്ട് തയ്യാറാക്കുന്നു.", faceQ2: "എന്റെ ഫോട്ടോ സുരക്ഷിതമാണോ?", faceA2: "തീർച്ചയായും! നിങ്ങളുടെ സ്വകാര്യതയാണ് ഞങ്ങളുടെ മുൻഗണന. നിങ്ങളുടെ ചിത്രം ഞങ്ങൾ റിയൽ ടൈമിൽ പ്രോസസ്സ് ചെയ്യുന്നു, സെർവറിൽ സേവ് ചെയ്യില്ല.", faceQ3: "എത്ര മുഖ വായനകൾ സൗജന്യമാണ്?", faceA3: "ആദ്യ 2 മുഖ വായനകൾ സൗജന്യമാണ്. അതിന് ശേഷം നിങ്ങളുടെ റിപ്പോർട്ടിനെക്കുറിച്ച് ജ്യോതിഷിയുമായി ചാറ്റ് ചെയ്ത് വിശദമായി സംസാരിക്കാം — ആദ്യ ചാറ്റ് സൗജന്യമാണ്.", faceQ4: "റിപ്പോർട്ടിൽ ആശങ്കയുണ്ടാക്കുന്ന കാര്യം ഉണ്ടെങ്കിൽ എന്ത് ചെയ്യണം?", faceA4: "മുഖ സവിശേഷതകൾ മാർഗ്ഗനിർദ്ദേശമാണ്, വിധിയല്ല. റിപ്പോർട്ട് ശാന്തമായി വായിക്കുക, മനസ്സിൽ എന്തെങ്കിലും ചോദ്യമുണ്ടെങ്കിൽ ജ്യോതിഷിയുമായി ചാറ്റ് ചെയ്യുക — അവർ നിങ്ങളുടെ സാഹചര്യം മനസ്സിലാക്കി അടുത്ത ഒരു ചെറിയ ചുവട് പറഞ്ഞുതരും." },
  };
  return ui[lang]?.[key] || ui["en"][key] || ui["hi"][key];
};

const compressImage = async (file: File, maxWidth = 800, quality = 0.8): Promise<File> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scaleSize = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = img.width * scaleSize;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject("Canvas error");

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(new File([blob], file.name, { type: "image/jpeg", lastModified: Date.now() }));
            else reject("Compression failed");
          },
          "image/jpeg",
          quality
        );
      };
      img.onerror = (error) => reject(error);
    };
    reader.onerror = (error) => reject(error);
  });
};

export default function FaceReadingPage({ hideFooter = false }: { hideFooter?: boolean } = {}) {
  const { lang, theme, me, loading: authLoading } = useApp();
  const router = useRouter();
  const isDark = theme === "dark";

  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<FaceResult | null>(null);
  const [worry, setWorry] = useState<KundliWorryId | null>(null);
  const [scansLeft, setScansLeft] = useState<number | null>(null);
  // Click par wallet check chal raha ho to dobara click rokne ke liye.
  const [gateChecking, setGateChecking] = useState(false);

  const isGuest = !me?.user || me.user.isGuest;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const t = (key: string) => getUIText(lang, key);

  const pageClass = isDark ? "bg-[#0A0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151d2c] shadow-lg" : "border-orange-100 bg-white shadow-xl";
  const navBg = isDark ? "bg-[#151d2c] border-slate-800" : "bg-white border-orange-100";

  // Server is the source of truth for free scans (2 free, lifetime —
  // NOT a per-day localStorage counter, which reset daily and
  // contradicted the 2-free rule). Also restores the saved worry.
  useEffect(() => {
    try {
      const savedWorry = sessionStorage.getItem(FACE_WORRY_KEY);
      if (savedWorry && (KUNDLI_WORRY_IDS as string[]).includes(savedWorry)) {
        setWorry(savedWorry as KundliWorryId);
      }
    } catch {
      // ignore
    }
    fetch("/api/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const left = (data as any)?.user?.freeLeft?.faceReading;
        if (typeof left === "number") setScansLeft(left);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const steps = getLoadingSteps(lang);
    if (loading) {
      setLoadingText(steps[0]);
      let i = 0;
      interval = setInterval(() => {
        i = (i + 1) % steps.length;
        setLoadingText(steps[i]);
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [loading, lang]);

  useEffect(() => {
    return () => { abortRef.current?.abort(); };
  }, []);

  // 🔥 Free limit over — go to the wallet recharge page
  // (Kundli/Matching pattern), not a modal.
  const goWallet = () => {
    router.push("/wallet?reason=face_limit");
  };

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setResult(null);

    if (file.size === 0 || file.size > 10 * 1024 * 1024) {
      setPhoto(null);
      setErrorMsg(t("errSize"));
      e.target.value = "";
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPhoto(null);
      setErrorMsg(t("errType"));
      e.target.value = "";
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const reader = new FileReader();

    reader.onload = async () => {
      if (typeof reader.result !== "string") return;

      setPhoto(reader.result);
      setLoading(true);

      try {
        const compressedFile = await compressImage(file);

        const formData = new FormData();
        formData.append("image", compressedFile);
        formData.append("language", lang);

        const res = await fetch("/api/face-reading", {
          method: "POST",
          body: formData,
          signal: controller.signal,
        });

        const data = await res.json().catch(() => null);

        // 🔥 BACKEND SECURITY: 401 Unauthorized
        if (res.status === 401) {
          router.push("/login?redirect=/face-reading");
          return;
        }

        // 🔥 LIMIT EXCEEDED / WALLET RECHARGE — go to the wallet
        // recharge page (Matching pattern), not a modal.
        if (res.status === 402 || data?.code === "INSUFFICIENT_BALANCE" || data?.code === "LIMIT_EXCEEDED") {
          goWallet();
          return;
        }

        if (!res.ok) {
          if (data?.error === "INVALID_IMAGE" || data?.error?.includes("Invalid Image")) {
            setPhoto(null);
            setErrorMsg(data?.message || t("errNotFace"));
            if (fileInputRef.current) fileInputRef.current.value = "";
            return;
          }
          throw new Error(data?.message || data?.error || "Analysis failed");
        }

        const r = data?.result;
        if (!data?.success || typeof r?.title !== "string" || typeof r?.insight !== "string" || typeof r?.hook !== "string") {
          throw new Error("Invalid response from AI service");
        }

        setResult({ title: r.title, insight: r.insight, hook: r.hook });
        if (typeof data?.scansLeft === "number") setScansLeft(data.scansLeft);
      } catch (error: any) {
        if (error.name === "AbortError") return;
        setErrorMsg(error.message || "Analysis failed.");
        setPhoto(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const openFilePicker = async () => {
    if (authLoading || gateChecking) return;

    // SANNI rule (2026-12-03): CLICK par pehle WALLET check karo.
    // Free 0 + balance 0 ho, tabhi Wallet; balance hai to seedha scan.
    // Page khulte hi koi limit box nahi dikhta — ye check sirf click
    // par hota hai. /api/me fail ho to bhi picker kholo — server 402
    // se faisla karega, button kabhi dead nahi hoga.
    // Guest pehle login par — wallet check guest ke liye bekar hai.
    if (isGuest) {
      router.push("/login?redirect=/face-reading");
      return;
    }

    // Free bacha ho to seedha picker. Free 0 ho YA pata na ho (null),
    // tabhi click par FRESH wallet check — balance 0 ho to photo picker
    // khule BINA seedha Wallet; balance hai (₹11 ho ya ₹100) to scan
    // aage badhega, recharge prompt nahi aayega. Charge sirf ₹2 per
    // scan, balance se utna hi katega — ₹11 ho to ₹2 katega, ₹9 bachega.
    if (scansLeft === null || scansLeft === 0) {
      setGateChecking(true);
      try {
        const canProceed = await walletAllowsPaidUse("face-reading");
        if (!canProceed) {
          goWallet();
          return;
        }
      } finally {
        setGateChecking(false);
      }
    }

    setErrorMsg(null);
    fileInputRef.current?.click();
  };

  const setWorryAndSave = (w: KundliWorryId) => {
    setWorry(w);
    try {
      sessionStorage.setItem(FACE_WORRY_KEY, w);
    } catch {
      // ignore
    }
  };

  // 🔥 Chat handoff (lib/chat-context.ts): the face-reading result goes
  // to Gita ji's chat as an editable draft in the user's language.
  // Never auto-sent.
  const handleChatNow = () => {
    if (!result) return;

    const summaryText = buildChatSummary(
      "face-reading",
      {
        title: result.title,
        insight: result.insight,
        hook: result.hook,
        // Worry goes first in the chat draft — the user's worry is the
        // context, the reading comes after.
        worry: worry ? kundliWorryLabel(worry, lang) : undefined,
      },
      lang,
    );
    if (summaryText) saveChatContext("face-reading", summaryText, lang);
    router.push(chatRouteForTool("face-reading"));
  };

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setPhoto(null);
    setResult(null);
    setErrorMsg(null);
    setLoading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does AI Face Reading work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our AI analyzes your facial features, symmetry, and structure based on the ancient principles of Samudrik Shastra (Physiognomy). It then correlates these features with planetary influences to generate your reading."
        }
      },
      {
        "@type": "Question",
        name: "Is my photo safe and secure?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Your privacy is our top priority. We process your image in real-time and do not save or store it on our servers permanently."
        }
      },
      {
        "@type": "Question",
        name: "How many free face readings can I do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You get 2 free face readings. After that, you can recharge your wallet to continue receiving personalized facial insights."
        }
      }
    ]
  };

  return (
    <main className={`min-h-[100dvh] w-full pb-32 ${pageClass} font-sans`}>
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 space-y-5">
        {/* Language chooser — on the page itself (SANNI 2026-12-05): one tap,
            no trip to Settings/Profile. Same global language as Settings, so
            the choice persists site-wide. Always visible (it never disappears
            after choosing); the only no-chooser screen is the Kundli result. */}
        <div className="flex justify-end">
          <LanguageChooser />
        </div>

        {/* HEADER */}
        <header className={`flex items-center gap-3 rounded-2xl border p-4 sm:p-5 ${cardClass}`}>
          <Link href={`/${lang}`} className={`rounded-xl p-2.5 transition-colors ${isDark ? "bg-[#0A0F19] text-slate-300" : "bg-orange-50 text-[#ff6b00]"}`}>
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-[17px] sm:text-[20px] font-black uppercase tracking-tight text-[#ff6b00]">{t("title")}</h1>
            <p className={`text-[11px] sm:text-[13px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("subtitle")}</p>
          </div>
          <span className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-500 border border-emerald-500/20">
            {scansLeft !== null ? `${t("scansLeft")}: ${scansLeft}/2` : t("free")}
          </span>
        </header>

        {/* Worry picker — before the upload, persists after login */}
        {!result && (
          <section className={`rounded-[1.5rem] border p-5 sm:p-6 ${cardClass}`}>
            <p className="text-[14px] font-bold mb-3">{t("worryQuestion")}</p>
            <div className="flex flex-wrap gap-2">
              {KUNDLI_WORRY_IDS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWorryAndSave(w)}
                  aria-pressed={worry === w}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    worry === w
                      ? "bg-[#FF6B00] text-white border-[#FF6B00]"
                      : `${isDark ? "bg-[#0A0F19] border-slate-700" : "bg-orange-50 border-orange-200"} hover:border-[#FF6B00]`
                  }`}
                >
                  {kundliWorryLabel(w, lang)}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Warm login warning for guests — BEFORE the upload button */}
        {!result && isGuest && (
          <div className={`rounded-2xl border p-4 ${isDark ? "border-amber-500/40 bg-amber-900/10" : "border-amber-300 bg-amber-50"}`}>
            <p className="text-[13px] font-medium leading-relaxed">{t("loginWarning")}</p>
            <button
              type="button"
              onClick={() => router.push("/login?redirect=/face-reading")}
              className="mt-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] text-white text-sm font-bold"
            >
              Login
            </button>
          </div>
        )}

        {/* MAIN CARD */}
        <section className={`rounded-[1.5rem] border p-6 sm:p-8 text-center ${cardClass}`}>
          
          {/* ERROR MSG */}
          {errorMsg && (
            <div className="mb-6 flex items-start justify-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-500">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* SANNI rule (2026-12-03): page khulte hi koi limit box nahi.
              Free-limit / recharge sirf CLICK par, wallet check ke baad —
              dekhiye openFilePicker (walletAllowsPaidUse). Yahan pehle
              wala upfront box tha, use hata diya gaya hai. */}

          {!photo ? (
            /* UPLOAD SECTION */
            <div className="flex flex-col items-center justify-center">
              <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br from-[#ff8a00] to-[#ff6b00] flex items-center justify-center text-white shadow-lg mb-5">
                <ScanFace size={44} strokeWidth={1.5} />
              </div>
              <h2 className="text-[18px] sm:text-[22px] font-black mb-2">{t("uploadTitle")}</h2>
              <p className={`text-[12px] sm:text-[14px] mb-6 max-w-md ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                {t("uploadDesc")}
              </p>
              <button
                onClick={openFilePicker}
                disabled={gateChecking}
                className={`w-full rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-8 py-4 text-[15px] font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 ${gateChecking ? "opacity-70" : ""}`}
              >
                <Upload size={18} /> {t("chooseBtn")}
              </button>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-slate-500">
                <Lock size={12} /> {t("privacyNote")}
              </div>
            </div>
          ) : (
            /* PREVIEW & LOADING SECTION */
            <div className="relative w-full max-w-md mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 shadow-md">
                <img src={photo} alt="Face Preview" className="w-full h-80 object-cover" />
                
                {loading && (
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center">
                    <RefreshCw size={32} className="animate-spin text-[#ff6b00] mb-4" />
                    <p className="text-[14px] font-bold tracking-wide">{loadingText}</p>
                  </div>
                )}
              </div>
              {!loading && (
                <button
                  onClick={reset}
                  className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          )}

          <input
            type="file"
            accept="image/jpeg, image/png, image/webp"
            ref={fileInputRef}
            onChange={handleFile}
            className="hidden"
          />

          {/* RESULT SECTION */}
          {result && !loading && (
            <div className="mt-8 text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Reassurance first — before the title or the insight */}
              <p className={`text-[14px] leading-relaxed mb-4 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                {t("reassure")}
              </p>
              {worry && (
                <span className="inline-block mb-4 text-[11px] px-3 py-1 rounded-full bg-[#FF6B00]/10 text-[#ff6b00] font-bold">
                  {t("worryChip")}: {kundliWorryLabel(worry, lang)}
                </span>
              )}
              <div className="rounded-2xl border border-[#ff6b00]/20 bg-[#ff6b00]/5 p-5 sm:p-6 mb-6">
                <h3 className="text-[20px] font-black text-[#ff6b00] mb-3 flex items-center gap-2">
                  <Sparkles size={20} /> {result.title}
                </h3>
                <p className={`text-[14px] leading-relaxed mb-4 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  {result.insight}
                </p>
                <div className="border-t border-slate-700/50 pt-4 mt-4">
                  <p className={`text-[13px] font-medium italic ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                    "{result.hook}"
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleChatNow}
                  className="w-full rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] py-3.5 text-[15px] font-bold text-white shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} /> {t("chatNow")}
                </button>
                <button
                  onClick={reset}
                  className={`w-full rounded-xl border py-3.5 text-[14px] font-bold transition-colors ${
                    isDark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-gray-300 text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {t("tryAnother")}
                </button>
              </div>
              <ShareResultCard
                title={result.title}
                highlight={result.hook}
                lang={lang}
              />
              <CheckAnotherTool current="face-reading" lang={lang} />
              {/* Review prompt (2026-12-05): halka link, result ke neeche — koi popup nahi. */}
              <ReviewPrompt tool="face-reading" lang={lang} />
            </div>
          )}
        </section>

        {/* SEO CONTENT & FAQ */}
        <section className={`mt-4 px-5 sm:px-7 py-6 w-full rounded-[1.5rem] border ${isDark ? "border-slate-800/60 bg-[#0c111b]" : "border-orange-100 bg-white"} space-y-4`}>
          <h2 className={`text-[18px] sm:text-[20px] font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t("faceFaqTitle")}
          </h2>
          <p className={`text-[13px] sm:text-[14px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
            {t("faceFaqDesc")}
          </p>
          
          <h3 className={`text-[15px] font-bold mt-6 ${isDark ? "text-white" : "text-gray-900"}`}>{t("faceQTitle")}</h3>
          
          <div className="space-y-4 mt-2">
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> {t("faceQ1")}
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> {t("faceA1")}
              </p>
            </div>
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> {t("faceQ2")}
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> {t("faceA2")}
              </p>
            </div>
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> {t("faceQ3")}
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> {t("faceA3")}
              </p>
            </div>
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> {t("faceQ4")}
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> {t("faceA4")}
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        {!hideFooter && (
          <footer className="mt-4 pt-6 pb-2 border-t border-slate-800/80 w-full text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-4 text-[12px] font-semibold text-slate-400">
              <Link href={`/${lang}/privacy-policy`} className="hover:text-[#ff6b00] transition-colors">Privacy Policy</Link>
              <Link href={`/${lang}/terms`} className="hover:text-[#ff6b00] transition-colors">Terms & Refund Policy</Link>
              <Link href={`/${lang}/contact`} className="hover:text-[#ff6b00] transition-colors">Contact Us</Link>
            </div>
            <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
              © {new Date().getFullYear()} GitaTalk (gitatalk.in). All rights reserved.<br />
              Astrology is for guidance purposes only. Not a substitute for professional advice.
            </p>
          </footer>
        )}

      </div>

      {/* 🔥 BOTTOM STICKY BANNER (Fixed at bottom, orange theme) */}
      <div className={`fixed bottom-14 left-0 right-0 z-40 p-3 w-full max-w-7xl mx-auto`}>
        <div className="rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] p-3.5 shadow-lg flex items-center justify-between text-white">
          <div>
            <p className="text-[13px] sm:text-[14px] font-bold">{t("bannerTitle")}</p>
            <p className="text-[10px] sm:text-[11px] opacity-90">{t("bannerSub")}</p>
          </div>
          <Link href={`/${lang}/chat`} className="shrink-0 bg-white text-[#ff6b00] text-[11px] sm:text-[12px] font-bold px-4 py-2 rounded-full flex items-center gap-1 active:scale-95 transition-transform shadow-sm">
            <MessageCircle size={14} /> {t("chat")}
          </Link>
        </div>
      </div>
      <SiteBottomNav />

    </main>
  );
}
