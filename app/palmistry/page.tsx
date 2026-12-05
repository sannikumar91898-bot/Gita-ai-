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
import LanguageChooser from "../../components/LanguageChooser";
import {
  buildChatSummary,
  saveChatContext,
  CHAT_GITA_ROUTE,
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
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो का स्कैन करके जीवन रेखा, मस्तिष्क रेखा, हृदय रेखा और भाग्य रेखा का सटीक विश्लेषण करता है।",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सही है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों का उपयोग करके आपकी हथेली का विश्लेषण करता है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      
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
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो को स्कैन करके जीवन रेखा (Life Line), मस्तिष्क रेखा (Head Line), हृदय रेखा (Heart Line) और भाग्य रेखा (Fate Line) का सटीक विश्लेषण करता है। साथ ही आपके करियर, प्यार, स्वास्थ्य और भाग्य के बारे में एक मुफ्त रिपोर्ट देता है।",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सटीक है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों और आधुनिक विज़न मॉडल का उपयोग करके आपकी हथेली का विश्लेषण करता है। यह मार्गदर्शन के लिए एक बहुत ही सटीक टूल है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, हस्तरेखा शास्त्र कहता है कि कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      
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
      
      secInsights: "Key Highlights", secScores: "Life Scores", secLines: "Major Palm Lines", secMounts: "Planetary Mounts",
      secPhysical: "Palm Structure & Nature", secUpay: "Free Vedic Remedy", secMantra: "Recommended Mantra", scansLeft: "Free Scans Left", reassure: "Your palm is your story — whatever the lines show, they are guidance, not a verdict. One calm step at a time.", loginWarning: "Login to read your palm — with Google, Email or Phone OTP. Your first 2 readings are FREE.", worryQuestion: "What is worrying you today?", oneNextStep: "One next step", worryChip: "Your worry",
    },
    te: { title: "హస్త రేఖా పఠనం", subtitle: "వేద విశ్లేషణ", free: "ఉచితం", genderTitle: "మీ లింగం", male: "పురుషుడు", female: "స్త్రీ", other: "ఇతర", handTitle: "ఏ చేయి?", left: "ఎడమ", right: "కుడి", handDesc: "సాధారణంగా పురుషులకు కుడి చేయి, మహిళలకు ఎడమ చేయి ప్రధానం.", uploadTitle: "ఫోటో అప్లోడ్ చేయండి", uploadDesc: "మీ విధిని తెలుసుకోండి", chooseBtn: "ఫోటో ఎంచుకోండి", errorTitle: "లోపం", errSize: "10MB కంటే తక్కువ ఉండాలి.", errType: "JPG, PNG లేదా WEBP మాత్రమే.", errNotPalm: "అరచేయి స్పష్టమైన ఫోటో అప్‌లోడ్ చేయండి.", errNetwork: "నెట్‌వర్క్ లోపం. మళ్లీ ప్రయత్నించండి.", complete: "పూర్తయింది", tryAnother: "మరో ఫోటో", chatNow: "జ్యోతిష్యుడితో మాట్లాడండి", bannerTitle: "జ్యోతిష్యుడు - 24x7", bannerSub: "మొదటి చాట్ ఉచితం", home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "సాముద్రిక శాస్త్రం ప్రకారం...", qTitle: "FAQs", q1: "AI సరైనదా?", a1: "అవును.", q2: "రేఖలు మారవచ్చా?", a2: "అవును.", secInsights: "ముఖ్య అంశాలు", secScores: "స్కోర్లు", secLines: "ప్రధాన రేఖలు", secMounts: "గ్రహ పర్వతాలు", secPhysical: "విశ్లేషణ", secUpay: "ఉచిత పరిహారం", secMantra: "మంత్రం", scansLeft: "మిగిలిన ఉచిత స్కాన్‌లు", loginWarning: "హస్తరేఖ చూడటానికి లాగిన్ చేయండి — Google, Email లేదా Phone OTP తో లాగిన్ చేయండి. మొదటి 2 రీడింగ్‌లు ఉచితం.", reassure: "మీ అరచేయి మీ కథ — ఏ రేఖలు కనిపించినా అవి మార్గదర్శకమే, తీర్పు కాదు. ఒక్కో అడుగు, ప్రశాంతంగా.", worryQuestion: "ఈరోజు మిమ్మల్ని ఏ విషయం చింతింపజేస్తోంది?", worryChip: "మీ చింత" },
    ta: { title: "கைரேகை படிப்பு", subtitle: "வேத பகுப்பாய்வு", free: "இலவசம்", genderTitle: "உங்கள் பாலினம்", male: "ஆண்", female: "பெண்", other: "மற்றவை", handTitle: "எந்த கை?", left: "இடது", right: "வலது", handDesc: "ஆண்களுக்கு வலது கை, பெண்களுக்கு இடது கை முதன்மையானது.", uploadTitle: "புகைப்படத்தை பதிவேற்றவும்", uploadDesc: "உங்கள் விதியை அறியுங்கள்", chooseBtn: "தேர்ந்தெடு", errorTitle: "பிழை", errSize: "10MB க்குள் இருக்க வேண்டும்.", errType: "JPG, PNG மட்டும்.", errNotPalm: "தெளிவான உள்ளங்கை படத்தை பதிவேற்றவும்.", errNetwork: "நெட்வொர்க் பிழை. மீண்டும் முயற்சிக்கவும்.", complete: "முடிந்தது", tryAnother: "மற்றொரு படம்", chatNow: "ஜோதிடரிடம் பேசுங்கள்", bannerTitle: "ஜோதிடர் - 24x7", bannerSub: "முதல் அரட்டை இலவசம்", home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "கைரேகை சாஸ்திரத்தின் படி...", qTitle: "FAQs", q1: "AI சரியானதா?", a1: "ஆம்.", q2: "கைரேகைகள் மாறுமா?", a2: "ஆம்.", secInsights: "முக்கிய குறிப்புகள்", secScores: "மதிப்பெண்கள்", secLines: "முக்கிய ரேகைகள்", secMounts: "மேடுகள்", secPhysical: "அமைப்பு", secUpay: "இலவச பரிகாரம்", secMantra: "மந்திரம்", scansLeft: "மீதமுள்ள இலவச ஸ்கேன்கள்", loginWarning: "கைரேகை பார்க்க உள்நுழைக — Google, Email அல்லது Phone OTP மூலம் உள்நுழைக. முதல் 2 வாசிப்புகள் இலவசம்.", reassure: "உங்கள் உள்ளங்கை உங்கள் கதை — எந்த ரேகைகள் தெரிந்தாலும் அவை வழிகாட்டுதலே, தீர்ப்பு அல்ல. ஒவ்வொரு அடியும், அமைதியாக.", worryQuestion: "இன்று உங்களை எது கவலைப்படுத்துகிறது?", worryChip: "உங்கள் கவலை" },
    kn: { title: "ಕರನ್ಯಾಸ ಓದುವಿಕೆ", subtitle: "ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ", free: "ಉಚಿತ", genderTitle: "ನಿಮ್ಮ ಲಿಂಗ", male: "ಪುರುಷ", female: "ಮಹಿಳೆ", other: "ಇತರೆ", handTitle: "ಯಾವ ಕೈ?", left: "ಎಡ", right: "ಬಲ", handDesc: "ಪುರುಷರಿಗೆ ಬಲ ಕೈ, ಮಹಿಳೆಯರಿಗೆ ಎಡ ಕೈ ಪ್ರಧಾನ.", uploadTitle: "ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ", uploadDesc: "ನಿಮ್ಮ ಭವಿಷ್ಯ ತಿಳಿಯಿರಿ", chooseBtn: "ಆಯ್ಕೆಮಾಡಿ", errorTitle: "ದೋಷ", errSize: "10MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.", errType: "JPG, PNG ಮಾತ್ರ.", errNotPalm: "ಸ್ಪಷ್ಟವಾದ ಅಂಗೈ ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ.", errNetwork: "ನೆಟ್‌ವರ್ಕ್ ದೋಷ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", complete: "ಪೂರ್ಣಗೊಂಡಿದೆ", tryAnother: "ಇನ್ನೊಂದು ಫೋಟೋ", chatNow: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7", bannerSub: "ಮೊದಲ ಚಾಟ್ ಉಚಿತ", home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "ಕರನ್ಯಾಸ ಶಾಸ್ತ್ರದ ಪ್ರಕಾರ...", qTitle: "FAQs", q1: "AI ನಿಖರವೇ?", a1: "ಹೌದು.", q2: "ರೇಖೆಗಳು ಬದಲಾಗಬಹುದೇ?", a2: "ಹೌದು.", secInsights: "ಮುಖ್ಯ ಅಂಶಗಳು", secScores: "ಅಂಕಗಳು", secLines: "ಪ್ರಮುಖ ರೇಖೆಗಳು", secMounts: "ಪರ್ವತಗಳು", secPhysical: "ವಿಶ್ಲೇಷಣೆ", secUpay: "ಉಚಿತ ಪರಿಹಾರ", secMantra: "ಮಂತ್ರ", scansLeft: "ಉಳಿದ ಉಚಿತ ಸ್ಕ್ಯಾನ್‌ಗಳು", loginWarning: "ಹಸ್ತರೇಖೆ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ — Google, Email ಅಥವಾ Phone OTP ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ. ಮೊದಲ 2 ರೀಡಿಂಗ್‌ಗಳು ಉಚಿತ.", reassure: "ನಿಮ್ಮ ಅಂಗೈ ನಿಮ್ಮ ಕಥೆ — ಯಾವ ರೇಖೆಗಳು ಕಂಡರೂ ಅವು ಮಾರ್ಗದರ್ಶನವೇ, ತೀರ್ಪಲ್ಲ. ಒಂದೊಂದೇ ಹೆಜ್ಜೆ, ಶಾಂತವಾಗಿ.", worryQuestion: "ಇಂದು ನಿಮಗೆ ಯಾವ ವಿಷಯದ ಚಿಂತೆ?", worryChip: "ನಿಮ್ಮ ಚಿಂತೆ" },
    bn: { title: "হস্তরেখা পাঠ", subtitle: "বৈদিক বিশ্লেষণ", free: "ফ্রি", genderTitle: "আপনার লিঙ্গ", male: "পুরুষ", female: "মহিলা", other: "অন্যান্য", handTitle: "কোন হাত?", left: "বাম", right: "ডান", handDesc: "পুরুষের ডান হাত, মহিলার বাম হাত প্রধান।", uploadTitle: "ছবি আপলোড করুন", uploadDesc: "আপনার ভাগ্য জানুন", chooseBtn: "ছবি চয়ন করুন", errorTitle: "ত্রুটি", errSize: "10MB এর কম হতে হবে।", errType: "JPG, PNG শুধুমাত্র।", errNotPalm: "হাতের তালুর পরিষ্কার ছবি আপলোড করুন।", errNetwork: "নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।", complete: "সম্পন্ন", tryAnother: "অন্য ছবি", chatNow: "জ্যোতিষীর সাথে কথা বলুন", bannerTitle: "জ্যোতিষী - 24x7", bannerSub: "প্রথম চ্যাট ফ্রি", home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "হস্তরেখা শাস্ত্র অনুসারে...", qTitle: "FAQs", q1: "AI কি সঠিক?", a1: "হ্যাঁ।", q2: "রেখা পরিবর্তন হতে পারে?", a2: "হ্যাঁ।", secInsights: "মূল ইঙ্গিত", secScores: "স্কোর", secLines: "প্রধান রেখা", secMounts: "পর্বত ও গ্রহ", secPhysical: "বিশ্লেষণ", secUpay: "বিনামূল্যে প্রতিকার", secMantra: "মন্ত্র", scansLeft: "বাকি ফ্রি স্ক্যান", loginWarning: "হস্তরেখা দেখতে লগইন করুন — Google, Email বা Phone OTP দিয়ে লগইন করুন। প্রথম ২টি রিডিং ফ্রি।", reassure: "আপনার হাতের তালু আপনার গল্প — যে রেখাই দেখা যাক তা একটি নির্দেশনা, রায় নয়। এক ধাপ করে, শান্তভাবে।", worryQuestion: "আজ কিসের চিন্তা করছেন?", worryChip: "আপনার চিন্তা" },
    mr: { title: "हस्तरेषा वाचन", subtitle: "वैदिक विश्लेषण", free: "मोफत", genderTitle: "तुमचे लिंग", male: "पुरुष", female: "स्त्री", other: "इतर", handTitle: "कोणता हात?", left: "डावा", right: "उजवा", handDesc: "पुरुषांचा उजवा, स्त्रियांचा डावा हात मुख्य.", uploadTitle: "फोटो अपलोड करा", uploadDesc: "तुमचे भविष्य जाणून घ्या", chooseBtn: "फोटो निवडा", errorTitle: "त्रुटी", errSize: "10MB पेक्षा लहान असावा.", errType: "फक्त JPG, PNG.", errNotPalm: "हाताच्या तळव्याचा स्पष्ट फोटो अपलोड करा.", errNetwork: "नेटवर्क त्रुटी. पुन्हा प्रयत्न करा.", complete: "पूर्ण", tryAnother: "दुसरा फोटो", chatNow: "ज्योतिषाशी बोला", bannerTitle: "ज्योतिषी - 24x7", bannerSub: "पहिली चॅट मोफत", home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "हस्तरेषा शास्त्रानुसार...", qTitle: "FAQs", q1: "AI बरोबर आहे का?", a1: "होय.", q2: "रेषा बदलू शकतात का?", a2: "होय.", secInsights: "मुख्य संकेत", secScores: "गुण", secLines: "प्रमुख रेषा", secMounts: "पर्वत आणि ग्रह", secPhysical: "विश्लेषण", secUpay: "मोफत उपाय", secMantra: "मंत्र", scansLeft: "उरलेले मोफत स्कॅन", loginWarning: "हस्तरेषा पाहण्यासाठी लॉगिन करा — Google, Email किंवा Phone OTP ने लॉगिन करा. पहिली २ वाचने मोफत आहेत.", reassure: "तुमची हाताची तळवा तुमची कहाणी आहे — ज्या काही रेषा दिसतील, त्या एक मार्गदर्शन आहेत, निर्णय नाही. एकेक पाऊल, शांतपणे.", worryQuestion: "आज कशाची चिंता आहे?", worryChip: "तुमची चिंता" },
    gu: { title: "હસ્તરેખા વાંચન", subtitle: "વૈદિક વિશ્લેષણ", free: "મફત", genderTitle: "તમારું લિંગ", male: "પુરુષ", female: "સ્ત્રી", other: "અન્ય", handTitle: "કયો હાથ?", left: "ડાબો", right: "જમણો", handDesc: "પુરુષોનો જમણો, સ્ત્રીઓનો ડાબો હાથ મુખ્ય.", uploadTitle: "ફોટો અપલોડ કરો", uploadDesc: "તમારું ભાગ્ય જાણો", chooseBtn: "ફોટો પસંદ કરો", errorTitle: "ભૂલ", errSize: "10MB થી ઓછો હોવો જોઈએ.", errType: "ફક્ત JPG, PNG.", errNotPalm: "હથેળીનો સ્પષ્ટ ફોટો અપલોડ કરો.", errNetwork: "નેટવર્ક ભૂલ. ફરી પ્રયાસ કરો.", complete: "પૂર્ણ", tryAnother: "બીજો ફોટો", chatNow: "જ્યોતિષી સાથે વાત કરો", bannerTitle: "જ્યોતિષી - 24x7", bannerSub: "પ્રથમ ચેટ મફત", home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "હસ્તરેખા શાસ્ત્ર અનુસાર...", qTitle: "FAQs", q1: "AI સાચું છે?", a1: "હા.", q2: "રેખાઓ બદલાઈ શકે?", a2: "હા.", secInsights: "મુખ્ય સંકેતો", secScores: "સ્કોર", secLines: "મુખ્ય રેખાઓ", secMounts: "પર્વતો અને ગ્રહો", secPhysical: "વિશ્લેષણ", secUpay: "મફત ઉપાય", secMantra: "મંત્ર", scansLeft: "બાકી મફત સ્કેન", loginWarning: "હસ્તરેખા જોવા માટે લોગિન કરો — Google, Email અથવા Phone OTP થી લોગિન કરો. પહેલી ૨ રીડિંગ મફત છે.", reassure: "તમારી હથેળી તમારી વાર્તા છે — જે રેખાઓ દેખાય તે માર્ગદર્શન છે, નિર્ણય નથી. એક એક પગલું, શાંતિથી.", worryQuestion: "આજે શાની ચિંતા છે?", worryChip: "તમારી ચિંતા" },
    ml: { title: "ഹസ്തരേഖാ ശാസ്ത്രം", subtitle: "വേദ വിശകലനം", free: "സൗജന്യം", genderTitle: "നിങ്ങളുടെ ലിംഗഭേദം", male: "പുരുഷൻ", female: "സ്ത്രീ", other: "മറ്റുള്ളവ", handTitle: "ഏത് കൈ?", left: "ഇടത്", right: "വലത്", handDesc: "പുരുഷന്മാർക്ക് വലത് കൈ, സ്ത്രീകൾക്ക് ഇടത് കൈ പ്രധാനം.", uploadTitle: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", uploadDesc: "നിങ്ങളുടെ വിധി അറിയുക", chooseBtn: "തിരഞ്ഞെടുക്കുക", errorTitle: "പിശക്", errSize: "10MB-ൽ കുറവായിരിക്കണം.", errType: "JPG, PNG മാത്രം.", errNotPalm: "കൈപ്പത്തിയുടെ വ്യക്തമായ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക.", errNetwork: "നെറ്റ്‌വർക്ക് പിശക്. വീണ്ടും ശ്രമിക്കുക.", complete: "പൂർത്തിയായി", tryAnother: "മറ്റൊരു ഫോട്ടോ", chatNow: "ജ്യോതിഷിയുമായി സംസാരിക്കുക", bannerTitle: "ജ്യോതിഷി - 24x7", bannerSub: "ആദ്യ ചാറ്റ് സൗജന്യം", home: "ഹോം", chat: "ചാറ്റ്", daily: "ദിവസേന", profile: "പ്രൊഫൈൽ", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "ഹസ്തരേഖാ ശാസ്ത്ര പ്രകാരം...", qTitle: "FAQs", q1: "AI കൃത്യമാണോ?", a1: "അതെ.", q2: "രേഖകൾ മാറുമോ?", a2: "അതെ.", secInsights: "പ്രധാന സൂചനകൾ", secScores: "സ്കോറുകൾ", secLines: "പ്രധാന രേഖകൾ", secMounts: "പർവ്വതങ്ങൾ", secPhysical: "വിശകലനം", secUpay: "സൗജന്യ പരിഹാരം", secMantra: "മന്ത്രം", scansLeft: "ബാക്കിയുള്ള സൗജന്യ സ്കാനുകൾ", loginWarning: "ഹസ്തരേഖ കാണാൻ ലോഗിൻ ചെയ്യുക — Google, Email അല്ലെങ്കിൽ Phone OTP ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക. ആദ്യ 2 റീഡിങ്ങുകൾ സൗജന്യമാണ്.", reassure: "നിങ്ങളുടെ ഉള്ളംകൈ നിങ്ങളുടെ കഥയാണ് — ഏത് രേഖകൾ കണ്ടാലും അത് മാർഗ്ഗനിർദ്ദേശമാണ്, വിധിയല്ല. ഓരോ ചുവടും ശാന്തമായി.", worryQuestion: "ഇന്ന് എന്തിനെക്കുറിച്ചാണ് ആശങ്ക?", worryChip: "നിങ്ങളുടെ ആശങ്ക" },
  };
  return ui[lang]?.[key] || ui["hinglish"][key] || key;
};

export default function PalmistryPage() {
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
    router.push(CHAT_GITA_ROUTE);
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
          </div>
        </section>

        {/* FOOTER LINKS */}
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
