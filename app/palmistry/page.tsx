// app/palmistry/page.tsx
"use client";

import { useRef, useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Hand, MessageCircle, Upload, X, Lock, Wallet,
  Sun, Home, User, AlertCircle, CheckCircle, Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useApp } from "../Providers";

type PalmResult = { title: string; insight: string; hook: string };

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
      errType: "सिर्फ JPG, PNG या WEBP फोटो अपलोड करें।", errNotPalm: "ये हथेली की फोटो नहीं लग रही। कृपया साफ फोटो डालें।",
      complete: "विश्लेषण पूरा हुआ", tryAnother: "दूसरी फोटो अपलोड करें", chatNow: "इस रिपोर्ट पर ज्योतिषी से बात करें",
      bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "अपनी समस्या का समाधान पाएं - पहली चैट FREE",
      home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल",
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो का स्कैन करके जीवन रेखा, मस्तिष्क रेखा, हृदय रेखा और भाग्य रेखा का सटीक विश्लेषण करता है।",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सही है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों का उपयोग करके आपकी हथेली का विश्लेषण करता है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      limitTitle: "आपकी फ्री लिमिट खत्म हो गई है!", limitSub: "आगे की रीडिंग के लिए वॉलेट रिचार्ज करें या ज्योतिषी से बात करें।", chatFree: "ज्योतिषी से फ्री बात करें", recharge: "वॉलेट रिचार्ज करें", close: "बंद करें"
    },
    hinglish: {
      title: "PALMISTRY", subtitle: "Palm Analysis", free: "FREE",
      genderTitle: "AAPKA GENDER", male: "Male", female: "Female", other: "Other",
      handTitle: "KAUN SA HAATH?", left: "Left", right: "Right", handDesc: "Samanya maanyata ke anusaar male ka right, female ka left haath primary hai.",
      uploadTitle: "Apni hatheli ki photo upload karein", uploadDesc: "Hatheli ki rekhaayein aapke bhavishya ka raaj batati hain.",
      chooseBtn: "Choose Photo", errorTitle: "Error", errSize: "Photo 10MB se chhoti honi chahiye.",
      errType: "Sirf JPG, PNG ya WEBP upload karein.", errNotPalm: "Ye hatheli ki photo nahi lag rahi.",
      complete: "Analysis Complete", tryAnother: "Doosri photo upload karein", chatNow: "Is report par jyotishi se baat karein",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Apni samasya ka samadhan paayein - Pehli chat FREE",
      home: "Home", chat: "Chat", daily: "Rashifal", profile: "Profile",
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "हस्तरेखा शास्त्र (Palmistry) के अनुसार, हमारी हथेली की रेखाएं हमारे भूतकाल, वर्तमान और भविष्य के बारे में बहुत कुछ बताती हैं। GitaTalk का AI पामिस्ट्री टूल आपकी हथेली की फोटो को स्कैन करके जीवन रेखा (Life Line), मस्तिष्क रेखा (Head Line), हृदय रेखा (Heart Line) और भाग्य रेखा (Fate Line) का सटीक विश्लेषण करता है। साथ ही आपके करियर, प्यार, स्वास्थ्य और भाग्य के बारे में 100% मुफ्त रिपोर्ट देता है।",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "क्या AI हस्तरेखा विश्लेषण सटीक है?", a1: "हाँ, हमारा AI पारंपरिक सामुद्रिक शास्त्र के नियमों और आधुनिक विज़न मॉडल का उपयोग करके आपकी हथेली का विश्लेषण करता है। यह मार्गदर्शन के लिए एक बहुत ही सटीक टूल है।",
      q2: "क्या हथेली की रेखाएं बदल सकती हैं?", a2: "जी हाँ, हस्तरेखा शास्त्र कहता है कि कर्म और उपायों के प्रभाव से हर 3-6 महीने में हथेली की छोटी रेखाएं बदल सकती हैं।",
      limitTitle: "Aapki Free Limit Khatam Ho Gayi Hai!", limitSub: "Aage ki reading ke liye wallet recharge karein.", chatFree: "Jyotishi se Free baat karein", recharge: "Wallet Recharge", close: "Band karein"
    },
    en: {
      title: "PALMISTRY", subtitle: "Palm Analysis", free: "FREE",
      genderTitle: "YOUR GENDER", male: "Male", female: "Female", other: "Other",
      handTitle: "WHICH HAND?", left: "Left", right: "Right", handDesc: "Generally, right hand for men and left hand for women is considered primary.",
      uploadTitle: "Upload your palm photo", uploadDesc: "Your palm lines reveal your destiny.",
      chooseBtn: "Choose Photo", errorTitle: "Error", errSize: "Photo must be under 10MB.",
      errType: "Only JPG, PNG or WEBP are supported.", errNotPalm: "This doesn't look like a palm photo.",
      complete: "Analysis Complete", tryAnother: "Try another photo", chatNow: "Talk to Astrologer about this",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Get your problems solved - First chat FREE",
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      faqTitle: "Free AI Palmistry Reading Online",
      faqDesc: "According to Palmistry, the lines on our palm tell a lot about our past, present, and future. GitaTalk's AI tool scans your palm photo to accurately analyze your Life Line, Head Line, Heart Line, and Fate Line.",
      qTitle: "Frequently Asked Questions (FAQs)",
      q1: "Is AI palm analysis accurate?", a1: "Yes, our AI uses traditional rules and modern vision models.",
      q2: "Can palm lines change?", a2: "Yes, due to karma and remedies, minor lines can change every 3-6 months.",
      limitTitle: "Your Free Limit is Exhausted!", limitSub: "Recharge your wallet or talk to an astrologer.", chatFree: "Chat with Astrologer FREE", recharge: "Recharge Wallet", close: "Close"
    },
    te: { title: "హస్త రేఖా పఠనం", subtitle: "వేద విశ్లేషణ", free: "ఉచితం", genderTitle: "మీ లింగం", male: "పురుషుడు", female: "స్త్రీ", other: "ఇతర", handTitle: "ఏ చేయి?", left: "ఎడమ", right: "కుడి", handDesc: "సాధారణంగా పురుషులకు కుడి చేయి, మహిళలకు ఎడమ చేయి ప్రధానం.", uploadTitle: "ఫోటో అప్లోడ్ చేయండి", uploadDesc: "మీ విధిని తెలుసుకోండి", chooseBtn: "ఫోటో ఎంచుకోండి", errorTitle: "లోపం", errSize: "10MB కంటే తక్కువ ఉండాలి.", errType: "JPG, PNG లేదా WEBP మాత్రమే.", errNotPalm: "అరచేయి ఫోటో కాదు.", complete: "పూర్తయింది", tryAnother: "మరో ఫోటో", chatNow: "జ్యోతిష్యుడితో మాట్లాడండి", bannerTitle: "జ్యోతిష్యుడు - 24x7", bannerSub: "మొదటి చాట్ ఉచితం", home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "సాముద్రిక శాస్త్రం ప్రకారం...", qTitle: "FAQs", q1: "AI సరైనదా?", a1: "అవును.", q2: "రేఖలు మారవచ్చా?", a2: "అవును.", limitTitle: "పరిమితి ముగిసింది!", limitSub: "రీఛార్జ్ చేయండి.", chatFree: "ఉచిత చాట్", recharge: "రీఛార్జ్", close: "మూసివేయి" },
    ta: { title: "கைரேகை படிப்பு", subtitle: "வேத பகுப்பாய்வு", free: "இலவசம்", genderTitle: "உங்கள் பாலினம்", male: "ஆண்", female: "பெண்", other: "மற்றவை", handTitle: "எந்த கை?", left: "இடது", right: "வலது", handDesc: "ஆண்களுக்கு வலது கை, பெண்களுக்கு இடது கை முதன்மையானது.", uploadTitle: "புகைப்படத்தை பதிவேற்றவும்", uploadDesc: "உங்கள் விதியை அறியுங்கள்", chooseBtn: "தேர்ந்தெடு", errorTitle: "பிழை", errSize: "10MB க்குள் இருக்க வேண்டும்.", errType: "JPG, PNG மட்டும்.", errNotPalm: "உள்ளங்கை படம் இல்லை.", complete: "முடிந்தது", tryAnother: "மற்றொரு படம்", chatNow: "ஜோதிடரிடம் பேசுங்கள்", bannerTitle: "ஜோதிடர் - 24x7", bannerSub: "முதல் அரட்டை இலவசம்", home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "கைரேகை சாஸ்திரத்தின் படி...", qTitle: "FAQs", q1: "AI சரியானதா?", a1: "ஆம்.", q2: "கைரேகைகள் மாறுமா?", a2: "ஆம்.", limitTitle: "வரம்பு முடிந்தது!", limitSub: "ரீசார்ஜ் செய்யுங்கள்.", chatFree: "இலவச அரட்டை", recharge: "ரீசார்ஜ்", close: "மூடு" },
    kn: { title: "ಕರನ್ಯಾಸ ಓದುವಿಕೆ", subtitle: "ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ", free: "ಉಚಿತ", genderTitle: "ನಿಮ್ಮ ಲಿಂಗ", male: "ಪುರುಷ", female: "ಮಹಿಳೆ", other: "ಇತರೆ", handTitle: "ಯಾವ ಕೈ?", left: "ಎಡ", right: "ಬಲ", handDesc: "ಪುರುಷರಿಗೆ ಬಲ ಕೈ, ಮಹಿಳೆಯರಿಗೆ ಎಡ ಕೈ ಪ್ರಧಾನ.", uploadTitle: "ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ", uploadDesc: "ನಿಮ್ಮ ಭವಿಷ್ಯ ತಿಳಿಯಿರಿ", chooseBtn: "ಆಯ್ಕೆಮಾಡಿ", errorTitle: "ದೋಷ", errSize: "10MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.", errType: "JPG, PNG ಮಾತ್ರ.", errNotPalm: "ಅಂಗೈ ಫೋಟೋ ಅಲ್ಲ.", complete: "ಪೂರ್ಣಗೊಂಡಿದೆ", tryAnother: "ಇನ್ನೊಂದು ಫೋಟೋ", chatNow: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7", bannerSub: "ಮೊದಲ ಚಾಟ್ ಉಚಿತ", home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "ಕರನ್ಯಾಸ ಶಾಸ್ತ್ರದ ಪ್ರಕಾರ...", qTitle: "FAQs", q1: "AI ನಿಖರವೇ?", a1: "ಹೌದು.", q2: "ರೇಖೆಗಳು ಬದಲಾಗಬಹುದೇ?", a2: "ಹೌದು.", limitTitle: "ಮಿತಿ ಮುಗಿದಿದೆ!", limitSub: "ರೀಚಾರ್ಜ್ ಮಾಡಿ.", chatFree: "ಉಚಿತ ಚಾಟ್", recharge: "ರೀಚಾರ್ಜ್", close: "ಮುಚ್ಚಿ" },
    bn: { title: "হস্তরেখা পাঠ", subtitle: "বৈদিক বিশ্লেষণ", free: "ফ্রি", genderTitle: "আপনার লিঙ্গ", male: "পুরুষ", female: "মহিলা", other: "অন্যান্য", handTitle: "কোন হাত?", left: "বাম", right: "ডান", handDesc: "পুরুষের ডান হাত, মহিলার বাম হাত প্রধান।", uploadTitle: "ছবি আপলোড করুন", uploadDesc: "আপনার ভাগ্য জানুন", chooseBtn: "ছবি চয়ন করুন", errorTitle: "ত্রুটি", errSize: "10MB এর কম হতে হবে।", errType: "JPG, PNG শুধুমাত্র।", errNotPalm: "হাতের তালুর ছবি নয়।", complete: "সম্পন্ন", tryAnother: "অন্য ছবি", chatNow: "জ্যোতিষীর সাথে কথা বলুন", bannerTitle: "জ্যোতিষী - 24x7", bannerSub: "প্রথম চ্যাট ফ্রি", home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "হস্তরেখা শাস্ত্র অনুসারে...", qTitle: "FAQs", q1: "AI কি সঠিক?", a1: "হ্যাঁ।", q2: "রেখা পরিবর্তন হতে পারে?", a2: "হ্যাঁ।", limitTitle: "সীমা শেষ!", limitSub: "রিচার্জ করুন।", chatFree: "ফ্রি চ্যাট", recharge: "রিচার্জ", close: "বন্ধ" },
    mr: { title: "हस्तरेषा वाचन", subtitle: "वैदिक विश्लेषण", free: "मोफत", genderTitle: "तुमचे लिंग", male: "पुरुष", female: "स्त्री", other: "इतर", handTitle: "कोणता हात?", left: "डावा", right: "उजवा", handDesc: "पुरुषांचा उजवा, स्त्रियांचा डावा हात मुख्य.", uploadTitle: "फोटो अपलोड करा", uploadDesc: "तुमचे भविष्य जाणून घ्या", chooseBtn: "फोटो निवडा", errorTitle: "त्रुटी", errSize: "10MB पेक्षा लहान असावा.", errType: "फक्त JPG, PNG.", errNotPalm: "हाताच्या तळव्याचा फोटो नाही.", complete: "पूर्ण", tryAnother: "दुसरा फोटो", chatNow: "ज्योतिषाशी बोला", bannerTitle: "ज्योतिषी - 24x7", bannerSub: "पहिली चॅट मोफत", home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "हस्तरेषा शास्त्रानुसार...", qTitle: "FAQs", q1: "AI बरोबर आहे का?", a1: "होय.", q2: "रेषा बदलू शकतात का?", a2: "होय.", limitTitle: "मर्यादा संपली!", limitSub: "रिचार्ज करा.", chatFree: "मोफत चॅट", recharge: "रिचार्ज", close: "बंद" },
    gu: { title: "હસ્તરેખા વાંચન", subtitle: "વૈદિક વિશ્લેષણ", free: "મફત", genderTitle: "તમારું લિંગ", male: "પુરુષ", female: "સ્ત્રી", other: "અન્ય", handTitle: "કયો હાથ?", left: "ડાબો", right: "જમણો", handDesc: "પુરુષોનો જમણો, સ્ત્રીઓનો ડાબો હાથ મુખ્ય.", uploadTitle: "ફોટો અપલોડ કરો", uploadDesc: "તમારું ભાગ્ય જાણો", chooseBtn: "ફોટો પસંદ કરો", errorTitle: "ભૂલ", errSize: "10MB થી ઓછો હોવો જોઈએ.", errType: "ફક્ત JPG, PNG.", errNotPalm: "હથેળીનો ફોટો નથી.", complete: "પૂર્ણ", tryAnother: "બીજો ફોટો", chatNow: "જ્યોતિષી સાથે વાત કરો", bannerTitle: "જ્યોતિષી - 24x7", bannerSub: "પ્રથમ ચેટ મફત", home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "હસ્તરેખા શાસ્ત્ર અનુસાર...", qTitle: "FAQs", q1: "AI સાચું છે?", a1: "હા.", q2: "રેખાઓ બદલાઈ શકે?", a2: "હા.", limitTitle: "મર્યાદા પૂરી!", limitSub: "રિચાર્જ કરો.", chatFree: "મફત ચેટ", recharge: "રિચાર્જ", close: "બંધ" },
    ml: { title: "ഹസ്തരേഖാ ശാസ്ത്രം", subtitle: "വേദ വിശകലനം", free: "സൗജന്യം", genderTitle: "നിങ്ങളുടെ ലിംഗഭേദം", male: "പുരുഷൻ", female: "സ്ത്രീ", other: "മറ്റുള്ളവ", handTitle: "ഏത് കൈ?", left: "ഇടത്", right: "വലത്", handDesc: "പുരുഷന്മാർക്ക് വലത് കൈ, സ്ത്രീകൾക്ക് ഇടത് കൈ പ്രധാനം.", uploadTitle: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", uploadDesc: "നിങ്ങളുടെ വിധി അറിയുക", chooseBtn: "തിരഞ്ഞെടുക്കുക", errorTitle: "പിശക്", errSize: "10MB-ൽ കുറവായിരിക്കണം.", errType: "JPG, PNG മാത്രം.", errNotPalm: "കൈപ്പത്തിയുടെ ഫോട്ടോയല്ല.", complete: "പൂർത്തിയായി", tryAnother: "മറ്റൊരു ഫോട്ടോ", chatNow: "ജ്യോതിഷിയുമായി സംസാരിക്കുക", bannerTitle: "ജ്യോതിഷി - 24x7", bannerSub: "ആദ്യ ചാറ്റ് സൗജന്യം", home: "ഹോം", chat: "ചാറ്റ്", daily: "ദിവസേന", profile: "പ്രൊഫൈൽ", faqTitle: "Free AI Palmistry Reading Online", faqDesc: "ഹസ്തരേഖാ ശാസ്ത്ര പ്രകാരം...", qTitle: "FAQs", q1: "AI കൃത്യമാണോ?", a1: "അതെ.", q2: "രേഖകൾ മാറുമോ?", a2: "അതെ.", limitTitle: "പരിധി കഴിഞ്ഞു!", limitSub: "റീചാർജ് ചെയ്യുക.", chatFree: "സൗജന്യ ചാറ്റ്", recharge: "റീചാർജ്", close: "അടയ്ക്കുക" },
  };
  return ui[lang]?.[key] || ui["hinglish"][key] || key;
};

