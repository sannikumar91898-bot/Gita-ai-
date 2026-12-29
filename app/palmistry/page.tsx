// app/palmistry/page.tsx
"use client";

import { useEffect, useRef, useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Hand, MessageCircle, Upload, X,
  AlertCircle, CheckCircle, Sparkles, ShieldCheck,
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
import {
  KUNDLI_WORRY_IDS,
  kundliWorryLabel,
  type KundliWorryId,
} from "@/lib/kundli-copy";

const PALM_STATE_KEY = "palmistry_state";
const PALM_WORRY_KEY = "palmistry_worry";

type PalmApiResult = {
  barnumLines?: string[];
  scores?: Record<string, number | string>;
  lines?: Record<string, string>;
  mounts?: Record<string, string>;
  physical?: string;
  freeUpay?: string;
  mantra?: string;
  suspenseHook?: string;
};

// 🔥 Loading Text — 10 languages
const getLoadingSteps = (lang: string) => {
  const steps: Record<string, string[]> = {
    hi: ["हथेली स्कैन हो रही है...", "रेखाओं का विश्लेषण हो रहा है...", "ग्रहों की स्थिति देखी जा रही है...", "रिपोर्ट तैयार हो रही है..."],
    hinglish: ["Hatheli scan ho rahi hai...", "Rekhaon ka vishleshan ho raha hai...", "Planets check kiye ja rahe hain...", "Report taiyaar ho rahi hai..."],
    en: ["Scanning palm lines...", "Analyzing mount positions...", "Checking planetary alignments...", "Generating Vedic report..."],
    te: ["అరచేయి స్కాన్ అవుతోంది...", "రేఖల విశ్లేషణ జరుగుతోంది...", "గ్రహాల స్థితి పరిశీలిస్తోంది...", "నివేదిక సిద్ధమవుతోంది..."],
    ta: ["உள்ளங்கை ஸ்கேன் செய்யப்படுகிறது...", "கோடுகள் ஆராயப்படுகிறது...", "கிரக நிலைகள் பார்க்கப்படுகிறது...", "அறிக்கை தயாராகிறது..."],
    kn: ["ಅಂಗೈ ಸ್ಕ್ಯಾನ್ ಆಗುತ್ತಿದೆ...", "ರೇಖೆಗಳ ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...", "ಗ್ರಹಗಳ ಸ್ಥಿತಿ ನೋಡಲಾಗುತ್ತಿದೆ...", "ವರದಿ ಸಿದ್ಧವಾಗುತ್ತಿದೆ..."],
    bn: ["হাতের তালু স্ক্যান হচ্ছে...", "রেখাগুলো বিশ্লেষণ হচ্ছে...", "গ্রহের অবস্থান দেখা হচ্ছে...", "রিপোর্ট তৈরি হচ্ছে..."],
    mr: ["हाताचा तळवा स्कॅन होत आहे...", "रेषांचे विश्लेषण होत आहे...", "ग्रहांची स्थिती पाहिली जात आहे...", "अहवाल तयार होत आहे..."],
    gu: ["હથેળી સ્કેન થઈ રહી છે...", "રેખાઓનું વિશ્લેષણ થઈ રહ્યું છે...", "ગ્રહોની સ્થિતિ જોવાઈ રહી છે...", "રિપોર્ટ તૈયાર થઈ રહ્યો છે..."],
    ml: ["കൈപ്പത്തി സ്കാൻ ചെയ്യുന്നു...", "വരകൾ വിശകലനം ചെയ്യുന്നു...", "ഗ്രഹങ്ങളുടെ സ്ഥിതി പരിശോധിക്കുന്നു...", "റിപ്പോർട്ട് തയ്യാറാക്കുന്നു..."],
  };
  return steps[lang] || steps["hinglish"];
};

// 🔥 UI Text — 10 languages
const getUIText = (lang: string, key: string): string => {
  const ui: Record<string, Record<string, string>> = {
    hi: {
      title: "हस्तरेखा रीडिंग", subtitle: "वैदिक विश्लेषण", free: "FREE",
      genderTitle: "आपका लिंग", male: "पुरुष", female: "महिला", other: "अन्य",
      handTitle: "कौन सा हाथ?", left: "बायां", right: "दायां", handDesc: "सामान्यतः पुरुष का दायां, महिला का बायां हाथ मुख्य माना जाता है।",
      uploadTitle: "अपनी हथेली की फोटो अपलोड करें", uploadDesc: "हथेली की रेखाएँ आपके भाग्य की दिशा बताती हैं। (Max 10MB)",
      chooseBtn: "फोटो चुनें", errorTitle: "त्रुटि", errSize: "फोटो 10MB से छोटी होनी चाहिए।",
      errType: "सिर्फ JPG, PNG या WEBP फोटो अपलोड करें।", errNotPalm: "हथेली की साफ फोटो डालें जिसमें रेखाएं स्पष्ट दिखें।",
      errNetwork: "इंटरनेट या सर्वर से संपर्क नहीं हो पाया। कृपया पुनः प्रयास करें।",
      complete: "विश्लेषण पूरा हुआ", tryAnother: "दूसरी फोटो अपलोड करें", chatNow: "इस रिपोर्ट पर ज्योतिषी से बात करें",
      bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "अपनी समस्या का समाधान पाएं - पहली चैट FREE",
      home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल",
      faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो का स्कैन करके जीवन रेखा, मस्तिष्क रेखा, हृदय रेखा और भाग्य रेखा का सटीक विश्लेषण करता है।",
      qTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सही है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों का उपयोग करके आपकी हथेली का विश्लेषण करता है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      secAboutTitle: "हस्तरेखा क्या है?", secAbout1: "हस्तरेखा शास्त्र (सामुद्रिक शास्त्र) में माना जाता है कि हथेली की रेखाएं और पर्वत हमारे स्वभाव, आदतों और जीवन की दिशा का संकेत देते हैं। यह कोई फैसला नहीं है — यह खुद को समझने का एक शांत तरीका है।", secAbout2: "GitaTalk का AI टूल आपकी हथेली की फोटो को स्कैन करके प्रमुख रेखाओं और पर्वतों को पढ़ता है और करियर, प्रेम, स्वास्थ्य और भाग्य के बारे में एक सरल रिपोर्ट देता है।",
      secLinesTitle: "4 प्रमुख रेखाएं क्या बताती हैं", lineLifeT: "जीवन रेखा", lineLife: "शक्ति, स्वास्थ्य और जीवन की सामान्य दिशा का संकेत देती है।", lineHeadT: "मस्तिष्क रेखा", lineHead: "सोचने का तरीका, निर्णय लेने की शैली और एकाग्रता से जुड़ी होती है।", lineHeartT: "हृदय रेखा", lineHeart: "भावनाओं, रिश्तों और दिल से जुड़े मामलों को दर्शाती है।", lineFateT: "भाग्य रेखा", lineFate: "करियर की दिशा और जीवन में आने वाले बड़े बदलावों की ओर इशारा करती है।",
      secHowTitle: "फोटो कैसे अपलोड करें", secHow1: "1) अपना लिंग और हाथ चुनें, 2) साफ रोशनी में हथेली की सीधी फोटो लें — रेखाएं साफ दिखनी चाहिए, 3) फोटो चुनें और विश्लेषण पूरा होने का इंतज़ार करें।", secHow2: "फोटो धुंधली हो या रेखाएं साफ न दिखें, तो टूल बता देगा — फिर से साफ फोटो लेकर कोशिश करें। आपकी फोटो सिर्फ विश्लेषण के लिए इस्तेमाल होती है।",
      q3: "कौन सा हाथ दिखाना चाहिए?", a3: "आमतौर पर पुरुष का दायां और महिला का बायां हाथ मुख्य माना जाता है। पेज पर हाथ चुनने का विकल्प है — जो हाथ आप चुनेंगे, उसी का विश्लेषण होगा।",
      q4: "फोटो कैसी होनी चाहिए?", a4: "हथेली पूरी तरह खुली हो, रोशनी अच्छी हो और रेखाएं साफ दिखें। धुंधली या टेढ़ी फोटो पर सही विश्लेषण नहीं हो पाता — ऐसी फोटो पर टूल दोबारा कोशिश करने को कहेगा।",
      q5: "कितनी रीडिंग फ्री हैं?", a5: "पहली 2 रीडिंग फ्री हैं। उसके बाद आप चाहें तो ज्योतिषी से चैट करके अपनी रिपोर्ट पर विस्तार से बात कर सकते हैं — पहली चैट FREE है।",
      q6: "रिपोर्ट में कुछ चिंता वाली बात आए तो क्या करें?", a6: "रेखाएं मार्गदर्शन हैं, फैसला नहीं। रिपोर्ट को शांति से पढ़ें, और मन में कोई सवाल हो तो ज्योतिषी से चैट करें — वे आपकी स्थिति को समझकर अगला एक छोटा कदम बताएंगे।",
      
      secInsights: "मुख्य संकेत", secScores: "जीवन स्कोर", secLines: "प्रमुख रेखाएं", secMounts: "पर्वत एवं ग्रह",
      secPhysical: "शारीरिक एवं स्वभाव विश्लेषण", secUpay: "निःशुल्क वैदिक उपाय", secMantra: "लाभकारी मंत्र", scansLeft: "बचे हुए फ्री स्कैन", reassure: "आपकी हथेली आपकी कहानी है — जो भी रेखाएं दिखें, वे एक मार्गदर्शन हैं, फैसला नहीं। एक-एक कदम, शांति से।", loginWarning: "हस्तरेखा देखने के लिए लॉगिन करें — Google, Email या Phone OTP से लॉगिन करें। पहली 2 रीडिंग फ्री हैं।", worryQuestion: "आज किस बात की चिंता है?", oneNextStep: "अगला एक कदम", worryChip: "आपकी चिंता",
    },
    hinglish: {
      title: "PALMISTRY", subtitle: "Palm Analysis", free: "FREE",
      genderTitle: "AAPKA GENDER", male: "Male", female: "Female", other: "Other",
      handTitle: "KAUN SA HAATH?", left: "Baayan (Left)", right: "Daayan (Right)", handDesc: "Samanya maanyata ke anusaar male ka right, female ka left haath primary hai.",
      uploadTitle: "Apni hatheli ki photo upload karein", uploadDesc: "Hatheli ki rekhaayein aapke bhavishya ka raaj batati hain.",
      chooseBtn: "Choose Photo", errorTitle: "Error", errSize: "Photo 10MB se chhoti honi chahiye.",
      errType: "Sirf JPG, PNG ya WEBP upload karein.", errNotPalm: "Hatheli ki saaf aur seedhi photo upload karein jisme rekhaayein dikhein.",
      errNetwork: "Network ya server error. Kripya dobara try karein.",
      complete: "Analysis Complete", tryAnother: "Doosri photo upload karein", chatNow: "Is report par jyotishi se baat karein",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Apni samasya ka samadhan paayein - Pehli chat FREE",
      home: "Home", chat: "Chat", daily: "Rashifal", profile: "Profile",
      faqTitle: "Frequently Asked Questions (FAQs)",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो को स्कैन करके जीवन रेखा (Life Line), मस्तिष्क रेखा (Head Line), हृदय रेखा (Heart Line) और भाग्य रेखा (Fate Line) का सटीक विश्लेषण करता है। साथ ही आपके करियर, प्यार, स्वास्थ्य और भाग्य के बारे में एक मुफ्त रिपोर्ट देता है।",
      qTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सटीक है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों और आधुनिक विज़न मॉडल का उपयोग करके आपकी हथेली का विश्लेषण करता है। यह मार्गदर्शन के लिए एक बहुत ही सटीक टूल है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, हस्तरेखा शास्त्र कहता है कि कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      secAboutTitle: "Hastrekha Kya Hai?", secAbout1: "Hastrekha Shastra (Samudrik Shastra) kehta hai ki hatheli ki rekhaayein aur parvat humaare swabhav, aadaton aur jeevan ki disha ka sanket dete hain. Yeh koi faisla nahi hai — yeh khud ko samajhne ka ek shaant tareeka hai.", secAbout2: "GitaTalk ka AI tool aapki hatheli ki photo ko scan karke pramukh rekhaaon aur parvato ko padhta hai aur career, pyaar, swasthya aur bhaagya ke baare mein ek simple report deta hai.",
      secLinesTitle: "4 Pramukh Rekhaayein Kya Batati Hain", lineLifeT: "Jeevan Rekha", lineLife: "Shakti, swasthya aur jeevan ki samanya disha ka sanket deti hai.", lineHeadT: "Mastishk Rekha", lineHead: "Sochne ka tareeka, nirnay lene ki shaili aur ekagrata se judi hoti hai.", lineHeartT: "Hriday Rekha", lineHeart: "Bhaavnaaon, rishton aur dil se jude maamlon ko darshati hai.", lineFateT: "Bhaagya Rekha", lineFate: "Career ki disha aur jeevan mein aane wale bade badlaavon ki ore ishara karti hai.",
      secHowTitle: "Photo Kaise Upload Karein", secHow1: "1) Apna gender aur haath chunein, 2) Saaf roshni mein hatheli ki seedhi photo lein — rekhaayein saaf dikhni chahiye, 3) Photo chunein aur analysis poora hone ka intezaar karein.", secHow2: "Photo dhundhli ho ya rekhaayein saaf na dikhein, to tool bata dega — phir se saaf photo lekar koshish karein. Aapki photo sirf analysis ke liye use hoti hai.",
      q3: "Kaun sa haath dikhana chahiye?", a3: "Aam taur par male ka daayan aur female ka baayan haath mukhya mana jata hai. Page par haath chunne ka option hai — jo haath aap chunenge, usi ka analysis hoga.",
      q4: "Photo kaisi honi chahiye?", a4: "Hatheli poori tarah khuli ho, roshni achhi ho aur rekhaayein saaf dikhein. Dhundhli ya tedhi photo par sahi analysis nahi ho pata — aisi photo par tool dobara koshish karne ko kahega.",
      q5: "Kitni reading FREE hain?", a5: "Pehli 2 reading FREE hain. Uske baad aap chahein to jyotishi se chat karke apni report par vistaar se baat kar sakte hain — pehli chat FREE hai.",
      q6: "Report mein kuch chinta wali baat aaye to kya karein?", a6: "Rekhaayein guidance hain, faisla nahi. Report ko shaanti se padhein, aur mann mein koi sawal ho to jyotishi se chat karein — woh aapki sthiti ko samajhkar agla ek chhota kadam batayenge.",
      
      secInsights: "Mukhya Sanket", secScores: "Life Scores", secLines: "Pramukh Rekhaayein", secMounts: "Parvat aur Grah (Mounts)",
      secPhysical: "Swabhav aur Physical Analysis", secUpay: "Free Vedic Upay", secMantra: "Shubh Mantra", scansLeft: "Free Scans Bache Hain", reassure: "Aapki hatheli aapki kahani hai — jo bhi rekhaayein dikhein, woh ek guidance hain, faisla nahi. Ek-ek kadam, shaanti se.", loginWarning: "Palmistry ke liye login karein — Google, Email ya Phone OTP se login karein. Pehli 2 reading FREE hain.", worryQuestion: "Aaj kis baat ki chinta hai?", oneNextStep: "Ek agla kadam", worryChip: "Aapki chinta",
    },
    en: {
      title: "PALMISTRY", subtitle: "Palm Analysis", free: "FREE",
      genderTitle: "YOUR GENDER", male: "Male", female: "Female", other: "Other",
      handTitle: "WHICH HAND?", left: "Left", right: "Right", handDesc: "Generally, right hand for men and left hand for women is considered primary.",
      uploadTitle: "Upload your palm photo", uploadDesc: "Your palm lines reveal your destiny.",
      chooseBtn: "Choose Photo", errorTitle: "Error", errSize: "Photo must be under 10MB.",
      errType: "Only JPG, PNG or WEBP are supported.", errNotPalm: "Please upload a clear, well-lit photo of your open palm.",
      errNetwork: "Network or server connection failed. Please try again.",
      complete: "Analysis Complete", tryAnother: "Try another photo", chatNow: "Talk to Astrologer about this",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Get your problems solved - First chat FREE",
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "According to Palmistry, the lines on our palm tell a lot about our past, present, and future. GitaTalk's AI tool scans your palm photo to accurately analyze your Life Line, Head Line, Heart Line, and Fate Line.",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "Is AI palm analysis accurate?", a1: "Yes, our AI uses traditional rules and modern vision models.",
      q2: "Can palm lines change?", a2: "Yes, due to karma and remedies, minor lines can change every 3-6 months.",
      secAboutTitle: "What Is Palmistry?", secAbout1: "Palmistry (Samudrik Shastra) holds that the lines and mounts of the palm reflect our nature, habits and the general direction of life. It is not a verdict — it is a calm way to understand yourself better.", secAbout2: "GitaTalk's AI tool scans your palm photo, reads the major lines and mounts, and gives a simple report about career, love, health and luck.",
      secLinesTitle: "What the 4 Major Lines Tell You", lineLifeT: "Life Line", lineLife: "Reflects energy, health and the general direction of life.", lineHeadT: "Head Line", lineHead: "Connected to the way you think, decide and focus.", lineHeartT: "Heart Line", lineHeart: "Shows emotions, relationships and matters of the heart.", lineFateT: "Fate Line", lineFate: "Points to the direction of your career and major turns in life.",
      secHowTitle: "How to Upload Your Photo", secHow1: "1) Choose your gender and hand, 2) Take a straight photo of your open palm in good light — the lines should be clearly visible, 3) Choose the photo and wait for the analysis to finish.", secHow2: "If the photo is blurry or the lines are not clear, the tool will tell you — just try again with a clearer photo. Your photo is used only for the analysis.",
      q3: "Which hand should I show?", a3: "Generally, the right hand is considered primary for men and the left hand for women. The page lets you choose the hand — the analysis is done for the hand you select.",
      q4: "What should the photo look like?", a4: "Your palm should be fully open, in good light, with the lines clearly visible. A blurry or tilted photo cannot be analysed properly — the tool will ask you to try again with a clearer one.",
      q5: "How many readings are free?", a5: "Your first 2 readings are FREE. After that, you can chat with an astrologer to discuss your report in detail — your first chat is FREE.",
      q6: "What if the report says something worrying?", a6: "The lines are guidance, not a verdict. Read the report calmly, and if anything is on your mind, chat with an astrologer — they will understand your situation and suggest one small next step.",
      
      secInsights: "Key Highlights", secScores: "Life Scores", secLines: "Major Palm Lines", secMounts: "Planetary Mounts",
      secPhysical: "Palm Structure & Nature", secUpay: "Free Vedic Remedy", secMantra: "Recommended Mantra", scansLeft: "Free Scans Left", reassure: "Your palm is your story — whatever the lines show, they are guidance, not a verdict. One calm step at a time.", loginWarning: "Login to read your palm — with Google, Email or Phone OTP. Your first 2 readings are FREE.", worryQuestion: "What is worrying you today?", oneNextStep: "One next step", worryChip: "Your worry",
    },
    te: { title: "హస్త రేఖా పఠనం", subtitle: "వేద విశ్లేషణ", free: "ఉచితం", genderTitle: "మీ లింగం", male: "పురుషుడు", female: "స్త్రీ", other: "ఇతర", handTitle: "ఏ చేయి?", left: "ఎడమ", right: "కుడి", handDesc: "సాధారణంగా పురుషులకు కుడి చేయి, మహిళలకు ఎడమ చేయి ప్రధానం.", uploadTitle: "ఫోటో అప్లోడ్ చేయండి", uploadDesc: "మీ విధిని తెలుసుకోండి", chooseBtn: "ఫోటో ఎంచుకోండి", errorTitle: "లోపం", errSize: "10MB కంటే తక్కువ ఉండాలి.", errType: "JPG, PNG లేదా WEBP మాత్రమే.", errNotPalm: "అరచేయి స్పష్టమైన ఫోటో అప్‌లోడ్ చేయండి.", errNetwork: "నెట్‌వర్క్ లోపం. మళ్లీ ప్రయత్నించండి.", complete: "పూర్తయింది", tryAnother: "మరో ఫోటో", chatNow: "జ్యోతిష్యుడితో మాట్లాడండి", bannerTitle: "జ్యోతిష్యుడు - 24x7", bannerSub: "మొదటి చాట్ ఉచితం", home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", faqTitle: "తరచుగా అడిగే ప్రశ్నలు (FAQs)", faqDesc: "సాముద్రిక శాస్త్రం ప్రకారం, మన అరచేతి రేఖలు మన గతం, వర్తమానం మరియు భవిష్యత్తు గురించి చాలా చెబుతాయి. GitaTalk AI టూల్ మీ అరచేయి ఫోటోను స్కాన్ చేసి జీవన రేఖ, మస్తిష్క రేఖ, హృదయ రేఖ మరియు భాగ్య రేఖలను విశ్లేషిస్తుంది.", qTitle: "FAQs", q1: "AI హస్తరేఖా విశ్లేషణ సరైనదా?", a1: "అవును, మా AI సాంప్రదాయ సాముద్రిక శాస్త్ర నియమాలను ఉపయోగించి మీ అరచేతిని విశ్లేషిస్తుంది. ఇది మార్గదర్శకం కోసం ఒక మంచి సాధనం.", q2: "అరచేతి రేఖలు మారవచ్చా?", a2: "అవును, కర్మ మరియు పరిహారాల ప్రభావంతో ప్రతి 3-6 నెలలకు చిన్న రేఖలు మారవచ్చని శాస్త్రం చెబుతుంది.",
      secAboutTitle: "హస్తరేఖా శాస్త్రం అంటే ఏమిటి?", secAbout1: "సాముద్రిక శాస్త్రం ప్రకారం అరచేతి రేఖలు మరియు పర్వతాలు మన స్వభావాన్ని, అలవాట్లను మరియు జీవిత దిశను సూచిస్తాయి. ఇది తీర్పు కాదు — మిమ్మల్ని మీరు అర్థం చేసుకోవడానికి ఒక ప్రశాంతమైన మార్గం.", secAbout2: "GitaTalk AI టూల్ మీ అరచేయి ఫోటోను స్కాన్ చేసి ప్రధాన రేఖలను చదివి, కెరీర్, ప్రేమ, ఆరోగ్యం మరియు అదృష్టం గురించి సరళమైన నివేదిక ఇస్తుంది.",
      secLinesTitle: "4 ప్రధాన రేఖలు ఏమి చెబుతాయి", lineLifeT: "జీవన రేఖ", lineLife: "శక్తి, ఆరోగ్యం మరియు జీవిత సాధారణ దిశను సూచిస్తుంది.", lineHeadT: "మస్తిష్క రేఖ", lineHead: "ఆలోచనా విధానం, నిర్ణయాలు మరియు ఏకాగ్రతతో సంబంధం కలిగి ఉంటుంది.", lineHeartT: "హృదయ రేఖ", lineHeart: "భావాలు, సంబంధాలు మరియు హృదయ సంబంధ విషయాలను చూపుతుంది.", lineFateT: "భాగ్య రేఖ", lineFate: "కెరీర్ దిశ మరియు జీవితంలో వచ్చే పెద్ద మార్పులను సూచిస్తుంది.",
      secHowTitle: "ఫోటో ఎలా అప్‌లోడ్ చేయాలి", secHow1: "1) మీ లింగం మరియు చేయి ఎంచుకోండి, 2) మంచి వెలుతురులో తెరిచిన అరచేయి ఫోటో తీయండి — రేఖలు స్పష్టంగా కనిపించాలి, 3) ఫోటో ఎంచుకుని విశ్లేషణ పూర్తయ్యే వరకు వేచి ఉండండి.", secHow2: "ఫోటో మసకగా ఉంటే లేదా రేఖలు స్పష్టంగా లేకపోతే టూల్ చెబుతుంది — మళ్లీ స్పష్టమైన ఫోటోతో ప్రయత్నించండి. మీ ఫోటో విశ్లేషణ కోసం మాత్రమే ఉపయోగించబడుతుంది.",
      q3: "ఏ చేయి చూపించాలి?", a3: "సాధారణంగా పురుషులకు కుడి చేయి, మహిళలకు ఎడమ చేయి ప్రధానం. పేజీలో చేయి ఎంచుకునే అవకాశం ఉంది — మీరు ఎంచుకున్న చేయి విశ్లేషించబడుతుంది.",
      q4: "ఫోటో ఎలా ఉండాలి?", a4: "అరచేయి పూర్తిగా తెరిచి ఉండాలి, వెలుతురు బాగుండాలి, రేఖలు స్పష్టంగా కనిపించాలి. మసక లేదా వంకర ఫోటోపై సరైన విశ్లేషణ జరగదు — అలాంటప్పుడు టూల్ మళ్లీ ప్రయత్నించమని చెబుతుంది.",
      q5: "ఎన్ని రీడింగ్‌లు ఉచితం?", a5: "మొదటి 2 రీడింగ్‌లు ఉచితం. ఆ తర్వాత మీ నివేదిక గురించి జ్యోతిష్యుడితో చాట్ చేసి వివరంగా మాట్లాడవచ్చు — మొదటి చాట్ ఉచితం.",
      q6: "నివేదికలో ఆందోళన కలిగించే విషయం ఉంటే ఏం చేయాలి?", a6: "రేఖలు మార్గదర్శకమే, తీర్పు కాదు. నివేదికను ప్రశాంతంగా చదవండి, మనసులో ఏదైనా ప్రశ్న ఉంటే జ్యోతిష్యుడితో చాట్ చేయండి — వారు మీ పరిస్థితిని అర్థం చేసుకుని తదుపరి ఒక చిన్న అడుగు సూచిస్తారు.", secInsights: "ముఖ్య అంశాలు", secScores: "స్కోర్లు", secLines: "ప్రధాన రేఖలు", secMounts: "గ్రహ పర్వతాలు", secPhysical: "విశ్లేషణ", secUpay: "ఉచిత పరిహారం", secMantra: "మంత్రం", scansLeft: "మిగిలిన ఉచిత స్కాన్‌లు", loginWarning: "హస్తరేఖ చూడటానికి లాగిన్ చేయండి — Google, Email లేదా Phone OTP తో లాగిన్ చేయండి. మొదటి 2 రీడింగ్‌లు ఉచితం.", reassure: "మీ అరచేయి మీ కథ — ఏ రేఖలు కనిపించినా అవి మార్గదర్శకమే, తీర్పు కాదు. ఒక్కో అడుగు, ప్రశాంతంగా.", worryQuestion: "ఈరోజు మిమ్మల్ని ఏ విషయం చింతింపజేస్తోంది?", worryChip: "మీ చింత" },
    ta: { title: "கைரேகை படிப்பு", subtitle: "வேத பகுப்பாய்வு", free: "இலவசம்", genderTitle: "உங்கள் பாலினம்", male: "ஆண்", female: "பெண்", other: "மற்றவை", handTitle: "எந்த கை?", left: "இடது", right: "வலது", handDesc: "ஆண்களுக்கு வலது கை, பெண்களுக்கு இடது கை முதன்மையானது.", uploadTitle: "புகைப்படத்தை பதிவேற்றவும்", uploadDesc: "உங்கள் விதியை அறியுங்கள்", chooseBtn: "தேர்ந்தெடு", errorTitle: "பிழை", errSize: "10MB க்குள் இருக்க வேண்டும்.", errType: "JPG, PNG மட்டும்.", errNotPalm: "தெளிவான உள்ளங்கை படத்தை பதிவேற்றவும்.", errNetwork: "நெட்வொர்க் பிழை. மீண்டும் முயற்சிக்கவும்.", complete: "முடிந்தது", tryAnother: "மற்றொரு படம்", chatNow: "ஜோதிடரிடம் பேசுங்கள்", bannerTitle: "ஜோதிடர் - 24x7", bannerSub: "முதல் அரட்டை இலவசம்", home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQs)", faqDesc: "கைரேகை சாஸ்திரத்தின் படி, நம் உள்ளங்கை கோடுகள் நம் கடந்த காலம், நிகழ்காலம் மற்றும் எதிர்காலம் பற்றி நிறைய சொல்கின்றன. GitaTalk AI கருவி உங்கள் உள்ளங்கை புகைப்படத்தை ஸ்கேன் செய்து ஆயுள் கோடு, புத்தி கோடு, இதய கோடு மற்றும் விதி கோடு ஆகியவற்றை ஆராய்கிறது.", qTitle: "FAQs", q1: "AI கைரேகை பகுப்பாய்வு சரியானதா?", a1: "ஆம், எங்கள் AI பாரம்பரிய சாமுத்திரிக சாஸ்திர விதிகளைப் பயன்படுத்தி உங்கள் உள்ளங்கையை ஆராய்கிறது. இது வழிகாட்டுதலுக்கான ஒரு நல்ல கருவி.", q2: "கைரேகைகள் மாறுமா?", a2: "ஆம், கர்மம் மற்றும் பரிகாரங்களின் தாக்கத்தால் ஒவ்வொரு 3-6 மாதங்களுக்கும் சிறிய கோடுகள் மாறலாம் என்று சாஸ்திரம் கூறுகிறது.",
      secAboutTitle: "கைரேகை சாஸ்திரம் என்றால் என்ன?", secAbout1: "சாமுத்திரிக சாஸ்திரத்தின் படி, உள்ளங்கை கோடுகளும் மேடுகளும் நம் இயல்பு, பழக்கங்கள் மற்றும் வாழ்க்கையின் திசையைக் காட்டுகின்றன. இது ஒரு தீர்ப்பு அல்ல — உங்களை நீங்களே புரிந்துகொள்ளும் அமைதியான வழி.", secAbout2: "GitaTalk AI கருவி உங்கள் உள்ளங்கை புகைப்படத்தை ஸ்கேன் செய்து முக்கிய கோடுகளைப் படித்து, வேலை, காதல், உடல்நலம் மற்றும் அதிர்ஷ்டம் பற்றி எளிய அறிக்கையைத் தருகிறது.",
      secLinesTitle: "4 முக்கிய கோடுகள் என்ன சொல்கின்றன", lineLifeT: "ஆயுள் கோடு", lineLife: "ஆற்றல், உடல்நலம் மற்றும் வாழ்க்கையின் பொதுவான திசையைக் காட்டுகிறது.", lineHeadT: "புத்தி கோடு", lineHead: "சிந்திக்கும் முறை, முடிவெடுக்கும் பாணி மற்றும் கவனத்துடன் தொடர்புடையது.", lineHeartT: "இதய கோடு", lineHeart: "உணர்வுகள், உறவுகள் மற்றும் இதயம் சார்ந்த விஷயங்களைக் காட்டுகிறது.", lineFateT: "விதி கோடு", lineFate: "வேலையின் திசை மற்றும் வாழ்க்கையில் வரும் பெரிய மாற்றங்களைக் காட்டுகிறது.",
      secHowTitle: "புகைப்படத்தை எப்படி பதிவேற்றுவது", secHow1: "1) உங்கள் பாலினத்தையும் கையையும் தேர்ந்தெடுக்கவும், 2) நல்ல வெளிச்சத்தில் திறந்த உள்ளங்கையின் நேரான புகைப்படத்தை எடுக்கவும் — கோடுகள் தெளிவாகத் தெரிய வேண்டும், 3) புகைப்படத்தைத் தேர்ந்தெடுத்து பகுப்பாய்வு முடியும் வரை காத்திருக்கவும்.", secHow2: "புகைப்படம் மங்கலாக இருந்தால் அல்லது கோடுகள் தெளிவாக இல்லாவிட்டால் கருவி சொல்லும் — மீண்டும் தெளிவான புகைப்படத்துடன் முயற்சிக்கவும். உங்கள் புகைப்படம் பகுப்பாய்வுக்கு மட்டுமே பயன்படுத்தப்படுகிறது.",
      q3: "எந்த கையைக் காட்ட வேண்டும்?", a3: "பொதுவாக ஆண்களுக்கு வலது கை, பெண்களுக்கு இடது கை முதன்மையானது. பக்கத்தில் கையைத் தேர்ந்தெடுக்கும் வசதி உள்ளது — நீங்கள் தேர்ந்தெடுக்கும் கைதான் ஆராயப்படும்.",
      q4: "புகைப்படம் எப்படி இருக்க வேண்டும்?", a4: "உள்ளங்கை முழுமையாகத் திறந்திருக்க வேண்டும், வெளிச்சம் நன்றாக இருக்க வேண்டும், கோடுகள் தெளிவாகத் தெரிய வேண்டும். மங்கலான அல்லது சாய்ந்த புகைப்படத்தில் சரியான பகுப்பாய்வு முடியாது — அப்போது கருவி மீண்டும் முயற்சிக்கச் சொல்லும்.",
      q5: "எத்தனை வாசிப்புகள் இலவசம்?", a5: "முதல் 2 வாசிப்புகள் இலவசம். அதன் பிறகு உங்கள் அறிக்கை பற்றி ஜோதிடரிடம் அரட்டை அடித்து விரிவாகப் பேசலாம் — முதல் அரட்டை இலவசம்.",
      q6: "அறிக்கையில் கவலை தரும் விஷயம் இருந்தால் என்ன செய்வது?", a6: "கோடுகள் வழிகாட்டுதலே, தீர்ப்பு அல்ல. அறிக்கையை அமைதியாகப் படியுங்கள், மனதில் ஏதேனும் கேள்வி இருந்தால் ஜோதிடரிடம் பேசுங்கள் — அவர் உங்கள் நிலையைப் புரிந்துகொண்டு அடுத்த ஒரு சிறிய அடியைச் சொல்வார்.", secInsights: "முக்கிய குறிப்புகள்", secScores: "மதிப்பெண்கள்", secLines: "முக்கிய ரேகைகள்", secMounts: "மேடுகள்", secPhysical: "அமைப்பு", secUpay: "இலவச பரிகாரம்", secMantra: "மந்திரம்", scansLeft: "மீதமுள்ள இலவச ஸ்கேன்கள்", loginWarning: "கைரேகை பார்க்க உள்நுழைக — Google, Email அல்லது Phone OTP மூலம் உள்நுழைக. முதல் 2 வாசிப்புகள் இலவசம்.", reassure: "உங்கள் உள்ளங்கை உங்கள் கதை — எந்த ரேகைகள் தெரிந்தாலும் அவை வழிகாட்டுதலே, தீர்ப்பு அல்ல. ஒவ்வொரு அடியும், அமைதியாக.", worryQuestion: "இன்று உங்களை எது கவலைப்படுத்துகிறது?", worryChip: "உங்கள் கவலை" },
    kn: { title: "ಕರನ್ಯಾಸ ಓದುವಿಕೆ", subtitle: "ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ", free: "ಉಚಿತ", genderTitle: "ನಿಮ್ಮ ಲಿಂಗ", male: "ಪುರುಷ", female: "ಮಹಿಳೆ", other: "ಇತರೆ", handTitle: "ಯಾವ ಕೈ?", left: "ಎಡ", right: "ಬಲ", handDesc: "ಪುರುಷರಿಗೆ ಬಲ ಕೈ, ಮಹಿಳೆಯರಿಗೆ ಎಡ ಕೈ ಪ್ರಧಾನ.", uploadTitle: "ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ", uploadDesc: "ನಿಮ್ಮ ಭವಿಷ್ಯ ತಿಳಿಯಿರಿ", chooseBtn: "ಆಯ್ಕೆಮಾಡಿ", errorTitle: "ದೋಷ", errSize: "10MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.", errType: "JPG, PNG ಮಾತ್ರ.", errNotPalm: "ಸ್ಪಷ್ಟವಾದ ಅಂಗೈ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ.", errNetwork: "ನೆಟ್‌ವರ್ಕ್ ದೋಷ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", complete: "ಪೂರ್ಣಗೊಂಡಿದೆ", tryAnother: "ಇನ್ನೊಂದು ಫೋಟೋ", chatNow: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7", bannerSub: "ಮೊದಲ ಚಾಟ್ ಉಚಿತ", home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", faqTitle: "ಆಗಾಗ್ಗೆ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQs)", faqDesc: "ಹಸ್ತರೇಖಾ ಶಾಸ್ತ್ರದ ಪ್ರಕಾರ, ನಮ್ಮ ಅಂಗೈ ರೇಖೆಗಳು ನಮ್ಮ ಭೂತ, ವರ್ತಮಾನ ಮತ್ತು ಭವಿಷ್ಯದ ಬಗ್ಗೆ ಬಹಳಷ್ಟು ಹೇಳುತ್ತವೆ. GitaTalk AI ಟೂಲ್ ನಿಮ್ಮ ಅಂಗೈ ಫೋಟೋವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಜೀವನ ರೇಖೆ, ಮನಸ್ಸಿನ ರೇಖೆ, ಹೃದಯ ರೇಖೆ ಮತ್ತು ಭಾಗ್ಯ ರೇಖೆಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ.", qTitle: "FAQs", q1: "AI ಹಸ್ತರೇಖೆ ವಿಶ್ಲೇಷಣೆ ನಿಖರವೇ?", a1: "ಹೌದು, ನಮ್ಮ AI ಸಾಂಪ್ರದಾಯಿಕ ಸಾಮುದ್ರಿಕ ಶಾಸ್ತ್ರದ ನಿಯಮಗಳನ್ನು ಬಳಸಿ ನಿಮ್ಮ ಅಂಗೈಯನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ. ಇದು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಉತ್ತಮ ಸಾಧನ.", q2: "ಅಂಗೈ ರೇಖೆಗಳು ಬದಲಾಗಬಹುದೇ?", a2: "ಹೌದು, ಕರ್ಮ ಮತ್ತು ಪರಿಹಾರಗಳ ಪ್ರಭಾವದಿಂದ ಪ್ರತಿ 3-6 ತಿಂಗಳಿಗೊಮ್ಮೆ ಸಣ್ಣ ರೇಖೆಗಳು ಬದಲಾಗಬಹುದು ಎಂದು ಶಾಸ್ತ್ರ ಹೇಳುತ್ತದೆ.",
      secAboutTitle: "ಹಸ್ತರೇಖಾ ಶಾಸ್ತ್ರ ಎಂದರೇನು?", secAbout1: "ಸಾಮುದ್ರಿಕ ಶಾಸ್ತ್ರದ ಪ್ರಕಾರ ಅಂಗೈ ರೇಖೆಗಳು ಮತ್ತು ಪರ್ವತಗಳು ನಮ್ಮ ಸ್ವಭಾವ, ಅಭ್ಯಾಸಗಳು ಮತ್ತು ಜೀವನದ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತವೆ. ಇದು ತೀರ್ಪಲ್ಲ — ನಿಮ್ಮನ್ನು ನೀವೇ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ಶಾಂತ ಮಾರ್ಗ.", secAbout2: "GitaTalk AI ಟೂಲ್ ನಿಮ್ಮ ಅಂಗೈ ಫೋಟೋವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪ್ರಮುಖ ರೇಖೆಗಳನ್ನು ಓದಿ, ವೃತ್ತಿ, ಪ್ರೀತಿ, ಆರೋಗ್ಯ ಮತ್ತು ಅದೃಷ್ಟದ ಬಗ್ಗೆ ಸರಳ ವರದಿಯನ್ನು ನೀಡುತ್ತದೆ.",
      secLinesTitle: "4 ಪ್ರಮುಖ ರೇಖೆಗಳು ಏನು ಹೇಳುತ್ತವೆ", lineLifeT: "ಜೀವನ ರೇಖೆ", lineLife: "ಶಕ್ತಿ, ಆರೋಗ್ಯ ಮತ್ತು ಜೀವನದ ಸಾಮಾನ್ಯ ದಿಕ್ಕನ್ನು ಸೂಚಿಸುತ್ತದೆ.", lineHeadT: "ಮನಸ್ಸಿನ ರೇಖೆ", lineHead: "ಯೋಚಿಸುವ ರೀತಿ, ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವ ಶೈಲಿ ಮತ್ತು ಏಕಾಗ್ರತೆಗೆ ಸಂಬಂಧಿಸಿದೆ.", lineHeartT: "ಹೃದಯ ರೇಖೆ", lineHeart: "ಭಾವನೆಗಳು, ಸಂಬಂಧಗಳು ಮತ್ತು ಹೃದಯಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ವಿಷಯಗಳನ್ನು ತೋರಿಸುತ್ತದೆ.", lineFateT: "ಭಾಗ್ಯ ರೇಖೆ", lineFate: "ವೃತ್ತಿಯ ದಿಕ್ಕು ಮತ್ತು ಜೀವನದಲ್ಲಿ ಬರುವ ದೊಡ್ಡ ಬದಲಾವಣೆಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ.",
      secHowTitle: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದು ಹೇಗೆ", secHow1: "1) ನಿಮ್ಮ ಲಿಂಗ ಮತ್ತು ಕೈ ಆಯ್ಕೆಮಾಡಿ, 2) ಉತ್ತಮ ಬೆಳಕಿನಲ್ಲಿ ತೆರೆದ ಅಂಗೈಯ ನೇರ ಫೋಟೋ ತೆಗೆಯಿರಿ — ರೇಖೆಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಬೇಕು, 3) ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ ವಿಶ್ಲೇಷಣೆ ಮುಗಿಯುವವರೆಗೆ ಕಾಯಿರಿ.", secHow2: "ಫೋಟೋ ಮಸುಕಾಗಿದ್ದರೆ ಅಥವಾ ರೇಖೆಗಳು ಸ್ಪಷ್ಟವಾಗಿಲ್ಲದಿದ್ದರೆ ಟೂಲ್ ಹೇಳುತ್ತದೆ — ಮತ್ತೆ ಸ್ಪಷ್ಟ ಫೋಟೋದೊಂದಿಗೆ ಪ್ರಯತ್ನಿಸಿ. ನಿಮ್ಮ ಫೋಟೋವನ್ನು ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.",
      q3: "ಯಾವ ಕೈ ತೋರಿಸಬೇಕು?", a3: "ಸಾಮಾನ್ಯವಾಗಿ ಪುರುಷರಿಗೆ ಬಲ ಕೈ, ಮಹಿಳೆಯರಿಗೆ ಎಡ ಕೈ ಪ್ರಧಾನ. ಪುಟದಲ್ಲಿ ಕೈ ಆಯ್ಕೆಮಾಡುವ ಆಯ್ಕೆ ಇದೆ — ನೀವು ಆಯ್ಕೆಮಾಡುವ ಕೈಯನ್ನೇ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ.",
      q4: "ಫೋಟೋ ಹೇಗಿರಬೇಕು?", a4: "ಅಂಗೈ ಸಂಪೂರ್ಣವಾಗಿ ತೆರೆದಿರಬೇಕು, ಬೆಳಕು ಚೆನ್ನಾಗಿರಬೇಕು, ರೇಖೆಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣಬೇಕು. ಮಸುಕಾದ ಅಥವಾ ಓರೆಯಾದ ಫೋಟೋದಲ್ಲಿ ಸರಿಯಾದ ವಿಶ್ಲೇಷಣೆ ಆಗುವುದಿಲ್ಲ — ಆಗ ಟೂಲ್ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಹೇಳುತ್ತದೆ.",
      q5: "ಎಷ್ಟು ರೀಡಿಂಗ್‌ಗಳು ಉಚಿತ?", a5: "ಮೊದಲ 2 ರೀಡಿಂಗ್‌ಗಳು ಉಚಿತ. ನಂತರ ನಿಮ್ಮ ವರದಿಯ ಬಗ್ಗೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ ವಿವರವಾಗಿ ಮಾತನಾಡಬಹುದು — ಮೊದಲ ಚಾಟ್ ಉಚಿತ.",
      q6: "ವರದಿಯಲ್ಲಿ ಆತಂಕದ ವಿಷಯ ಇದ್ದರೆ ಏನು ಮಾಡಬೇಕು?", a6: "ರೇಖೆಗಳು ಮಾರ್ಗದರ್ಶನವೇ, ತೀರ್ಪಲ್ಲ. ವರದಿಯನ್ನು ಶಾಂತವಾಗಿ ಓದಿ, ಮನಸ್ಸಿನಲ್ಲಿ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ — ಅವರು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಮುಂದಿನ ಒಂದು ಸಣ್ಣ ಹೆಜ್ಜೆಯನ್ನು ಸೂಚಿಸುತ್ತಾರೆ.", secInsights: "ಮುಖ್ಯ ಅಂಶಗಳು", secScores: "ಅಂಕಗಳು", secLines: "ಪ್ರಮುಖ ರೇಖೆಗಳು", secMounts: "ಪರ್ವತಗಳು", secPhysical: "ವಿಶ್ಲೇಷಣೆ", secUpay: "ಉಚಿತ ಪರಿಹಾರ", secMantra: "ಮಂತ್ರ", scansLeft: "ಉಳಿದ ಉಚಿತ ಸ್ಕ್ಯಾನ್‌ಗಳು", loginWarning: "ಹಸ್ತರೇಖೆ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ — Google, Email ಅಥವಾ Phone OTP ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ. ಮೊದಲ 2 ರೀಡಿಂಗ್‌ಗಳು ಉಚಿತ.", reassure: "ನಿಮ್ಮ ಅಂಗೈ ನಿಮ್ಮ ಕಥೆ — ಯಾವ ರೇಖೆಗಳು ಕಂಡರೂ ಅವು ಮಾರ್ಗದರ್ಶನವೇ, ತೀರ್ಪಲ್ಲ. ಒಂದೊಂದೇ ಹೆಜ್ಜೆ, ಶಾಂತವಾಗಿ.", worryQuestion: "ಇಂದು ನಿಮಗೆ ಯಾವ ವಿಷಯದ ಚಿಂತೆ?", worryChip: "ನಿಮ್ಮ ಚಿಂತೆ" },
    bn: { title: "হস্তরেখা পাঠ", subtitle: "বৈদিক বিশ্লেষণ", free: "ফ্রি", genderTitle: "আপনার লিঙ্গ", male: "পুরুষ", female: "মহিলা", other: "অন্যান্য", handTitle: "কোন হাত?", left: "বাম", right: "ডান", handDesc: "পুরুষের ডান হাত, মহিলার বাম হাত প্রধান।", uploadTitle: "ছবি আপলোড করুন", uploadDesc: "আপনার ভাগ্য জানুন", chooseBtn: "ছবি চয়ন করুন", errorTitle: "ত্রুটি", errSize: "10MB এর কম হতে হবে।", errType: "JPG, PNG শুধুমাত্র।", errNotPalm: "হাতের তালুর পরিষ্কার ছবি আপলোড করুন।", errNetwork: "নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।", complete: "সম্পন্ন", tryAnother: "অন্য ছবি", chatNow: "জ্যোতিষীর সাথে কথা বলুন", bannerTitle: "জ্যোতিষী - 24x7", bannerSub: "প্রথম চ্যাট ফ্রি", home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্ন (FAQs)", faqDesc: "হস্তরেখা শাস্ত্র অনুসারে, আমাদের হাতের তালুর রেখাগুলি আমাদের অতীত, বর্তমান এবং ভবিষ্যৎ সম্পর্কে অনেক কিছু বলে। GitaTalk-এর AI টুল আপনার হাতের তালুর ছবি স্ক্যান করে জীবন রেখা, মস্তিষ্ক রেখা, হৃদয় রেখা এবং ভাগ্য রেখা বিশ্লেষণ করে।", qTitle: "FAQs", q1: "AI হস্তরেখা বিশ্লেষণ কি সঠিক?", a1: "হ্যাঁ, আমাদের AI ঐতিহ্যবাহী সামুদ্রিক শাস্ত্রের নিয়ম ব্যবহার করে আপনার হাতের তালু বিশ্লেষণ করে। এটি নির্দেশনার জন্য একটি ভালো মাধ্যম।", q2: "হাতের রেখা কি বদলাতে পারে?", a2: "হ্যাঁ, কর্ম এবং প্রতিকারের প্রভাবে প্রতি ৩-৬ মাসে হাতের ছোট রেখাগুলি বদলাতে পারে বলে শাস্ত্র বলে।",
      secAboutTitle: "হস্তরেখা শাস্ত্র কী?", secAbout1: "সামুদ্রিক শাস্ত্র অনুসারে হাতের তালুর রেখা ও পর্বত আমাদের স্বভাব, অভ্যাস এবং জীবনের দিক নির্দেশ করে। এটি কোনো রায় নয় — নিজেকে বোঝার একটি শান্ত উপায়।", secAbout2: "GitaTalk-এর AI টুল আপনার হাতের তালুর ছবি স্ক্যান করে প্রধান রেখাগুলি পড়ে এবং ক্যারিয়ার, প্রেম, স্বাস্থ্য ও ভাগ্য সম্পর্কে একটি সহজ রিপোর্ট দেয়।",
      secLinesTitle: "৪টি প্রধান রেখা কী বলে", lineLifeT: "জীবন রেখা", lineLife: "শক্তি, স্বাস্থ্য এবং জীবনের সাধারণ দিক নির্দেশ করে।", lineHeadT: "মস্তিষ্ক রেখা", lineHead: "চিন্তার ধরন, সিদ্ধান্ত নেওয়ার শৈলী এবং মনোযোগের সঙ্গে যুক্ত।", lineHeartT: "হৃদয় রেখা", lineHeart: "আবেগ, সম্পর্ক এবং হৃদয়-সংক্রান্ত বিষয়গুলি দেখায়।", lineFateT: "ভাগ্য রেখা", lineFate: "ক্যারিয়ারের দিক এবং জীবনে আসা বড় পরিবর্তনগুলির দিকে ইঙ্গিত করে।",
      secHowTitle: "ছবি কীভাবে আপলোড করবেন", secHow1: "১) আপনার লিঙ্গ ও হাত বেছে নিন, ২) ভালো আলোয় খোলা হাতের তালুর সোজা ছবি তুলুন — রেখাগুলি পরিষ্কার দেখা যেতে হবে, ৩) ছবি বেছে নিয়ে বিশ্লেষণ শেষ হওয়া পর্যন্ত অপেক্ষা করুন।", secHow2: "ছবি ঝাপসা হলে বা রেখা পরিষ্কার না দেখা গেলে টুল জানিয়ে দেবে — আবার পরিষ্কার ছবি দিয়ে চেষ্টা করুন। আপনার ছবি শুধুমাত্র বিশ্লেষণের জন্যই ব্যবহৃত হয়।",
      q3: "কোন হাত দেখাতে হবে?", a3: "সাধারণত পুরুষের ডান হাত এবং মহিলার বাম হাত প্রধান বলে ধরা হয়। পেজে হাত বেছে নেওয়ার বিকল্প আছে — আপনি যে হাত বাছবেন, সেটিরই বিশ্লেষণ হবে।",
      q4: "ছবি কেমন হওয়া উচিত?", a4: "হাতের তালু পুরোপুরি খোলা থাকবে, আলো ভালো থাকবে, রেখাগুলি পরিষ্কার দেখা যাবে। ঝাপসা বা বাঁকা ছবিতে সঠিক বিশ্লেষণ হয় না — এমন ছবিতে টুল আবার চেষ্টা করতে বলবে।",
      q5: "কটি রিডিং ফ্রি?", a5: "প্রথম ২টি রিডিং ফ্রি। এরপর আপনি চাইলে জ্যোতিষীর সঙ্গে চ্যাট করে আপনার রিপোর্ট নিয়ে বিস্তারিত কথা বলতে পারেন — প্রথম চ্যাট ফ্রি।",
      q6: "রিপোর্টে চিন্তার মতো কিছু থাকলে কী করবেন?", a6: "রেখাগুলি নির্দেশনা, রায় নয়। রিপোর্টটি শান্তভাবে পড়ুন, আর মনে কোনো প্রশ্ন থাকলে জ্যোতিষীর সঙ্গে চ্যাট করুন — তিনি আপনার পরিস্থিতি বুঝে পরের একটি ছোট পদক্ষেপ বলবেন।", secInsights: "মূল ইঙ্গিত", secScores: "স্কোর", secLines: "প্রধান রেখা", secMounts: "পর্বত ও গ্রহ", secPhysical: "বিশ্লেষণ", secUpay: "বিনামূল্যে প্রতিকার", secMantra: "মন্ত্র", scansLeft: "বাকি ফ্রি স্ক্যান", loginWarning: "হস্তরেখা দেখতে লগইন করুন — Google, Email বা Phone OTP দিয়ে লগইন করুন। প্রথম ২টি রিডিং ফ্রি।", reassure: "আপনার হাতের তালু আপনার গল্প — যে রেখাই দেখা যাক তা একটি নির্দেশনা, রায় নয়। এক ধাপ করে, শান্তভাবে।", worryQuestion: "আজ কিসের চিন্তা করছেন?", worryChip: "আপনার চিন্তা" },
    mr: { title: "हस्तरेषा वाचन", subtitle: "वैदिक विश्लेषण", free: "मोफत", genderTitle: "तुमचे लिंग", male: "पुरुष", female: "स्त्री", other: "इतर", handTitle: "कोणता हात?", left: "डावा", right: "उजवा", handDesc: "पुरुषांचा उजवा, स्त्रियांचा डावा हात मुख्य.", uploadTitle: "फोटो अपलोड करा", uploadDesc: "तुमचे भविष्य जाणून घ्या", chooseBtn: "फोटो निवडा", errorTitle: "त्रुटी", errSize: "10MB पेक्षा लहान असावा.", errType: "फक्त JPG, PNG.", errNotPalm: "हाताच्या तळव्याचा स्पष्ट फोटो अपलोड करा.", errNetwork: "नेटवर्क त्रुटी. पुन्हा प्रयत्न करा.", complete: "पूर्ण", tryAnother: "दुसरा फोटो", chatNow: "ज्योतिषाशी बोला", bannerTitle: "ज्योतिषी - 24x7", bannerSub: "पहिली चॅट मोफत", home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", faqTitle: "नेहमी विचारले जाणारे प्रश्न (FAQs)", faqDesc: "हस्तरेषा शास्त्रानुसार, आपल्या हाताच्या तळव्यावरील रेषा आपल्या भूतकाळ, वर्तमान आणि भविष्याबद्दल बरेच काही सांगतात. GitaTalk चे AI टूल तुमच्या तळव्याचा फोटो स्कॅन करून जीवन रेषा, मेंदू रेषा, हृदय रेषा आणि भाग्य रेषा यांचे विश्लेषण करते.", qTitle: "FAQs", q1: "AI हस्तरेषा विश्लेषण बरोबर आहे का?", a1: "होय, आमचे AI पारंपरिक सामुद्रिक शास्त्राच्या नियमांचा वापर करून तुमच्या तळव्याचे विश्लेषण करते. मार्गदर्शनासाठी हे एक चांगले साधन आहे.", q2: "तळव्यावरील रेषा बदलू शकतात का?", a2: "होय, कर्म आणि उपायांच्या प्रभावामुळे दर ३-६ महिन्यांनी हातावरील लहान रेषा बदलू शकतात असे शास्त्र सांगते.",
      secAboutTitle: "हस्तरेषा शास्त्र म्हणजे काय?", secAbout1: "सामुद्रिक शास्त्रानुसार तळव्यावरील रेषा आणि पर्वत आपला स्वभाव, सवयी आणि जीवनाची दिशा दर्शवतात. हा काही निर्णय नाही — स्वतःला समजून घेण्याचा एक शांत मार्ग आहे.", secAbout2: "GitaTalk चे AI टूल तुमच्या तळव्याचा फोटो स्कॅन करून प्रमुख रेषा वाचते आणि करिअर, प्रेम, आरोग्य आणि भाग्य याबद्दल एक सोपा अहवाल देते.",
      secLinesTitle: "४ प्रमुख रेषा काय सांगतात", lineLifeT: "जीवन रेषा", lineLife: "शक्ती, आरोग्य आणि जीवनाची सर्वसाधारण दिशा दर्शवते.", lineHeadT: "मेंदू रेषा", lineHead: "विचार करण्याची पद्धत, निर्णय घेण्याची शैली आणि एकाग्रतेशी संबंधित असते.", lineHeartT: "हृदय रेषा", lineHeart: "भावना, नाती आणि मनाशी संबंधित गोष्टी दर्शवते.", lineFateT: "भाग्य रेषा", lineFate: "करिअरची दिशा आणि जीवनात येणाऱ्या मोठ्या बदलांकडे निर्देश करते.",
      secHowTitle: "फोटो कसा अपलोड करावा", secHow1: "१) तुमचे लिंग आणि हात निवडा, २) चांगल्या प्रकाशात उघड्या तळव्याचा सरळ फोटो घ्या — रेषा स्पष्ट दिसायला हव्यात, ३) फोटो निवडा आणि विश्लेषण पूर्ण होईपर्यंत वाट पहा.", secHow2: "फोटो अंधुक असेल किंवा रेषा स्पष्ट दिसत नसतील तर टूल सांगेल — पुन्हा स्पष्ट फोटोसह प्रयत्न करा. तुमचा फोटो फक्त विश्लेषणासाठीच वापरला जातो.",
      q3: "कोणता हात दाखवावा?", a3: "साधारणपणे पुरुषांचा उजवा आणि स्त्रियांचा डावा हात मुख्य मानला जातो. पेजवर हात निवडण्याचा पर्याय आहे — तुम्ही जो हात निवडाल, त्याचेच विश्लेषण होईल.",
      q4: "फोटो कसा असावा?", a4: "तळवा पूर्णपणे उघडा असावा, प्रकाश चांगला असावा, रेषा स्पष्ट दिसाव्यात. अंधुक किंवा तिरका फोटो असल्यास बरोबर विश्लेषण होत नाही — अशा फोटोवर टूल पुन्हा प्रयत्न करायला सांगेल.",
      q5: "किती वाचने मोफत आहेत?", a5: "पहिली २ वाचने मोफत आहेत. त्यानंतर तुम्ही ज्योतिषाशी चॅट करून तुमच्या अहवालाबद्दल सविस्तर बोलू शकता — पहिली चॅट मोफत आहे.",
      q6: "अहवालात काळजी वाटणारी गोष्ट आली तर काय करावे?", a6: "रेषा मार्गदर्शन आहेत, निर्णय नाही. अहवाल शांतपणे वाचा, आणि मनात काही प्रश्न असेल तर ज्योतिषाशी चॅट करा — ते तुमची परिस्थिती समजून घेऊन पुढचे एक छोटे पाऊल सांगतील.", secInsights: "मुख्य संकेत", secScores: "गुण", secLines: "प्रमुख रेषा", secMounts: "पर्वत आणि ग्रह", secPhysical: "विश्लेषण", secUpay: "मोफत उपाय", secMantra: "मंत्र", scansLeft: "उरलेले मोफत स्कॅन", loginWarning: "हस्तरेषा पाहण्यासाठी लॉगिन करा — Google, Email किंवा Phone OTP ने लॉगिन करा. पहिली २ वाचने मोफत आहेत.", reassure: "तुमची हाताची तळवा तुमची कहाणी आहे — ज्या काही रेषा दिसतील, त्या एक मार्गदर्शन आहेत, निर्णय नाही. एकेक पाऊल, शांतपणे.", worryQuestion: "आज कशाची चिंता आहे?", worryChip: "तुमची चिंता" },
    gu: { title: "હસ્તરેખા વાંચન", subtitle: "વૈદિક વિશ્લેષણ", free: "મફત", genderTitle: "તમારું લિંગ", male: "પુરુષ", female: "સ્ત્રી", other: "અન્ય", handTitle: "કયો હાથ?", left: "ડાબો", right: "જમણો", handDesc: "પુરુષોનો જમણો, સ્ત્રીઓનો ડાબો હાથ મુખ્ય.", uploadTitle: "ફોટો અપલોડ કરો", uploadDesc: "તમારું ભાગ્ય જાણો", chooseBtn: "ફોટો પસંદ કરો", errorTitle: "ભૂલ", errSize: "10MB થી ઓછો હોવો જોઈએ.", errType: "ફક્ત JPG, PNG.", errNotPalm: "હથેળીનો સ્પષ્ટ ફોટો અપલોડ કરો.", errNetwork: "નેટવર્ક ભૂલ. ફરી પ્રયાસ કરો.", complete: "પૂર્ણ", tryAnother: "બીજો ફોટો", chatNow: "જ્યોતિષી સાથે વાત કરો", bannerTitle: "જ્યોતિષી - 24x7", bannerSub: "પ્રથમ ચેટ મફત", home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", faqTitle: "વારંવાર પૂછાતા પ્રશ્નો (FAQs)", faqDesc: "હસ્તરેખા શાસ્ત્ર અનુસાર, આપણી હથેળીની રેખાઓ આપણા ભૂતકાળ, વર્તમાન અને ભવિષ્ય વિશે ઘણું કહે છે. GitaTalk નું AI ટૂલ તમારી હથેળીનો ફોટો સ્કેન કરીને જીવન રેખા, મસ્તિષ્ક રેખા, હૃદય રેખા અને ભાગ્ય રેખાનું વિશ્લેષણ કરે છે.", qTitle: "FAQs", q1: "AI હસ્તરેખા વિશ્લેષણ સાચું છે?", a1: "હા, અમારું AI પરંપરાગત સામુદ્રિક શાસ્ત્રના નિયમોનો ઉપયોગ કરીને તમારી હથેળીનું વિશ્લેષણ કરે છે. માર્ગદર્શન માટે આ એક સારું સાધન છે.", q2: "હથેળીની રેખાઓ બદલાઈ શકે?", a2: "હા, કર્મ અને ઉપાયોની અસરથી દર ૩-૬ મહિને હથેળીની નાની રેખાઓ બદલાઈ શકે છે એમ શાસ્ત્ર કહે છે.",
      secAboutTitle: "હસ્તરેખા શાસ્ત્ર એટલે શું?", secAbout1: "સામુદ્રિક શાસ્ત્ર અનુસાર હથેળીની રેખાઓ અને પર્વતો આપણો સ્વભાવ, ટેવો અને જીવનની દિશા દર્શાવે છે. આ કોઈ નિર્ણય નથી — પોતાને સમજવાની એક શાંત રીત છે.", secAbout2: "GitaTalk નું AI ટૂલ તમારી હથેળીનો ફોટો સ્કેન કરીને મુખ્ય રેખાઓ વાંચે છે અને કારકિર્દી, પ્રેમ, આરોગ્ય અને ભાગ્ય વિશે સરળ રિપોર્ટ આપે છે.",
      secLinesTitle: "૪ મુખ્ય રેખાઓ શું કહે છે", lineLifeT: "જીવન રેખા", lineLife: "શક્તિ, આરોગ્ય અને જીવનની સામાન્ય દિશા દર્શાવે છે.", lineHeadT: "મસ્તિષ્ક રેખા", lineHead: "વિચારવાની રીત, નિર્ણય લેવાની શૈલી અને એકાગ્રતા સાથે સંકળાયેલી છે.", lineHeartT: "હૃદય રેખા", lineHeart: "લાગણીઓ, સંબંધો અને હૃદય સાથે જોડાયેલી બાબતો દર્શાવે છે.", lineFateT: "ભાગ્ય રેખા", lineFate: "કારકિર્દીની દિશા અને જીવનમાં આવતા મોટા ફેરફારો તરફ ઈશારો કરે છે.",
      secHowTitle: "ફોટો કેવી રીતે અપલોડ કરવો", secHow1: "૧) તમારું લિંગ અને હાથ પસંદ કરો, ૨) સારા પ્રકાશમાં ખુલ્લી હથેળીનો સીધો ફોટો લો — રેખાઓ સ્પષ્ટ દેખાવી જોઈએ, ૩) ફોટો પસંદ કરો અને વિશ્લેષણ પૂરું થાય ત્યાં સુધી રાહ જુઓ.", secHow2: "ફોટો ઝાંખો હોય કે રેખાઓ સ્પષ્ટ ન દેખાતી હોય તો ટૂલ જણાવશે — ફરી સ્પષ્ટ ફોટો સાથે પ્રયત્ન કરો. તમારો ફોટો માત્ર વિશ્લેષણ માટે જ વપરાય છે.",
      q3: "કયો હાથ બતાવવો?", a3: "સામાન્ય રીતે પુરુષોનો જમણો અને સ્ત્રીઓનો ડાબો હાથ મુખ્ય માનવામાં આવે છે. પેજ પર હાથ પસંદ કરવાનો વિકલ્પ છે — તમે જે હાથ પસંદ કરશો, તેનું જ વિશ્લેષણ થશે.",
      q4: "ફોટો કેવો હોવો જોઈએ?", a4: "હથેળી સંપૂર્ણ ખુલ્લી હોવી જોઈએ, પ્રકાશ સારો હોવો જોઈએ, રેખાઓ સ્પષ્ટ દેખાવી જોઈએ. ઝાંખા કે વાંકા ફોટા પર સાચું વિશ્લેષણ થતું નથી — આવા ફોટા પર ટૂલ ફરી પ્રયત્ન કરવા કહેશે.",
      q5: "કેટલા રીડિંગ મફત છે?", a5: "પહેલા ૨ રીડિંગ મફત છે. ત્યારબાદ તમે જ્યોતિષી સાથે ચેટ કરીને તમારા રિપોર્ટ વિશે વિગતે વાત કરી શકો છો — પહેલી ચેટ મફત છે.",
      q6: "રિપોર્ટમાં ચિંતા જેવી વાત આવે તો શું કરવું?", a6: "રેખાઓ માર્ગદર્શન છે, નિર્ણય નથી. રિપોર્ટ શાંતિથી વાંચો, અને મનમાં કોઈ પ્રશ્ન હોય તો જ્યોતિષી સાથે ચેટ કરો — તેઓ તમારી પરિસ્થિતિ સમજીને આગળનું એક નાનું પગલું બતાવશે.", secInsights: "મુખ્ય સંકેતો", secScores: "સ્કોર", secLines: "મુખ્ય રેખાઓ", secMounts: "પર્વતો અને ગ્રહો", secPhysical: "વિશ્લેષણ", secUpay: "મફત ઉપાય", secMantra: "મંત્ર", scansLeft: "બાકી મફત સ્કેન", loginWarning: "હસ્તરેખા જોવા માટે લોગિન કરો — Google, Email અથવા Phone OTP થી લોગિન કરો. પહેલી ૨ રીડિંગ મફત છે.", reassure: "તમારી હથેળી તમારી વાર્તા છે — જે રેખાઓ દેખાય તે માર્ગદર્શન છે, નિર્ણય નથી. એક એક પગલું, શાંતિથી.", worryQuestion: "આજે શાની ચિંતા છે?", worryChip: "તમારી ચિંતા" },
    ml: { title: "ഹസ്തരേഖാ ശാസ്ത്രം", subtitle: "വേദ വിശകലനം", free: "സൗജന്യം", genderTitle: "നിങ്ങളുടെ ലിംഗഭേദം", male: "പുരുഷൻ", female: "സ്ത്രീ", other: "മറ്റുള്ളവ", handTitle: "ഏത് കൈ?", left: "ഇടത്", right: "വലത്", handDesc: "പുരുഷന്മാർക്ക് വലത് കൈ, സ്ത്രീകൾക്ക് ഇടത് കൈ പ്രധാനം.", uploadTitle: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", uploadDesc: "നിങ്ങളുടെ വിധി അറിയുക", chooseBtn: "തിരഞ്ഞെടുക്കുക", errorTitle: "പിശക്", errSize: "10MB-ൽ കുറവായിരിക്കണം.", errType: "JPG, PNG മാത്രം.", errNotPalm: "കൈപ്പത്തിയുടെ വ്യക്തമായ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക.", errNetwork: "നെറ്റ്‌വർക്ക് പിശക്. വീണ്ടും ശ്രമിക്കുക.", complete: "പൂർത്തിയായി", tryAnother: "മറ്റൊരു ഫോട്ടോ", chatNow: "ജ്യോതിഷിയുമായി സംസാരിക്കുക", bannerTitle: "ജ്യോതിഷി - 24x7", bannerSub: "ആദ്യ ചാറ്റ് സൗജന്യം", home: "ഹോം", chat: "ചാറ്റ്", daily: "ദിവസേന", profile: "പ്രൊഫൈൽ", faqTitle: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ (FAQs)", faqDesc: "ഹസ്തരേഖാ ശാസ്ത്ര പ്രകാരം, നമ്മുടെ ഉള്ളംകൈയിലെ രേഖകൾ നമ്മുടെ ഭൂതകാലം, വർത്തമാനം, ഭാവി എന്നിവയെക്കുറിച്ച് ഏറെ പറയുന്നു. GitaTalk AI ടൂൾ നിങ്ങളുടെ ഉള്ളംകൈ ഫോട്ടോ സ്കാൻ ചെയ്ത് ജീവിത രേഖ, മസ്തിഷ്ക രേഖ, ഹൃദയ രേഖ, ഭാഗ്യ രേഖ എന്നിവ വിശകലനം ചെയ്യുന്നു.", qTitle: "FAQs", q1: "AI ഹസ്തരേഖാ വിശകലനം കൃത്യമാണോ?", a1: "അതെ, ഞങ്ങളുടെ AI പരമ്പരാഗത സാമുദ്രിക ശാസ്ത്ര നിയമങ്ങൾ ഉപയോഗിച്ച് നിങ്ങളുടെ ഉള്ളംകൈ വിശകലനം ചെയ്യുന്നു. മാർഗ്ഗനിർദ്ദേശത്തിനുള്ള നല്ലൊരു ഉപകരണമാണിത്.", q2: "ഉള്ളംകൈ രേഖകൾ മാറുമോ?", a2: "അതെ, കർമ്മത്തിന്റെയും പരിഹാരങ്ങളുടെയും ഫലമായി ഓരോ 3-6 മാസത്തിലും ചെറിയ രേഖകൾ മാറാമെന്ന് ശാസ്ത്രം പറയുന്നു.",
      secAboutTitle: "ഹസ്തരേഖാ ശാസ്ത്രം എന്നാൽ എന്ത്?", secAbout1: "സാമുദ്രിക ശാസ്ത്ര പ്രകാരം ഉള്ളംകൈ രേഖകളും പർവ്വതങ്ങളും നമ്മുടെ സ്വഭാവം, ശീലങ്ങൾ, ജീവിതത്തിന്റെ ദിശ എന്നിവ സൂചിപ്പിക്കുന്നു. ഇതൊരു വിധിയല്ല — നിങ്ങളെത്തന്നെ മനസ്സിലാക്കാനുള്ള ശാന്തമായ മാർഗമാണ്.", secAbout2: "GitaTalk AI ടൂൾ നിങ്ങളുടെ ഉള്ളംകൈ ഫോട്ടോ സ്കാൻ ചെയ്ത് പ്രധാന രേഖകൾ വായിച്ച് കരിയർ, പ്രേമം, ആരോഗ്യം, ഭാഗ്യം എന്നിവയെക്കുറിച്ച് ലളിതമായ റിപ്പോർട്ട് നൽകുന്നു.",
      secLinesTitle: "4 പ്രധാന രേഖകൾ എന്ത് പറയുന്നു", lineLifeT: "ജീവിത രേഖ", lineLife: "ശക്തി, ആരോഗ്യം, ജീവിതത്തിന്റെ പൊതുവായ ദിശ എന്നിവ സൂചിപ്പിക്കുന്നു.", lineHeadT: "മസ്തിഷ്ക രേഖ", lineHead: "ചിന്താരീതി, തീരുമാനമെടുക്കുന്ന ശൈലി, ഏകാഗ്രത എന്നിവയുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു.", lineHeartT: "ഹൃദയ രേഖ", lineHeart: "വികാരങ്ങൾ, ബന്ധങ്ങൾ, ഹൃദയവുമായി ബന്ധപ്പെട്ട കാര്യങ്ങൾ കാണിക്കുന്നു.", lineFateT: "ഭാഗ്യ രേഖ", lineFate: "കരിയറിന്റെ ദിശയും ജീവിതത്തിൽ വരുന്ന വലിയ മാറ്റങ്ങളും സൂചിപ്പിക്കുന്നു.",
      secHowTitle: "ഫോട്ടോ എങ്ങനെ അപ്‌ലോഡ് ചെയ്യാം", secHow1: "1) നിങ്ങളുടെ ലിംഗവും കൈയും തിരഞ്ഞെടുക്കുക, 2) നല്ല വെളിച്ചത്തിൽ തുറന്ന ഉള്ളംകൈയുടെ നേരായ ഫോട്ടോ എടുക്കുക — രേഖകൾ വ്യക്തമായി കാണണം, 3) ഫോട്ടോ തിരഞ്ഞെടുത്ത് വിശകലനം പൂർത്തിയാകുന്നതുവരെ കാത്തിരിക്കുക.", secHow2: "ഫോട്ടോ മങ്ങിയതാണെങ്കിൽ അല്ലെങ്കിൽ രേഖകൾ വ്യക്തമല്ലെങ്കിൽ ടൂൾ അറിയിക്കും — വീണ്ടും വ്യക്തമായ ഫോട്ടോയുമായി ശ്രമിക്കുക. നിങ്ങളുടെ ഫോട്ടോ വിശകലനത്തിന് മാത്രമേ ഉപയോഗിക്കൂ.",
      q3: "ഏത് കൈ കാണിക്കണം?", a3: "സാധാരണയായി പുരുഷന്മാർക്ക് വലത് കൈയും സ്ത്രീകൾക്ക് ഇടത് കൈയുമാണ് പ്രധാനം. പേജിൽ കൈ തിരഞ്ഞെടുക്കാൻ അവസരമുണ്ട് — നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന കൈയാണ് വിശകലനം ചെയ്യുക.",
      q4: "ഫോട്ടോ എങ്ങനെയായിരിക്കണം?", a4: "ഉള്ളംകൈ പൂർണ്ണമായും തുറന്നിരിക്കണം, വെളിച്ചം നന്നായിരിക്കണം, രേഖകൾ വ്യക്തമായി കാണണം. മങ്ങിയ അല്ലെങ്കിൽ ചരിഞ്ഞ ഫോട്ടോയിൽ ശരിയായ വിശകലനം നടക്കില്ല — അപ്പോൾ ടൂൾ വീണ്ടും ശ്രമിക്കാൻ പറയും.",
      q5: "എത്ര റീഡിങ്ങുകൾ സൗജന്യമാണ്?", a5: "ആദ്യ 2 റീഡിങ്ങുകൾ സൗജന്യമാണ്. അതിന് ശേഷം നിങ്ങളുടെ റിപ്പോർട്ടിനെക്കുറിച്ച് ജ്യോതിഷിയുമായി ചാറ്റ് ചെയ്ത് വിശദമായി സംസാരിക്കാം — ആദ്യ ചാറ്റ് സൗജന്യമാണ്.",
      q6: "റിപ്പോർട്ടിൽ ആശങ്കയുണ്ടാക്കുന്ന കാര്യം ഉണ്ടെങ്കിൽ എന്ത് ചെയ്യണം?", a6: "രേഖകൾ മാർഗ്ഗനിർദ്ദേശമാണ്, വിധിയല്ല. റിപ്പോർട്ട് ശാന്തമായി വായിക്കുക, മനസ്സിൽ എന്തെങ്കിലും ചോദ്യമുണ്ടെങ്കിൽ ജ്യോതിഷിയുമായി ചാറ്റ് ചെയ്യുക — അവർ നിങ്ങളുടെ സാഹചര്യം മനസ്സിലാക്കി അടുത്ത ഒരു ചെറിയ ചുവട് പറഞ്ഞുതരും.", secInsights: "പ്രധാന സൂചനകൾ", secScores: "സ്കോറുകൾ", secLines: "പ്രധാന രേഖകൾ", secMounts: "പർവ്വതങ്ങൾ", secPhysical: "വിശകലനം", secUpay: "സൗജന്യ പരിഹാരം", secMantra: "മന്ത്രം", scansLeft: "ബാക്കിയുള്ള സൗജന്യ സ്കാനുകൾ", loginWarning: "ഹസ്തരേഖ കാണാൻ ലോഗിൻ ചെയ്യുക — Google, Email അല്ലെങ്കിൽ Phone OTP ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക. ആദ്യ 2 റീഡിങ്ങുകൾ സൗജന്യമാണ്.", reassure: "നിങ്ങളുടെ ഉള്ളംകൈ നിങ്ങളുടെ കഥയാണ് — ഏത് രേഖകൾ കണ്ടാലും അത് മാർഗ്ഗനിർദ്ദേശമാണ്, വിധിയല്ല. ഓരോ ചുവടും ശാന്തമായി.", worryQuestion: "ഇന്ന് എന്തിനെക്കുറിച്ചാണ് ആശങ്ക?", worryChip: "നിങ്ങളുടെ ആശങ്ക" },
  };
  return ui[lang]?.[key] || ui["hinglish"][key] || key;
};