export default function PalmistryPage() {
  const router = useRouter();
  const { language } = useApp();
  const lang = language || "hinglish";
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [gender, setGender] = useState<"male" | "female" | "other">("male");
  const [hand, setHand] = useState<"left" | "right">("right");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<PalmResult[] | null>(null);
  const [showLimitModal, setShowLimitModal] = useState(false);

  const handleGenderChange = (val: "male" | "female" | "other") => {
    setGender(val);
    if (val === "female") setHand("left");
    else setHand("right");
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setResults(null);

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError(getUIText(lang, "errType"));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError(getUIText(lang, "errSize"));
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setImagePreview(base64);
      await analyzePalm(base64);
    };
    reader.readAsDataURL(file);
  };

  const analyzePalm = async (imageBase64: string) => {
    setLoading(true);
    setStepIdx(0);

    const interval = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % 4);
    }, 1500);

    try {
      const res = await fetch("/api/palmistry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBase64, gender, hand, language: lang }),
      });

      const data = await res.json();
      clearInterval(interval);

      if (res.status === 402 || data?.limitReached) {
        setShowLimitModal(true);
        setLoading(false);
        return;
      }

      if (!res.ok || data?.error) {
        setError(data?.error || getUIText(lang, "errNotPalm"));
        setLoading(false);
        return;
      }

      setResults(
        data.results || [
          {
            title: "Life & Vitality",
            insight: data.analysis || "Your palm lines show strong resilience and steady progress.",
            hook: "Consult an astrologer for personalized remedies.",
          },
        ]
      );
    } catch {
      clearInterval(interval);
      setError(getUIText(lang, "errNotPalm"));
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setImagePreview(null);
    setResults(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const loadingSteps = getLoadingSteps(lang);

  return (
    <div className="min-h-screen w-full bg-[#070b14] text-white flex flex-col pb-32">
      {/* FULL-WIDTH MAIN CONTAINER */}
      <main className="w-full px-3 sm:px-5 pt-3 space-y-3.5">
        {/* TOP HEADER CARD */}
        <div className="w-full bg-[#111827] border border-slate-800/90 rounded-2xl px-4 py-3.5 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              aria-label="Go Back"
              className="w-9 h-9 rounded-full bg-[#1e293b] hover:bg-slate-700 flex items-center justify-center text-slate-300 transition"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-wider text-amber-500 uppercase leading-tight">
                {getUIText(lang, "title")}
              </h1>
              <p className="text-xs text-slate-400">{getUIText(lang, "subtitle")}</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider bg-emerald-950/90 text-emerald-400 border border-emerald-600/40">
            {getUIText(lang, "free")}
          </span>
        </div>

        {/* MAIN SELECTION & UPLOAD CARD (WIDE SPREAD) */}
        <div className="w-full bg-[#111827] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-5 shadow-lg">
          {/* Gender Selection */}
          <div className="w-full space-y-2">
            <label className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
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
                      ? "bg-[#1e293b] border-amber-500/80 text-amber-400 shadow-sm"
                      : "bg-[#192234] border-slate-700/70 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {getUIText(lang, item)}
                </button>
              ))}
            </div>
          </div>

          {/* Hand Selection */}
          <div className="w-full space-y-2">
            <label className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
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
                      ? "bg-[#1e293b] border-amber-500/80 text-amber-400 shadow-sm"
                      : "bg-[#192234] border-slate-700/70 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {getUIText(lang, side)}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-400 pt-0.5">
              {getUIText(lang, "handDesc")}
            </p>
          </div>

          {/* Divider */}
          <div className="w-full border-t border-slate-800/90" />

          {/* Upload / Preview / Analysis Area */}
          {!imagePreview ? (
            <div className="w-full pt-3 pb-2 flex flex-col items-center text-center space-y-4">
              {/* Glowing Orange Circle Palm Icon */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-b from-amber-500 to-orange-600 flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.35)]">
                <Hand className="w-8 h-8 text-white" />
              </div>

              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-bold text-white">
                  {getUIText(lang, "uploadTitle")}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  {getUIText(lang, "uploadDesc")}
                </p>
              </div>

              {error && (
                <div className="w-full bg-red-950/60 border border-red-500/40 rounded-xl px-4 py-3 flex items-center gap-2.5 text-left text-xs text-red-300">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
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

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#b4690e] to-[#d97706] hover:from-[#c77410] hover:to-[#e0820b] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-[0.99]"
              >
                <Upload className="w-4 h-4" />
                <span>{getUIText(lang, "chooseBtn")}</span>
              </button>
            </div>
          ) : (
            <div className="w-full space-y-4">
              {/* Square/Contained Image Preview */}
              <div className="relative w-full h-64 sm:h-80 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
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
                <div className="w-full bg-[#192234] border border-amber-500/30 rounded-xl p-5 flex flex-col items-center text-center space-y-3">
                  <Sparkles className="w-7 h-7 text-amber-400 animate-spin" />
                  <p className="text-sm font-medium text-amber-300">
                    {loadingSteps[stepIdx]}
                  </p>
                </div>
              )}

              {error && !loading && (
                <div className="w-full bg-red-950/60 border border-red-500/40 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-red-300 text-xs sm:text-sm">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
                  >
                    {getUIText(lang, "tryAnother")}
                  </button>
                </div>
              )}

              {results && !loading && (
                <div className="w-full space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs sm:text-sm font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    <span>{getUIText(lang, "complete")}</span>
                  </div>

                  {results.map((item, idx) => (
                    <div
                      key={idx}
                      className="w-full bg-[#192234] border border-slate-700/80 rounded-xl p-4 space-y-1.5"
                    >
                      <h3 className="text-sm font-bold text-amber-400">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {item.insight}
                      </p>
                      {item.hook && (
                        <p className="text-xs text-amber-300/90 pt-1">{item.hook}</p>
                      )}
                    </div>
                  ))}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={resetAll}
                      className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-semibold text-slate-200"
                    >
                      {getUIText(lang, "tryAnother")}
                    </button>
                    <Link
                      href="/chat"
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{getUIText(lang, "chatNow")}</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* FULL-WIDTH SEO & FAQ CARD */}
        <section className="w-full bg-[#111827] border border-slate-800/90 rounded-2xl p-4 sm:p-6 space-y-4 shadow-md">
          <h2 className="text-sm sm:text-base font-bold text-white">
            {getUIText(lang, "faqTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {getUIText(lang, "faqDesc")}
          </p>

          <div className="space-y-3 pt-1">
            <h3 className="text-xs sm:text-sm font-bold text-amber-400">
              {getUIText(lang, "qTitle")}
            </h3>

            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-semibold text-white">
                Q: {getUIText(lang, "q1")}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                A: {getUIText(lang, "a1")}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-semibold text-white">
                Q: {getUIText(lang, "q2")}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                A: {getUIText(lang, "a2")}
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER LINKS */}
        <footer className="w-full pt-3 pb-4 text-center space-y-2 text-[11px] text-slate-400">
          <div className="flex items-center justify-center gap-4 text-slate-300 font-medium">
            <Link href="/privacy-policy" className="hover:text-amber-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber-400">
              Terms &amp; Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-amber-400">
              Contact Us
            </Link>
          </div>
          <p>© 2026 GitaTalk (gitatalk.in). All rights reserved.</p>
          <p className="text-[10px] text-slate-500">
            Astrology is for guidance purposes only, not a substitute for professional advice.
          </p>
        </footer>
      </main>

      {/* BOTTOM STICKY ASTROLOGER BANNER + NAVIGATION */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full">
        {/* Red Astrologer Promo Strip */}
        <Link
          href="/chat"
          className="w-full bg-gradient-to-r from-[#881337] via-[#9f1239] to-[#881337] px-4 py-2.5 flex items-center justify-between border-t border-rose-500/30"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-rose-950/80 border border-rose-400/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <p className="text-xs font-bold text-white leading-tight">
                {getUIText(lang, "bannerTitle")}
              </p>
              <p className="text-[11px] text-rose-100 leading-tight">
                {getUIText(lang, "bannerSub")}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase shrink-0">
            FREE
          </span>
        </Link>

        {/* Bottom Tab Bar */}
        <nav className="w-full bg-[#0b1120] border-t border-slate-800 grid grid-cols-4 py-2 text-[11px] text-slate-400">
          <Link href="/" className="flex flex-col items-center gap-1 hover:text-amber-400">
            <Home className="w-4 h-4" />
            <span>{getUIText(lang, "home")}</span>
          </Link>
          <Link href="/chat" className="flex flex-col items-center gap-1 hover:text-amber-400">
            <MessageCircle className="w-4 h-4" />
            <span>{getUIText(lang, "chat")}</span>
          </Link>
          <Link href="/horoscope" className="flex flex-col items-center gap-1 hover:text-amber-400">
            <Sun className="w-4 h-4" />
            <span>{getUIText(lang, "daily")}</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center gap-1 hover:text-amber-400">
            <User className="w-4 h-4" />
            <span>{getUIText(lang, "profile")}</span>
          </Link>
        </nav>
      </div>

      {/* LIMIT EXHAUSTED BOTTOM-SHEET MODAL */}
      {showLimitModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-end justify-center">
          <div className="w-full bg-[#111827] border-t border-slate-700 rounded-t-3xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-white">
                {getUIText(lang, "limitTitle")}
              </h3>
              <p className="text-xs text-slate-400">
                {getUIText(lang, "limitSub")}
              </p>
            </div>
            <div className="space-y-2.5">
              <Link
                href="/chat"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{getUIText(lang, "chatFree")}</span>
              </Link>
              <Link
                href="/wallet"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <Wallet className="w-4 h-4" />
                <span>{getUIText(lang, "recharge")}</span>
              </Link>
              <button
                type="button"
                onClick={() => setShowLimitModal(false)}
                className="w-full py-2.5 text-xs text-slate-400 hover:text-white"
              >
                {getUIText(lang, "close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