export default function PalmistryPage({ hideFooter = false }: { hideFooter?: boolean } = {}) {
  const router = useRouter();
  // FIX (2026-12-03): Providers Ctx has only `lang` — there is no
  // `language` field, so `const { language } = useApp()` was always
  // undefined and the page was stuck on Hinglish even when English was
  // selected. `lang` is the real field.
  const { lang: language, me, theme } = useApp();
  const lang = language || "hinglish";
  const isGuest = me?.user?.isGuest ?? true;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Theme — same tokens as the rest of the site (dark #0A0F19 / #151d2c,
  // light #FEF8EF / white, orange #ff6b00). Before this the page was
  // hardcoded light, so it looked like a different app in dark mode.
  const isDark = theme === "dark";
  const pageClass = isDark ? "bg-[#0A0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "bg-[#151d2c] border-slate-800" : "bg-white border-orange-100";
  const muted = isDark ? "text-slate-400" : "text-gray-500";
  const body = isDark ? "text-slate-300" : "text-gray-600";
  const body2 = isDark ? "text-slate-300" : "text-gray-700";
  const heading = isDark ? "text-white" : "text-gray-900";
  const subheading = isDark ? "text-slate-200" : "text-gray-800";
  const divider = isDark ? "border-slate-800" : "border-orange-100";
  const faint = isDark ? "text-slate-500" : "text-gray-400";
  const chipOff = isDark ? "bg-[#0A0F19] border-slate-700 text-slate-200 hover:border-[#FF6B00]" : "bg-orange-50 border-orange-200 text-gray-800 hover:border-[#FF6B00]";
  const errorBox = isDark ? "bg-rose-500/10 border-rose-500/40 text-rose-300" : "bg-red-50 border-red-200 text-red-600";
  const warnBox = isDark ? "bg-amber-500/10 border-amber-500/40 text-amber-300" : "bg-amber-50 border-amber-300 text-gray-700";
  const loadingBox = isDark ? "bg-[#151d2c] border-slate-800" : "bg-orange-50 border-orange-200";
  const ghostBtn = isDark ? "border-slate-700 text-slate-200 hover:bg-slate-800" : "border-gray-300 text-gray-700 hover:bg-gray-100";
  const tintBox = isDark ? "bg-[#0A0F19] border-slate-800" : "bg-orange-50 border-orange-100";
  const rowBg = isDark ? "bg-[#0A0F19]" : "bg-orange-50";
  const backBtn = isDark ? "bg-slate-800 hover:bg-slate-700 text-[#ff8a00]" : "bg-orange-50 hover:bg-orange-100 text-[#ff6b00]";
  const navClass = isDark ? "bg-[#0A0F19] border-slate-800 text-slate-400" : "bg-white border-orange-100 text-gray-500";

  const [gender, setGender] = useState<"male" | "female" | "other">("male");
  const [hand, setHand] = useState<"left" | "right">("right");
  const [worry, setWorry] = useState<KundliWorryId | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [palmData, setPalmData] = useState<PalmApiResult | null>(null);
  const [scansLeft, setScansLeft] = useState<number | null>(null);

  // Restore saved gender/hand/worry (e.g. after login), and show the
  // SERVER's free-scan count before the first upload — never a
  // localStorage guess.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PALM_STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { gender?: string; hand?: string };
        if (parsed.gender === "male" || parsed.gender === "female" || parsed.gender === "other") setGender(parsed.gender);
        if (parsed.hand === "left" || parsed.hand === "right") setHand(parsed.hand);
      }
      const savedWorry = sessionStorage.getItem(PALM_WORRY_KEY);
      if (savedWorry && (KUNDLI_WORRY_IDS as string[]).includes(savedWorry)) {
        setWorry(savedWorry as KundliWorryId);
      }
    } catch {
      // ignore
    }
    fetch("/api/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const left = (data as any)?.user?.freeLeft?.palmistry;
        if (typeof left === "number") setScansLeft(left);
      })
      .catch(() => {});
  }, []);

  // Guest login redirect — saves gender/hand/worry first (Matching
  // pattern), so nothing is lost when they come back from login.
  const saveState = () => {
    try {
      sessionStorage.setItem(PALM_STATE_KEY, JSON.stringify({ gender, hand }));
      if (worry) sessionStorage.setItem(PALM_WORRY_KEY, worry);
      else sessionStorage.removeItem(PALM_WORRY_KEY);
    } catch {
      // ignore
    }
  };

  const goLogin = () => {
    saveState();
    router.push("/login?redirect=/palmistry");
  };

  const setWorryAndSave = (w: KundliWorryId) => {
    setWorry(w);
    try {
      sessionStorage.setItem(PALM_WORRY_KEY, w);
    } catch {
      // ignore
    }
  };

  const handleGenderChange = (val: "male" | "female" | "other") => {
    setGender(val);
    if (val === "female") setHand("left");
    else setHand("right");
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setPalmData(null);

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError(getUIText(lang, "errType"));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError(getUIText(lang, "errSize"));
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    await analyzePalm(file);
  };

  // ✅ Fixed: Connects to actual `/api/palm` with `FormData` & handles real response/errors
  const analyzePalm = async (file: File) => {
    setLoading(true);
    setStepIdx(0);

    const interval = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % 4);
    }, 1500);

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("gender", gender);
      formData.append("hand", hand);
      formData.append("language", lang);

      const res = await fetch("/api/palm", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));
      clearInterval(interval);

      // 401: Guest / Login required — save state, then login.
      if (res.status === 401 || data?.code === "LOGIN_REQUIRED") {
        goLogin();
        return;
      }

      // 402: Free limit exhausted / Insufficient wallet balance —
      // go to the wallet recharge page (Matching pattern), not a modal.
      if (res.status === 402 || data?.limitReached || data?.code === "INSUFFICIENT_BALANCE") {
        router.push("/wallet?reason=palmistry_limit");
        return;
      }

      // 422: Invalid / non-palm image
      if (res.status === 422 || data?.code === "INVALID_IMAGE") {
        setError(data?.error || data?.message || getUIText(lang, "errNotPalm"));
        setLoading(false);
        return;
      }

      // 500 or other API errors
      if (!res.ok || !data?.success || !data?.result) {
        setError(data?.error || data?.message || getUIText(lang, "errNetwork"));
        setLoading(false);
        return;
      }

      setPalmData(data.result as PalmApiResult);
      if (typeof data.scansLeft === "number") {
        setScansLeft(data.scansLeft);
      }
    } catch {
      clearInterval(interval);
      setError(getUIText(lang, "errNetwork"));
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setPalmData(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const loadingSteps = getLoadingSteps(lang);

  // 🔥 Chat handoff (lib/chat-context.ts): the palm-reading result goes
  // to Gita ji's chat as an editable draft in the user's language.
  // Never auto-sent.
  const handleChatNow = () => {
    if (!palmData) return;
    const summaryText = buildChatSummary(
      "palmistry",
      {
        hand: getUIText(lang, hand),
        gender: getUIText(lang, gender),
        scores: {
          career: palmData.scores?.career,
          love: palmData.scores?.love,
          health: palmData.scores?.health,
          luck: palmData.scores?.luck,
        },
        lines: {
          life: palmData.lines?.life,
          head: palmData.lines?.head,
          heart: palmData.lines?.heart,
          fate: palmData.lines?.fate,
        },
        freeUpay: palmData.freeUpay,
        // Worry goes first in the chat draft — the user's worry is the
        // context, the reading comes after.
        worry: worry ? kundliWorryLabel(worry, lang) : undefined,
      },
      lang,
    );
    if (summaryText) saveChatContext("palmistry", summaryText, lang);
    router.push(chatRouteForTool("palmistry"));
  };

  return (
    <div className={`min-h-screen w-full ${pageClass} flex flex-col pb-32`}>
      <SiteHeader />
      {/* FULL-WIDTH MAIN CONTAINER */}
      <main className="w-full px-3 sm:px-5 pt-3 space-y-3.5">
        {/* Language chooser — on the page itself (SANNI 2026-12-05): one tap,
            no trip to Settings/Profile. Same global language as Settings, so
            the choice persists site-wide. Always visible (it never disappears
            after choosing); the only no-chooser screen is the Kundli result. */}
        <div className="flex justify-end">
          <LanguageChooser />
        </div>

        {/* TOP HEADER CARD */}
        <div className={`w-full ${cardClass} border rounded-2xl px-4 py-3.5 flex items-center justify-between shadow-md`}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              aria-label="Go Back"
              className={`w-9 h-9 rounded-full ${backBtn} flex items-center justify-center transition`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-wider text-[#ff6b00] uppercase leading-tight">
                {getUIText(lang, "title")}
              </h1>
              <p className={`text-xs ${muted}`}>{getUIText(lang, "subtitle")}</p>
            </div>
          </div>

          {/* Brand-Compatible Gold FREE Badge */}
          <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            {scansLeft !== null ? `${scansLeft} ${getUIText(lang, "free")}` : getUIText(lang, "free")}
          </span>
        </div>

        {/* MAIN SELECTION & UPLOAD CARD */}
        <div className={`w-full ${cardClass} border rounded-2xl p-4 sm:p-6 space-y-5 shadow-lg`}>
          {/* Worry picker — before the form, persists after login */}
          <div className="w-full space-y-2">
            <label className={`block text-[11px] font-semibold tracking-wider ${muted} uppercase`}>
              {getUIText(lang, "worryQuestion")}
            </label>
            <div className="flex flex-wrap gap-2">
              {KUNDLI_WORRY_IDS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWorryAndSave(w)}
                  aria-pressed={worry === w}
                  className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition ${
                    worry === w
                      ? "bg-[#FF6B00] border-[#FF6B00] text-white"
                      : chipOff
                  }`}
                >
                  {kundliWorryLabel(w, lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Warm login warning for guests — BEFORE the upload button */}
          {isGuest && !palmData && (
            <div className={`w-full ${warnBox} border rounded-xl px-4 py-3 space-y-2`}>
              <p className="text-xs sm:text-sm leading-relaxed">
                {getUIText(lang, "loginWarning")}
              </p>
              <button
                type="button"
                onClick={goLogin}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] text-white text-xs font-bold"
              >
                Login
              </button>
            </div>
          )}

          {/* Gender Selection */}
          <div className="w-full space-y-2">
            <label className={`block text-[11px] font-semibold tracking-wider ${muted} uppercase`}>
              {getUIText(lang, "genderTitle")}
            </label>
            <div className="grid grid-cols-3 gap-2.5 w-full">
              {(["male", "female", "other"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleGenderChange(item)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium border transition ${
                    gender === item
                      ? "bg-[#FF6B00] border-[#FF6B00] text-white"
                      : chipOff
                  }`}
                >
                  {getUIText(lang, item)}
                </button>
              ))}
            </div>
          </div>

          {/* Hand Selection */}
          <div className="w-full space-y-2">
            <label className={`block text-[11px] font-semibold tracking-wider ${muted} uppercase`}>
              {getUIText(lang, "handTitle")}
            </label>
            <div className="grid grid-cols-2 gap-2.5 w-full">
              {(["left", "right"] as const).map((side) => (
                <button
                  key={side}
                  type="button"
                  onClick={() => setHand(side)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium border transition ${
                    hand === side
                      ? "bg-[#FF6B00] border-[#FF6B00] text-white"
                      : chipOff
                  }`}
                >
                  {getUIText(lang, side)}
                </button>
              ))}
            </div>
            <p className={`text-[11px] ${muted} pt-0.5`}>
              {getUIText(lang, "handDesc")}
            </p>
          </div>

          {/* Divider */}
          <div className={`w-full border-t ${divider}`} />

          {/* Upload / Preview / Analysis Area */}
          {!imagePreview ? (
            <div className="w-full pt-3 pb-2 flex flex-col items-center text-center space-y-4">
              {/* Champagne Gold Circle Palm Icon */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#ff8a00] to-[#ff6b00] flex items-center justify-center shadow-[0_0_24px_rgba(255,107,0,0.3)]">
                <Hand className="w-8 h-8 text-white" />
              </div>

              <div className="space-y-1">
                <h2 className={`text-base sm:text-lg font-bold ${heading}`}>
                  {getUIText(lang, "uploadTitle")}
                </h2>
                <p className={`text-xs sm:text-sm ${muted}`}>
                  {getUIText(lang, "uploadDesc")}
                </p>
              </div>

              {error && (
                <div className={`w-full ${errorBox} border rounded-xl px-4 py-3 flex items-center gap-2.5 text-left text-xs`}>
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Option B Primary CTA: Gold Background + Dark Navy Text */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] hover:from-[#FF8A00] hover:to-[#FF6B00] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,107,0,0.25)] transition active:scale-[0.99]"
              >
                <Upload className="w-4 h-4" />
                <span>{getUIText(lang, "chooseBtn")}</span>
              </button>
            </div>
          ) : (
            <div className="w-full space-y-4">
              {/* Photo preview — light card like Face Reading, so a dark palm photo stays clearly visible (dark frame made it blend in). Whole palm stays visible: object-contain, not cover. */}
              <div className="relative w-full max-w-md mx-auto h-80 rounded-2xl overflow-hidden bg-[#F4EAD7] border border-[#E4B15A]/50 shadow-md">
                <img
                  src={imagePreview}
                  alt="Uploaded Palm"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={resetAll}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {loading && (
                <div className={`w-full ${loadingBox} border rounded-xl p-5 flex flex-col items-center text-center space-y-3`}>
                  <Sparkles className="w-7 h-7 text-[#ff6b00] animate-spin" />
                  <p className="text-sm font-medium text-[#ff6b00]">
                    {loadingSteps[stepIdx]}
                  </p>
                </div>
              )}

              {error && !loading && (
                <div className={`w-full ${errorBox} border rounded-xl p-4 space-y-3`}>
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={resetAll}
                    className={`w-full py-2.5 rounded-lg border ${ghostBtn} text-xs font-semibold`}
                  >
                    {getUIText(lang, "tryAnother")}
                  </button>
                </div>
              )}

              {/* ✅ REAL BACKEND RESULT MAPPING */}
              {palmData && !loading && (
                <div className="w-full space-y-3.5">
                  {/* Reassurance first — before any score or line */}
                  <div className="w-full bg-[#ff6b00]/5 border border-[#ff6b00]/20 rounded-xl p-4">
                    <p className={`text-xs sm:text-sm ${body2} leading-relaxed`}>
                      {getUIText(lang, "reassure")}
                    </p>
                    {worry && (
                      <span className="inline-block mt-2 text-[11px] px-3 py-1 rounded-full bg-[#FF6B00]/10 text-[#ff6b00] font-bold">
                        {getUIText(lang, "worryChip")}: {kundliWorryLabel(worry, lang)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                    <div className="flex items-center gap-2 text-[#ff6b00]">
                      <CheckCircle className="w-4 h-4" />
                      <span>{getUIText(lang, "complete")}</span>
                    </div>
                    {scansLeft !== null && (
                      <span className={`text-[11px] ${muted}`}>
                        {getUIText(lang, "scansLeft")}: {scansLeft}
                      </span>
                    )}
                  </div>

                  {/* 1. Life Scores */}
                  {palmData.scores && Object.keys(palmData.scores).length > 0 && (
                    <div className={`w-full ${cardClass} border rounded-xl p-4 space-y-2.5`}>
                      <h3 className="text-sm font-bold text-[#ff6b00]">
                        {getUIText(lang, "secScores")}
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {Object.entries(palmData.scores).map(([key, val]) => (
                          <div
                            key={key}
                            className={`${tintBox} border rounded-lg p-2.5 text-center`}
                          >
                            <p className={`text-[11px] uppercase ${muted}`}>{key}</p>
                            <p className="text-sm font-bold text-[#ff6b00] mt-0.5">{String(val)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2. Warm Insights */}
                  {Array.isArray(palmData.barnumLines) && palmData.barnumLines.length > 0 && (
                    <div className="w-full bg-[#ff6b00]/5 border border-[#ff6b00]/20 rounded-xl p-4 space-y-2">
                      <h3 className="text-sm font-bold text-[#ff6b00]">
                        {getUIText(lang, "secInsights")}
                      </h3>
                      <ul className={`space-y-1.5 text-xs sm:text-sm ${body2}`}>
                        {palmData.barnumLines.map((line, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#ff6b00] mt-0.5">✦</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* 3. Major Lines (Life, Head, Heart, Fate) */}
                  {palmData.lines && Object.keys(palmData.lines).length > 0 && (
                    <div className={`w-full ${cardClass} border rounded-xl p-4 space-y-3`}>
                      <h3 className="text-sm font-bold text-[#ff6b00]">
                        {getUIText(lang, "secLines")}
                      </h3>
                      <div className="space-y-2.5">
                        {Object.entries(palmData.lines).map(([lineName, desc]) => (
                          <div key={lineName} className={`${rowBg} rounded-lg p-3 space-y-1`}>
                            <p className="text-xs font-bold uppercase text-[#ff6b00]">{lineName}</p>
                            <p className={`text-xs sm:text-sm ${body2} leading-relaxed`}>{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. Planetary Mounts */}
                  {palmData.mounts && Object.keys(palmData.mounts).length > 0 && (
                    <div className={`w-full ${cardClass} border rounded-xl p-4 space-y-3`}>
                      <h3 className="text-sm font-bold text-[#ff6b00]">
                        {getUIText(lang, "secMounts")}
                      </h3>
                      <div className="space-y-2.5">
                        {Object.entries(palmData.mounts).map(([mountName, desc]) => (
                          <div key={mountName} className={`${rowBg} rounded-lg p-3 space-y-1`}>
                            <p className="text-xs font-bold uppercase text-[#ff6b00]">{mountName}</p>
                            <p className={`text-xs sm:text-sm ${body2} leading-relaxed`}>{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5. Physical / Hand Structure */}
                  {palmData.physical && (
                    <div className={`w-full ${cardClass} border rounded-xl p-4 space-y-1.5`}>
                      <h3 className="text-sm font-bold text-[#ff6b00]">
                        {getUIText(lang, "secPhysical")}
                      </h3>
                      <p className={`text-xs sm:text-sm ${body2} leading-relaxed`}>
                        {palmData.physical}
                      </p>
                    </div>
                  )}

                  {/* 6. Free Vedic Upay & Mantra */}
                  {(palmData.freeUpay || palmData.mantra) && (
                    <div className="w-full bg-[#ff6b00]/5 border border-[#ff6b00]/20 rounded-xl p-4 space-y-3">
                      {palmData.freeUpay && (
                        <div className="space-y-1">
                          <h3 className="text-sm font-bold text-[#ff6b00] flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4" />
                            <span>{getUIText(lang, "secUpay")}</span>
                          </h3>
                          <p className={`text-xs sm:text-sm ${body2} leading-relaxed`}>
                            {palmData.freeUpay}
                          </p>
                        </div>
                      )}
                      {palmData.mantra && (
                        <div className={`${cardClass} border rounded-lg p-3 space-y-1`}>
                          <p className={`text-[11px] font-semibold uppercase ${muted}`}>
                            {getUIText(lang, "secMantra")}
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-[#ff6b00]">
                            {palmData.mantra}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 7. Suspense Hook */}
                  {palmData.suspenseHook && (
                    <div className={`w-full ${warnBox} border rounded-xl p-3.5 text-xs sm:text-sm`}>
                      {palmData.suspenseHook}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={resetAll}
                      className={`w-full py-3 rounded-xl border ${ghostBtn} text-xs sm:text-sm font-semibold`}
                    >
                      {getUIText(lang, "tryAnother")}
                    </button>
                    <button
                      type="button"
                      onClick={handleChatNow}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{getUIText(lang, "chatNow")}</span>
                    </button>
                  </div>
                  <ShareResultCard
                    title={getUIText(lang, "title")}
                    highlight={
                      palmData.scores
                        ? Object.entries(palmData.scores)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(" • ")
                        : getUIText(lang, "title")
                    }
                    lang={lang}
                  />
                  <CheckAnotherTool current="palmistry" lang={lang} />
                  {/* Review prompt (2026-12-05): halka link, result ke neeche — koi popup nahi. */}
                  <ReviewPrompt tool="palmistry" lang={lang} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* FULL-WIDTH SEO & FAQ CARD */}
        <section className={`w-full ${cardClass} border rounded-2xl p-4 sm:p-6 space-y-4 shadow-md`}>
          <h2 className={`text-sm sm:text-base font-bold ${heading}`}>
            {getUIText(lang, "faqTitle")}
          </h2>
          <p className={`text-xs sm:text-sm ${body} leading-relaxed`}>
            {getUIText(lang, "faqDesc")}
          </p>
          {/* NEW: Hastrekha kya hai */}
          <div className="space-y-2 pt-1">
            <h3 className="text-xs sm:text-sm font-bold text-[#ff6b00]">
              {getUIText(lang, "secAboutTitle")}
            </h3>
            <p className={`text-xs sm:text-sm ${body} leading-relaxed`}>
              {getUIText(lang, "secAbout1")}
            </p>
            <p className={`text-xs sm:text-sm ${body} leading-relaxed`}>
              {getUIText(lang, "secAbout2")}
            </p>
          </div>

          {/* NEW: 4 pramukh rekhaayein */}
          <div className="space-y-2 pt-1">
            <h3 className="text-xs sm:text-sm font-bold text-[#ff6b00]">
              {getUIText(lang, "secLinesTitle")}
            </h3>
            <div className="space-y-1.5">
              <p className={`text-xs sm:text-sm ${body} leading-relaxed`}><span className={`font-semibold ${subheading}`}>{getUIText(lang, "lineLifeT")}: </span>{getUIText(lang, "lineLife")}</p>
              <p className={`text-xs sm:text-sm ${body} leading-relaxed`}><span className={`font-semibold ${subheading}`}>{getUIText(lang, "lineHeadT")}: </span>{getUIText(lang, "lineHead")}</p>
              <p className={`text-xs sm:text-sm ${body} leading-relaxed`}><span className={`font-semibold ${subheading}`}>{getUIText(lang, "lineHeartT")}: </span>{getUIText(lang, "lineHeart")}</p>
              <p className={`text-xs sm:text-sm ${body} leading-relaxed`}><span className={`font-semibold ${subheading}`}>{getUIText(lang, "lineFateT")}: </span>{getUIText(lang, "lineFate")}</p>
            </div>
          </div>

          {/* NEW: Photo kaise upload karein */}
          <div className="space-y-2 pt-1">
            <h3 className="text-xs sm:text-sm font-bold text-[#ff6b00]">
              {getUIText(lang, "secHowTitle")}
            </h3>
            <p className={`text-xs sm:text-sm ${body} leading-relaxed`}>
              {getUIText(lang, "secHow1")}
            </p>
            <p className={`text-xs sm:text-sm ${body} leading-relaxed`}>
              {getUIText(lang, "secHow2")}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <h3 className="text-xs sm:text-sm font-bold text-[#ff6b00]">
              {getUIText(lang, "qTitle")}
            </h3>

            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q1")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a1")}
              </p>
            </div>

            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q2")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a2")}
              </p>
            </div>
            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q3")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a3")}
              </p>
            </div>

            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q4")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a4")}
              </p>
            </div>

            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q5")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a5")}
              </p>
            </div>

            <div className="space-y-1">
              <p className={`text-xs sm:text-sm font-semibold ${subheading}`}>
                Q: {getUIText(lang, "q6")}
              </p>
              <p className={`text-xs sm:text-sm ${muted} leading-relaxed`}>
                A: {getUIText(lang, "a6")}
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER LINKS */}
        {!hideFooter && (
          <footer className={`w-full pt-3 pb-4 text-center space-y-2 text-[11px] ${muted}`}>
            <div className={`flex items-center justify-center gap-4 ${body2} font-medium`}>
              <Link href={`/${lang}/privacy-policy`} className="hover:text-[#ff6b00]">
                Privacy Policy
              </Link>
              <Link href={`/${lang}/terms`} className="hover:text-[#ff6b00]">
                Terms &amp; Refund Policy
              </Link>
              <Link href={`/${lang}/contact`} className="hover:text-[#ff6b00]">
                Contact Us
              </Link>
            </div>
            <p>© 2026 GitaTalk (gitatalk.in). All rights reserved.</p>
            <p className={`text-[10px] ${faint}`}>
              Astrology is for guidance purposes only, not a substitute for professional advice.
            </p>
          </footer>
        )}
      </main>

      {/* BOTTOM STICKY ASTROLOGER BANNER (Deep Burgundy / Night Indigo + Gold Glow) */}
      <div className="fixed bottom-14 left-0 right-0 z-40 w-full">
        <Link
          href={`/${lang}/chat`}
          className="w-full bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-4 py-2.5 flex items-center justify-between border-t border-white/30 shadow-[0_-4px_18px_rgba(255,107,0,0.15)]"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 border border-white/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">
                {getUIText(lang, "bannerTitle")}
              </p>
              <p className="text-[11px] text-white/80 leading-tight">
                {getUIText(lang, "bannerSub")}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white text-[#ff6b00] border border-white/60 text-[10px] font-extrabold uppercase shrink-0">
            FREE
          </span>
        </Link>

      </div>
      <SiteBottomNav />

    </div>
  );
}
