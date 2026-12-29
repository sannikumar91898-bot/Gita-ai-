// app/[lang]/kundli/KundliClient.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/app/Providers";
import SiteHeader from "../../../components/SiteHeader";
import SiteBottomNav from "../../../components/SiteBottomNav";
import CitySearchInput from "@/components/CitySearchInput";
import { buildChatSummary, saveChatContext, chatRouteForTool } from "@/lib/chat-context";
import { needsWalletRedirect, walletAllowsPaidUse } from "@/lib/wallet-gate";
import {
  KUNDLI_WORRY_IDS,
  kundliConsentError,
  kundliEmptyFormError,
  kundliFaq,
  kundliHook,
  kundliLoginWarning,
  kundliNextStepFor,
  kundliPdfCredit,
  kundliReassurance,
  kundliTermGloss,
  kundliWorryLabel,
  kundliWorryQuestion,
  type KundliWorryId,
} from "@/lib/kundli-copy";
import { displayRashi, displayPlanet, displayNakshatra } from "@/lib/kundli-i18n";
import ReviewPrompt from "@/components/ReviewPrompt";
import ShareResultCard from "@/components/ShareResultCard";

const FORM_KEY = "kundli_form_data";
const WORRY_KEY = "kundli_worry";

// ---------- UI text ----------
type LangKey = "hi" | "hinglish" | "en" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";
const dict: Record<LangKey, Record<string, string>> = {
  hi: {
    title: "ऑनलाइन कुंडली",
    subtitle: "जन्म विवरण डालें — सही कुंडली बनेगी",
    name: "नाम",
    namePh: "आपका नाम",
    dob: "जन्म तिथि",
    tob: "जन्म का समय",
    pob: "जन्म स्थान (शहर)",
    pobPh: "शहर का नाम लिखें",
    timeUnknown: "जन्म का समय नहीं पता",
    consent:
      "मैं सहमति देता/देती हूँ कि मेरी जन्म जानकारी का उपयोग कुंडली बनाने के लिए किया जाए।",
    generate: "कुंडली बनाएँ",
    generating: "कुंडली बन रही है...",
    reset: "नई कुंडली",
    your: "आपकी कुंडली",
    bornOn: "जन्म",
    lagna: "लग्न",
    moon: "चंद्र राशि",
    nakshatra: "जन्म नक्षत्र",
    dasha: "वर्तमान दशा", mahaDasha: "महादशा", antarDasha: "अंतर्दशा",
    planets: "ग्रह स्थिति",
    planet: "ग्रह",
    sign: "राशि",
    house: "भाव",
    degree: "डिग्री",
    interpretation: "AI ज्योतिषी का विश्लेषण",
    interpNote:
      "AI विश्लेषण अभी उपलब्ध नहीं है — आपकी कुंडली सेव हो गई है, थोड़ी देर बाद फिर देखें।",
    retryReading: "AI विश्लेषण फिर से लाएँ",
    retryingReading: "AI विश्लेषण लाया जा रहा है...",
    calcTitle: "गणना का सार",
    talkAstro: "ज्योतिषी से बात करें",
    freeChat: "First Chat FREE",
    download: "PDF डाउनलोड",
    needLogin: "कुंडली बनाने के लिए लॉगिन करें",
    errorTitle: "कृपया जाँचें",
    freeLeft: "मुफ्त बची",
    freeBadge: "पहली 2 कुंडली FREE",
    oneNextStep: "अगला एक कदम",
    worryChip: "आपकी चिंता",
    limitOver: "आपकी 2 फ्री कुंडली पूरी हो गईं — आगे बढ़ने के लिए वॉलेट में रिचार्ज करें।",
    goWallet: "वॉलेट में रिचार्ज करें",
    loginMethods: "Google • Email • Phone OTP",
    genError: "कुंडली नहीं बन पाई। फिर कोशिश करें।",
    until: "तक",
  },
  hinglish: {
    title: "Online Kundli",
    subtitle: "Birth details daalein — sahi Kundli banegi",
    name: "Naam",
    namePh: "Aapka naam",
    dob: "Birth Date",
    tob: "Birth Time",
    pob: "Birth Place (City)",
    pobPh: "City ka naam likhein",
    timeUnknown: "Birth time nahi pata",
    consent:
      "Main consent deta/deti hoon ki meri birth details ka use Kundli banane ke liye kiya jaaye.",
    generate: "Kundli Banayein",
    generating: "Kundli ban rahi hai...",
    reset: "Nayi Kundli",
    your: "Aapki Kundli",
    bornOn: "Janm",
    lagna: "Lagna",
    moon: "Chandra Rashi",
    nakshatra: "Janm Nakshatra",
    dasha: "Current Dasha", mahaDasha: "Mahadasha", antarDasha: "Antardasha",
    planets: "Planet Positions",
    planet: "Planet",
    sign: "Rashi",
    house: "House",
    degree: "Degree",
    interpretation: "AI Jyotishi ka Vishleshan",
    interpNote:
      "AI vishleshan abhi available nahi hai — aapki Kundli save ho gayi hai, thodi der baad phir dekhein.",
    retryReading: "AI reading phir se laayein",
    retryingReading: "AI reading laayi ja rahi hai...",
    calcTitle: "Calculation summary",
    talkAstro: "Jyotishi se baat karein",
    freeChat: "First Chat FREE",
    download: "PDF Download",
    needLogin: "Kundli banane ke liye login karein",
    errorTitle: "Kripya check karein",
    freeLeft: "Free bachi",
    freeBadge: "Pehli 2 Kundli FREE",
    oneNextStep: "Ek agla kadam",
    worryChip: "Aapki chinta",
    limitOver: "Aapki 2 free Kundli poori ho gayi — aage badhne ke liye wallet mein recharge karein.",
    goWallet: "Wallet mein recharge karein",
    loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli nahi ban payi. Phir try karein.",
    until: "tak",
  },
  en: {
    title: "Online Kundli",
    subtitle: "Enter birth details — get an accurate Kundli",
    name: "Name",
    namePh: "Your name",
    dob: "Birth Date",
    tob: "Birth Time",
    pob: "Birth Place (City)",
    pobPh: "Type the city name",
    timeUnknown: "I don't know my birth time",
    consent:
      "I consent to my birth details being used to generate my Kundli.",
    generate: "Generate Kundli",
    generating: "Generating Kundli...",
    reset: "New Kundli",
    your: "Your Kundli",
    bornOn: "Born",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    dasha: "Current Dasha", mahaDasha: "Mahadasha", antarDasha: "Antardasha",
    planets: "Planet Positions",
    planet: "Planet",
    sign: "Sign",
    house: "House",
    degree: "Degree",
    interpretation: "AI Astrologer's Reading",
    interpNote:
      "The AI reading is not available right now — your Kundli is saved, please check again in a little while.",
    retryReading: "Try the AI reading again",
    retryingReading: "Getting the AI reading...",
    calcTitle: "Calculation summary",
    talkAstro: "Talk to astrologer",
    freeChat: "First Chat FREE",
    download: "Download PDF",
    needLogin: "Login to generate Kundli",
    errorTitle: "Please check",
    freeLeft: "Free left",
    freeBadge: "First 2 Kundlis FREE",
    oneNextStep: "One next step",
    worryChip: "Your worry",
    limitOver: "Your 2 free Kundlis are done — recharge your wallet to continue.",
    goWallet: "Recharge in Wallet",
    loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli could not be generated. Please try again.",
    until: "until",
  },
  // te / ta / kn / bn / mr / gu / ml — sourced from the old
  // app/kundli/page.tsx 10-language table (same strings, same keys);
  // keys not present there fall back to English per-key via t() below.
  te: {
    title: "జనన కుండలి", subtitle: "గీత జ్యోతిషి ద్వారా తయారు చేయబడింది",
    name: "పూర్తి పేరు", dob: "పుట్టిన తేదీ", tob: "పుట్టిన సమయం",
    pob: "పుట్టిన స్థలం", timeUnknown: "నాకు ఖచ్చితమైన పుట్టిన సమయం తెలియదు",
    consent: "నా జనన వివరాలను సురక్షితంగా నిల్వ చేయడానికి నేను సమ్మతిస్తున్నాను.",
    generate: "కుండలిని రూపొందించండి", generating: "లెక్కిస్తోంది...",
    reset: "మళ్లీ లెక్కించండి", lagna: "లగ్నం", moon: "రాశి",
    nakshatra: "నక్షత్రం", dasha: "ప్రస్తుత దశ", mahaDasha: "మహాదశ", antarDasha: "అంతర్దశ", planets: "గ్రహ స్థానాలు",
    planet: "గ్రహం", sign: "రాశి", house: "ఇల్లు",
    interpretation: "జ్యోతిష్య విశ్లేషణ", download: "PDF డౌన్‌లోడ్",
    talkAstro: "జ్యోతిషిని సంప్రదించండి", freeChat: "మొదటి చాట్ ఉచితం",
    namePh: "మీ పేరు", pobPh: "City పేరు type చేయండి",
    your: "మీ Kundli", bornOn: "పుట్టిన", degree: "డిగ్రీ",
    interpNote: "AI reading ఇప్పుడు అందుబాటులో లేదు — మీ Kundli సేవ్ అయింది, దయచేసి కొద్దిసేపట్లో మళ్ళీ చూడండి.",
    calcTitle: "లెక్కల సారాంశం", needLogin: "Kundli generate చేయడానికి Login చేయండి",
    errorTitle: "దయచేసి చూడండి", freeLeft: "Free మిగిలింది", freeBadge: "మొదటి 2 కుండలిలు FREE",
    oneNextStep: "తదుపరి ఒక అడుగు", worryChip: "మీ చింత",
    limitOver: "మీ 2 free Kundlis పూర్తయ్యాయి — కొనసాగడానికి మీ wallet ని recharge చేయండి.",
    goWallet: "Wallet లో Recharge చేయండి", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli generate చేయలేకపోయాం. దయచేసి మళ్ళీ ప్రయత్నించండి.", until: "వరకు",
  },
  ta: {
    title: "ஜனன ஜாதகம்", subtitle: "கீதா ஜோதிடரால் தயாரிக்கப்பட்டது",
    name: "முழு பெயர்", dob: "பிறந்த தேதி", tob: "பிறந்த நேரம்",
    pob: "பிறந்த இடம்", timeUnknown: "எனக்கு சரியான பிறந்த நேரம் தெரியாது",
    consent: "எனது பிறப்பு விவரங்களை பாதுகாப்பாக சேமிக்க நான் ஒப்புக்கொள்கிறேன்.",
    generate: "ஜாதகத்தை உருவாக்கு", generating: "கணக்கிடப்படுகிறது...",
    reset: "மீண்டும் கணக்கிடு", lagna: "லக்னம்", moon: "ராசி",
    nakshatra: "நட்சத்திரம்", dasha: "தற்போதைய தசை", mahaDasha: "மகாதசை", antarDasha: "அந்தர்தசை", planets: "கிரக நிலைகள்",
    planet: "கிரகம்", sign: "ராசி", house: "வீடு",
    interpretation: "ஜோதிட பகுப்பாய்வு", download: "PDF பதிவிறக்கம்",
    talkAstro: "ஜோதிடரிடம் பேசுங்கள்", freeChat: "முதல் அரட்டை இலவசம்",
    namePh: "உங்கள் பெயர்", pobPh: "City பெயரை type செய்யுங்கள்",
    your: "உங்கள் Kundli", bornOn: "பிறந்த", degree: "டிகிரி",
    interpNote: "AI reading இப்போது கிடைக்கவில்லை — உங்கள் Kundli சேமிக்கப்பட்டுள்ளது, தயவுசெய்து சிறிது நேரத்தில் மீண்டும் பாருங்கள்.",
    calcTitle: "கணக்கீட்டுச் சுருக்கம்", needLogin: "Kundli generate செய்ய Login செய்யுங்கள்",
    errorTitle: "தயவுசெய்து சரிபாருங்கள்", freeLeft: "Free மீதம்", freeBadge: "முதல் 2 ஜாதகங்கள் FREE",
    oneNextStep: "அடுத்த ஒரு படி", worryChip: "உங்கள் கவலை",
    limitOver: "உங்கள் 2 free Kundli-கள் முடிந்துவிட்டன — தொடர உங்கள் wallet-ஐ recharge செய்யுங்கள்.",
    goWallet: "Wallet-இல் Recharge செய்யுங்கள்", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli generate செய்ய முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.", until: "வரை",
  },
  kn: {
    title: "ಜನ್ಮ ಕುಂಡಲಿ", subtitle: "ಗೀತಾ ಜ್ಯೋತಿಷಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ",
    name: "ಪೂರ್ಣ ಹೆಸರು", dob: "ಹುಟ್ಟಿದ ದಿನಾಂಕ", tob: "ಹುಟ್ಟಿದ ಸಮಯ",
    pob: "ಹುಟ್ಟಿದ ಸ್ಥಳ", timeUnknown: "ನನಗೆ ನಿಖರವಾದ ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ",
    consent: "ನನ್ನ ಜನ್ಮ ವಿವರಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.",
    generate: "ಕುಂಡಲಿ ರಚಿಸಿ", generating: "ಲೆಕ್ಕಾಚಾರ ಮಾಡುತ್ತಿದೆ...",
    reset: "ಮತ್ತೆ ಲೆಕ್ಕಹಾಕಿ", lagna: "ಲಗ್ನ", moon: "ರಾಶಿ",
    nakshatra: "ನಕ್ಷತ್ರ", dasha: "ಪ್ರಸ್ತುತ ದಶೆ", mahaDasha: "ಮಹಾದಶೆ", antarDasha: "ಅಂತರ್ದಶೆ", planets: "ಗ್ರಹ ಸ್ಥಾನಗಳು",
    planet: "ಗ್ರಹ", sign: "ರಾಶಿ", house: "ಮನೆ",
    interpretation: "ಜ್ಯೋತಿಷ್ಯ ವಿಶ್ಲೇಷಣೆ", download: "PDF ಡೌನ್‌ಲೋಡ್",
    talkAstro: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", freeChat: "ಮೊದಲ ಚಾಟ್ ಉಚಿತ",
    namePh: "ನಿಮ್ಮ ಹೆಸರು", pobPh: "City ಹೆಸರನ್ನು type ಮಾಡಿ",
    your: "ನಿಮ್ಮ Kundli", bornOn: "ಜನನ", degree: "ಡಿಗ್ರಿ",
    interpNote: "AI reading ಈಗ ಲಭ್ಯವಿಲ್ಲ — ನಿಮ್ಮ Kundli ಉಳಿಸಲಾಗಿದೆ, ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.",
    calcTitle: "ಲೆಕ್ಕದ ಸಾರಾಂಶ", needLogin: "Kundli generate ಮಾಡಲು Login ಮಾಡಿ",
    errorTitle: "ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ", freeLeft: "Free ಉಳಿದಿದೆ", freeBadge: "ಮೊದಲ 2 ಕುಂಡಲಿಗಳು FREE",
    oneNextStep: "ಮುಂದಿನ ಒಂದು ಹೆಜ್ಜೆ", worryChip: "ನಿಮ್ಮ ಚಿಂತೆ",
    limitOver: "ನಿಮ್ಮ 2 free Kundli ಗಳು ಮುಗಿದಿವೆ — ಮುಂದುವರಿಯಲು ನಿಮ್ಮ wallet recharge ಮಾಡಿ.",
    goWallet: "Wallet ನಲ್ಲಿ Recharge ಮಾಡಿ", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli generate ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", until: "ವರೆಗೆ",
  },
  bn: {
    title: "জন্ম কুণ্ডলী", subtitle: "গীতা জ্যোতিষী দ্বারা তৈরি",
    name: "পুরো নাম", dob: "জন্ম তারিখ", tob: "জন্ম সময়",
    pob: "জন্মস্থান", timeUnknown: "আমি আমার সঠিক জন্ম সময় জানি না",
    consent: "আমার জন্ম বিবরণ সুরক্ষিতভাবে সংরক্ষণ করতে আমি সম্মত।",
    generate: "কুণ্ডলী তৈরি করুন", generating: "গণনা করা হচ্ছে...",
    reset: "আবার গণনা করুন", lagna: "লগ্ন", moon: "রাশি",
    nakshatra: "নক্ষত্র", dasha: "বর্তমান দশা", mahaDasha: "মহাদশা", antarDasha: "অন্তর্দশা", planets: "গ্রহের অবস্থান",
    planet: "গ্রহ", sign: "রাশি", house: "ঘর",
    interpretation: "জ্যোতিষ বিশ্লেষণ", download: "PDF ডাউনলোড",
    talkAstro: "জ্যোতিষীর সাথে কথা বলুন", freeChat: "প্রথম চ্যাট ফ্রি",
    namePh: "আপনার নাম", pobPh: "City-র নাম type করুন",
    your: "আপনার Kundli", bornOn: "জন্ম", degree: "ডিগ্রি",
    interpNote: "AI reading এখন পাওয়া যাচ্ছে না — আপনার Kundli সংরক্ষিত হয়েছে, অনুগ্রহ করে কিছুক্ষণ পরে আবার দেখুন।",
    calcTitle: "হিসাবের সারাংশ", needLogin: "Kundli generate করতে Login করুন",
    errorTitle: "অনুগ্রহ করে দেখুন", freeLeft: "Free বাকি", freeBadge: "প্রথম 2টি কুণ্ডলী FREE",
    oneNextStep: "পরের একটি ধাপ", worryChip: "আপনার চিন্তা",
    limitOver: "আপনার 2টি free Kundli শেষ হয়ে গেছে — চালিয়ে যেতে আপনার wallet recharge করুন।",
    goWallet: "Wallet-এ Recharge করুন", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli তৈরি করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।", until: "পর্যন্ত",
  },
  mr: {
    title: "जन्म कुंडली", subtitle: "गीता ज्योतिषी यांनी तयार केली",
    name: "पूर्ण नाव", dob: "जन्म तारीख", tob: "जन्म वेळ",
    pob: "जन्मस्थान", timeUnknown: "मला माझी नेमकी जन्मवेळ माहित नाही",
    consent: "माझे जन्म तपशील सुरक्षितपणे संग्रहित करण्यास मी संमती देतो/देते.",
    generate: "कुंडली तयार करा", generating: "गणना करत आहे...",
    reset: "पुन्हा गणना करा", lagna: "लग्न", moon: "राशी",
    nakshatra: "नक्षत्र", dasha: "सध्याची दशा", mahaDasha: "महादशा", antarDasha: "अंतर्दशा", planets: "ग्रहांची स्थिती",
    planet: "ग्रह", sign: "राशी", house: "घर",
    interpretation: "ज्योतिष विश्लेषण", download: "PDF डाउनलोड",
    talkAstro: "ज्योतिषाशी बोला", freeChat: "पहिली चॅट मोफत",
    namePh: "तुमचं नाव", pobPh: "शहराचं नाव लिहा",
    your: "तुमची कुंडली", bornOn: "जन्म", degree: "डिग्री",
    interpNote: "AI वाचन सध्या उपलब्ध नाही — तुमची कुंडली जतन झाली आहे, कृपया थोड्या वेळाने पुन्हा तपासा.",
    calcTitle: "मोजणीचा सारांश", needLogin: "कुंडली तयार करण्यासाठी लॉगिन करा",
    errorTitle: "कृपया तपासा", freeLeft: "मोफत शिल्लक", freeBadge: "पहिल्या 2 कुंडल्या FREE",
    oneNextStep: "पुढचं एक पाऊल", worryChip: "तुमची चिंता",
    limitOver: "तुमची मोफत कुंडलीची मर्यादा संपली आहे — पुढे जाण्यासाठी तुमचं वॉलेट रिचार्ज करा.",
    goWallet: "वॉलेटमध्ये रिचार्ज करा", loginMethods: "Google • Email • Phone OTP",
    genError: "कुंडली तयार करता आली नाही. कृपया पुन्हा प्रयत्न करा.", until: "पर्यंत",
  },
  gu: {
    title: "જન્મ કુંડળી", subtitle: "ગીતા જ્યોતિષી દ્વારા તૈયાર",
    name: "પૂરું નામ", dob: "જન્મ તારીખ", tob: "જન્મ સમય",
    pob: "જન્મ સ્થળ", timeUnknown: "મને મારો સચોટ જન્મ સમય ખબર નથી",
    consent: "હું મારી જન્મ વિગતો સુરક્ષિત રીતે સંગ્રહિત કરવા માટે સંમતિ આપું છું.",
    generate: "કુંડળી બનાવો", generating: "ગણતરી થઈ રહી છે...",
    reset: "ફરી ગણતરી કરો", lagna: "લગ્ન", moon: "રાશિ",
    nakshatra: "નક્ષત્ર", dasha: "વર્તમાન દશા", mahaDasha: "મહાદશા", antarDasha: "અંતર્દશા", planets: "ગ્રહોની સ્થિતિ",
    planet: "ગ્રહ", sign: "રાશિ", house: "ઘર",
    interpretation: "જ્યોતિષ વિશ્લેષણ", download: "PDF ડાઉનલોડ",
    talkAstro: "જ્યોતિષી સાથે વાત કરો", freeChat: "પ્રથમ ચેટ મફત",
    namePh: "તમારું નામ", pobPh: "City નું નામ type કરો",
    your: "તમારી Kundli", bornOn: "જન્મ", degree: "ડિગ્રી",
    interpNote: "AI reading અત્યારે ઉપલબ્ધ નથી — તમારી Kundli સાચવાઈ ગઈ છે, કૃપા કરીને થોડી વારમાં ફરી તપાસો.",
    calcTitle: "ગણતરીનો સારાંશ", needLogin: "Kundli generate કરવા Login કરો",
    errorTitle: "કૃપા કરીને તપાસો", freeLeft: "Free બાકી", freeBadge: "પહેલી 2 કુંડળી FREE",
    oneNextStep: "આગળનું એક પગલું", worryChip: "તમારી ચિંતા",
    limitOver: "તમારી 2 free Kundli પૂરી થઈ ગઈ છે — આગળ વધવા માટે તમારું wallet recharge કરો.",
    goWallet: "Wallet માં Recharge કરો", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli generate થઈ શકી નહીં. કૃપા કરીને ફરી પ્રયત્ન કરો.", until: "સુધી",
  },
  ml: {
    title: "ജന്മ കുണ്ഡലി", subtitle: "ഗീത ജ്യോതിഷി തയ്യാറാക്കിയത്",
    name: "മുഴുവൻ പേര്", dob: "ജനന തീയതി", tob: "ജനന സമയം",
    pob: "ജനന സ്ഥലം", timeUnknown: "എനിക്ക് കൃത്യമായ ജനന സമയം അറിയില്ല",
    consent: "എന്റെ ജനന വിവരങ്ങൾ സുരക്ഷിതമായി സൂക്ഷിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.",
    generate: "കുണ്ഡലി സൃഷ്ടിക്കുക", generating: "കണക്കാക്കുന്നു...",
    reset: "വീണ്ടും കണക്കാക്കുക", lagna: "ലഗ്നം", moon: "രാശി",
    nakshatra: "നക്ഷത്രം", dasha: "നിലവിലെ ദശ", mahaDasha: "മഹാദശ", antarDasha: "അന്തർദശ", planets: "ഗ്രഹ സ്ഥാനങ്ങൾ",
    planet: "ഗ്രഹം", sign: "രാശി", house: "ഭാവം",
    interpretation: "ജ്യോതിഷ വിശകലനം", download: "PDF ഡൗൺലോഡ്",
    talkAstro: "ജ്യോതിഷിയോട് സംസാരിക്കുക", freeChat: "ആദ്യ ചാറ്റ് സൗജന്യം",
    namePh: "നിങ്ങളുടെ പേര്", pobPh: "City യുടെ പേര് type ചെയ്യൂ",
    your: "നിങ്ങളുടെ Kundli", bornOn: "ജനനം", degree: "ഡിഗ്രി",
    interpNote: "AI reading ഇപ്പോൾ ലഭ്യമല്ല — നിങ്ങളുടെ Kundli സേവ് ചെയ്തിട്ടുണ്ട്, ദയവായി കുറച്ച് കഴിഞ്ഞ് വീണ്ടും നോക്കൂ.",
    calcTitle: "കണക്കുകൂട്ടലിന്റെ സംഗ്രഹം", needLogin: "Kundli generate ചെയ്യാൻ Login ചെയ്യൂ",
    errorTitle: "ദയവായി പരിശോധിക്കൂ", freeLeft: "Free ബാക്കി", freeBadge: "ആദ്യത്തെ 2 ജാതകങ്ങൾ FREE",
    oneNextStep: "അടുത്ത ഒരു ഘട്ടം", worryChip: "നിങ്ങളുടെ വിഷമം",
    limitOver: "നിങ്ങളുടെ 2 free Kundli കഴിഞ്ഞു — തുടരാൻ നിങ്ങളുടെ wallet recharge ചെയ്യൂ.",
    goWallet: "Wallet ൽ Recharge ചെയ്യൂ", loginMethods: "Google • Email • Phone OTP",
    genError: "Kundli generate ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കൂ.", until: "വരെ",
  },
};

// ---------- Types ----------
interface ChartData {
  lagna: { rashiName: string; rashiNameHi: string; degreeInSign: number };
  moonSign: { rashiName: string; rashiNameHi: string };
  nakshatra: { name: string; pada: number };
  currentDasha: {
    maha: string;
    mahaUntil: string;
    antar: string;
    antarUntil: string;
  } | null;
  planets: {
    planet: string;
    longitude: number;
    rashi: string;
    rashiName: string;
    degreeInSign: number;
    house: number;
    nakshatra: string;
    retrograde: boolean;
  }[];
}
interface FormData {
  name: string;
  dob: string;
  time: string;
  place: string;
  timeUnknown: boolean;
}

// ---------- Helpers ----------
// DD/MM/YYYY — the format Indian users read, not the raw YYYY-MM-DD
// the browser date input stores.
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

// "14:30" → "2:30 PM" for display and for the chat draft.
function formatTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

export default function KundliClient() {
  const { me, lang, theme } = useApp();
  const router = useRouter();
  // Per-key fallback: a language with only some keys translated still
  // shows English for the rest, never the raw key name.
  const t = (k: string) =>
    dict[lang as LangKey]?.[k] ?? dict.en[k] ?? k;
  const isGuest = me?.user?.isGuest ?? true;

  const [formData, setFormData] = useState<FormData>({
    name: "",
    dob: "",
    time: "",
    place: "",
    timeUnknown: false,
  });
  // "Birth time unknown" → 12:00 is assumed (FAQ). One place, used by
  // the form, the POST body, the result header and the chat draft.
  const effectiveTime = formData.timeUnknown ? "12:00" : formData.time;
  const [worry, setWorry] = useState<KundliWorryId | null>(null);
  const [chart, setChart] = useState<ChartData | null>(null);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [interpretationStatus, setInterpretationStatus] = useState<string | null>(null);
  const [retryingInterpretation, setRetryingInterpretation] = useState(false);
  const [calculatedReport, setCalculatedReport] = useState<string | null>(null);
  const [freeLeft, setFreeLeft] = useState<number | string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [consentError, setConsentError] = useState("");
  const [consent, setConsent] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);

  const isDark = theme === "dark";
  const bg = isDark ? "bg-[#0b0f1a]" : "bg-[#f8f9fc]";
  const card = isDark ? "bg-[#151b2d]" : "bg-white";
  const card2 = isDark ? "bg-[#1a2138]" : "bg-[#f0f2f8]";
  const text = isDark ? "text-white" : "text-slate-900";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const border = isDark ? "border-white/10" : "border-slate-200";
  const inputCls = isDark
    ? "bg-[#0f1526] border-white/10 text-white placeholder:text-slate-500"
    : "bg-white border-slate-300 text-slate-900";

  // ---------- Restore saved form + worry, then load a saved Kundli ----------
  useEffect(() => {
    try {
      const savedForm = sessionStorage.getItem(FORM_KEY);
      if (savedForm) {
        const parsed = JSON.parse(savedForm) as Partial<FormData>;
        setFormData((prev) => ({ ...prev, ...parsed }));
      }
      const savedWorry = sessionStorage.getItem(WORRY_KEY);
      if (savedWorry && (KUNDLI_WORRY_IDS as string[]).includes(savedWorry)) {
        setWorry(savedWorry as KundliWorryId);
      }
    } catch {
      // Saved details are a convenience, never a blocker.
    }

    fetch(`/api/kundli?lang=${lang}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.birth) {
          setFormData((prev) => ({
            ...prev,
            name: data.birth.name || prev.name,
            dob: data.birth.dob || prev.dob,
            time: data.birth.birthTime || prev.time,
            place: data.birth.birthPlace || prev.place,
            timeUnknown: data.birth.isBirthTimeUnknown === true ? true : prev.timeUnknown,
          }));
        }
        if (data.chart) setChart(data.chart);
        // GET now returns the cached interpretation, so a returning
        // user no longer loses their AI reading on reload.
        if (data.interpretation) setInterpretation(data.interpretation);
        if (data.interpretationStatus) setInterpretationStatus(data.interpretationStatus);
        if (data.calculatedReport) setCalculatedReport(data.calculatedReport);
        if (data.freeLeft !== undefined) setFreeLeft(data.freeLeft);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Login redirect (guest) — saves the form first ----------
  // Matching pattern: a guest fills the form, taps Generate, and is sent
  // to login WITH their details saved — nothing typed is lost.
  const saveFormAndWorry = () => {
    try {
      sessionStorage.setItem(FORM_KEY, JSON.stringify(formData));
      if (worry) sessionStorage.setItem(WORRY_KEY, worry);
      else sessionStorage.removeItem(WORRY_KEY);
    } catch {
      // Storage failing must not block login.
    }
  };

  const goLogin = () => {
    saveFormAndWorry();
    router.push(`/login?redirect=/${lang}/kundli`);
  };

  // ---------- Wallet redirect (limit over) — saves the form first ----------
  // Before this, the 402 redirect went to the wallet WITHOUT saving the
  // form, so after recharge the user came back to an empty form and had
  // to type everything again — it felt like "Generate does nothing".
  const goWallet = () => {
    saveFormAndWorry();
    router.push("/wallet?reason=kundli_limit");
  };

  const setWorryAndSave = (w: KundliWorryId) => {
    setWorry(w);
    try {
      sessionStorage.setItem(WORRY_KEY, w);
    } catch {
      // ignore
    }
  };

  // ---------- Submit ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setFormError("");
    setConsentError("");

    // Manual validation — the form has noValidate, so an empty form
    // shows this on-page sentence instead of a browser popup.
    // "Birth time unknown" exempts the time field (12:00 is assumed);
    // without this the checkbox could never submit.
    if (!formData.name.trim() || !formData.dob || (!formData.timeUnknown && !formData.time) || !formData.place.trim()) {
      setFormError(kundliEmptyFormError(lang));
      return;
    }
    if (!consent) {
      setConsentError(kundliConsentError(lang));
      return;
    }

    // Guests are NOT silently redirected before they see the form:
    // they saw the warm warning above it, filled it, and now go to
    // login — with everything saved, so they return to this same page.
    if (isGuest) {
      goLogin();
      return;
    }

    // SANNI rule (2026-12-03): Generate par pehle WALLET check karo
    // (fresh /api/me) — free 0 + balance charge se kam ho, tabhi Wallet;
    // balance hai to seedha API call. /api/me fail ho to bhi aage badho —
    // server 402 se faisla karega, button kabhi dead nahi hoga.
    // The form is saved first (see goWallet), so after recharge it is
    // still filled in.
    if (freeLeft === 0) {
      const canProceed = await walletAllowsPaidUse("kundli");
      if (!canProceed) {
        goWallet();
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch("/api/kundli", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          dateOfBirth: formData.dob,
          timeOfBirth: effectiveTime,
          placeOfBirth: formData.place,
          isBirthTimeUnknown: formData.timeUnknown,
          consent,
          language: lang,
        }),
      });
      const data = await res.json();

      if (res.status === 402) {
        // 3rd+ generation, wallet balance below the per-generation price — recharge, then come back.
        // Form is saved first (see goWallet), so nothing is lost.
        goWallet();
        return;
      }
      if (res.status === 401) {
        goLogin();
        return;
      }
      if (!res.ok) {
        setError(data.error || t("genError"));
        return;
      }

      setChart(data.chart);
      setInterpretation(data.interpretation ?? null);
      setInterpretationStatus(data.interpretationStatus ?? null);
      setCalculatedReport(data.calculatedReport ?? null);
      if (data.freeLeft !== undefined) setFreeLeft(data.freeLeft);
      saveFormAndWorry();
      // Keep the result visible even on a short screen.
      setTimeout(() => {
        document.getElementById("kundli-result")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError(t("genError"));
    } finally {
      setLoading(false);
    }
  };

  // ---------- Chat draft (editable, never auto-sent) ----------
  const handleChatNow = () => {
    if (!chart) return;
    const summary = buildChatSummary(
      "kundli",
      {
        name: formData.name,
        dob: formatDate(formData.dob),
        time: formatTime12h(effectiveTime),
        place: formData.place,
        lagna: displayRashi(chart.lagna.rashiName, lang),
        lagnaDegree: chart.lagna.degreeInSign,
        moonSign: displayRashi(chart.moonSign.rashiName, lang),
        nakshatra: displayNakshatra(chart.nakshatra.name, lang),
        nakshatraPada: chart.nakshatra.pada,
        dashaMaha: chart.currentDasha
          ? displayPlanet(chart.currentDasha.maha, lang)
          : undefined,
        dashaAntar: chart.currentDasha
          ? displayPlanet(chart.currentDasha.antar, lang)
          : undefined,
        planets: chart.planets.map((p) => ({
          planet: displayPlanet(p.planet, lang),
          rashi: displayRashi(p.rashiName, lang),
          house: p.house,
          degree: p.degreeInSign,
        })),
        worry: worry ? kundliWorryLabel(worry, lang) : undefined,
      },
      lang,
    );
    saveChatContext("kundli", summary, lang);
    router.push(chatRouteForTool("kundli"));
  };

  // ---------- PDF ----------
  const handleDownloadPdf = () => {
    // Print CSS (app/globals.css @media print) shows ONLY #kundli-result:
    // no header, no bottom nav, no wallet pill, no buttons, no FAQ,
    // no footer — one clean A4 document, never the whole mobile screen.
    window.print();
  };

  // The AI reading can fail once (quota / overload) and still be saved
  // as "not available" — this re-asks the server, which regenerates it
  // from the saved chart. No new Kundli, no new charge.
  const handleRetryInterpretation = async () => {
    if (!chart || retryingInterpretation) return;
    setRetryingInterpretation(true);
    try {
      const res = await fetch(`/api/kundli?lang=${lang}`);
      if (res.ok) {
        const data = await res.json();
        if (data.interpretation) setInterpretation(data.interpretation);
        if (data.interpretationStatus) setInterpretationStatus(data.interpretationStatus);
      }
    } catch {
      // The note stays; the user can try again.
    } finally {
      setRetryingInterpretation(false);
    }
  };

  const resetForm = () => {
    setChart(null);
    setInterpretation(null);
    setInterpretationStatus(null);
    setCalculatedReport(null);
    setError("");
    setFormError("");
    setConsentError("");
    setConsent(false);
    try {
      sessionStorage.removeItem(FORM_KEY);
    } catch {
      // ignore
    }
  };

  const faq = kundliFaq(lang);

  // ---------- Render ----------
  return (
    <div id="kundli-page-root" className={`min-h-screen ${bg} ${text} pb-24`}>
      <SiteHeader />

      <div id="kundli-page" className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="no-print flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{t("title")}</h1>
            <p className={`${muted} mt-1 text-sm sm:text-base`}>{t("subtitle")}</p>
          </div>
          <div className="flex items-center gap-2">
            {freeLeft !== null && freeLeft !== "unlimited" && (
              <span className="text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">
                {t("freeLeft")}: {freeLeft}/2
              </span>
            )}
            {freeLeft === null && (
              <span className="text-xs px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold">
                {t("freeBadge")}
              </span>
            )}
          </div>
        </div>

        {/* Hook — the user's worry comes before the form */}
        {!chart && (
          <p className="mt-5 text-base sm:text-lg leading-relaxed">{kundliHook(lang).title} — {kundliHook(lang).sub}</p>
        )}

        {/* Worry picker — before the form, persists after login */}
        {!chart && (
          <section className="mt-5" aria-label={kundliWorryQuestion(lang)}>
            <p className="font-semibold mb-2">{kundliWorryQuestion(lang)}</p>
            <div className="flex flex-wrap gap-2">
              {KUNDLI_WORRY_IDS.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWorryAndSave(w)}
                  aria-pressed={worry === w}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    worry === w
                      ? "bg-[#ff6b00] text-white border-[#ff6b00]"
                      : `${card} ${border} hover:border-[#ff8a00]`
                  }`}
                >
                  {kundliWorryLabel(w, lang)}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Warm login warning for guests — BEFORE the submit button, with the form still visible */}
        {!chart && isGuest && (
          <div className="mt-5 p-4 rounded-2xl border border-amber-400/50 bg-amber-500/10">
            <p className="text-sm leading-relaxed">{kundliLoginWarning(lang)}</p>
            <p className="mt-2 text-xs font-semibold text-amber-600">{t("loginMethods")}</p>
            <button
              type="button"
              onClick={goLogin}
              className="mt-3 px-5 py-2.5 rounded-xl bg-[#ff6b00] text-white text-sm font-semibold"
            >
              {t("needLogin")}
            </button>
          </div>
        )}

        {/* Free limit over — sirf tabhi dikhao jab free 0 AUR wallet
            balance bhi charge se kam ho (balance hai to ye box nahi —
            user seedha Generate kar sakta hai). Wallet button tabhi,
            jab sach me recharge chahiye, taaki button kabhi dead na lage. */}
        {!chart && needsWalletRedirect(freeLeft, me?.user?.walletBalancePaise, "kundli", me?.user?.premiumUntil) && (
          <div className="mt-5 p-4 rounded-2xl border border-[#ff8a00]/50 bg-[#ff6b00]/10">
            <p className="text-sm font-semibold leading-relaxed">{t("limitOver")}</p>
            <button
              type="button"
              onClick={goWallet}
              className="mt-3 px-5 py-2.5 rounded-xl bg-[#ff6b00] text-white text-sm font-semibold"
            >
              {t("goWallet")}
            </button>
          </div>
        )}

        {/* Form */}
        {!chart && (
          <form onSubmit={handleSubmit} noValidate className={`mt-6 ${card} border ${border} rounded-2xl p-5 sm:p-6 space-y-4`}>
            <div>
              <label className="block text-sm font-medium mb-1">{t("name")}</label>
              <input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t("namePh")}
                className={`w-full px-4 py-3 rounded-xl border ${inputCls}`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t("dob")}</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border ${inputCls}`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t("tob")}</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  disabled={formData.timeUnknown}
                  className={`w-full px-4 py-3 rounded-xl border ${inputCls} ${formData.timeUnknown ? "opacity-50" : ""}`}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">{t("pob")}</label>
              <CitySearchInput
                value={formData.place}
                placeholder={t("pobPh")}
                onChange={(v: string) => setFormData({ ...formData, place: v })}
                onSelect={(city: any) => {
                  setFormData((prev) => ({ ...prev, place: city.name }));
                }}
                className={`w-full px-4 py-3 rounded-xl border ${inputCls}`}
              />
            </div>

            <label className="flex items-start gap-2 text-sm leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                checked={formData.timeUnknown}
                onChange={(e) => setFormData({ ...formData, timeUnknown: e.target.checked })}
                className="mt-1 accent-[#ff6b00]"
              />
              <span>{t("timeUnknown")}</span>
            </label>

            <label className="flex items-start gap-2 text-sm leading-relaxed cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  if (e.target.checked) setConsentError("");
                }}
                className="mt-1 accent-[#ff6b00]"
              />
              <span>{t("consent")}</span>
            </label>

            {formError && (
              <p role="alert" className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                {formError}
              </p>
            )}
            {consentError && (
              <p role="alert" className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                {consentError}
              </p>
            )}
            {error && (
              <p role="alert" className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#ff6b00] hover:bg-[#e65c00] text-white font-semibold disabled:opacity-60"
            >
              {loading ? t("generating") : t("generate")}
            </button>
          </form>
        )}

        {/* Result */}
        {chart && (
          <>
          <div id="kundli-result" ref={pdfRef} className="mt-6 space-y-5">
            {/* Reassurance first — before any chart number */}
            <div className={`p-5 rounded-2xl border ${border} ${card}`}>
              <p className="text-base sm:text-lg leading-relaxed">{kundliReassurance(lang)}</p>
              {worry && (
                <span className="inline-block mt-3 text-xs px-3 py-1.5 rounded-full bg-[#ff6b00]/10 text-[#ff6b00] font-semibold">
                  {t("worryChip")}: {kundliWorryLabel(worry, lang)}
                </span>
              )}
            </div>

            <div className={`p-5 rounded-2xl border ${border} ${card}`}>
              <h2 className="text-xl font-bold">
                {t("your")} — {formData.name || "—"}
              </h2>
              <p className={`${muted} text-sm mt-1`}>
                {t("bornOn")}: {formData.dob ? formatDate(formData.dob) : "—"}
                {effectiveTime ? ` · ${formatTime12h(effectiveTime)}` : ""}
                {formData.place ? ` · ${formData.place}` : ""}
              </p>

              {/* Chart tiles — now with the computed detail that was hidden before */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
                <div className={`${card2} rounded-xl p-4`}>
                  <p className={`${muted} text-xs`}>{t("lagna")}</p>
                  <p className="font-bold mt-1">
                    {displayRashi(chart.lagna.rashiName, lang)}
                  </p>
                  <p className={`${muted} text-xs mt-1`}>{chart.lagna.degreeInSign}°</p>
                </div>
                <div className={`${card2} rounded-xl p-4`}>
                  <p className={`${muted} text-xs`}>{t("moon")}</p>
                  <p className="font-bold mt-1">
                    {displayRashi(chart.moonSign.rashiName, lang)}
                  </p>
                </div>
                <div className={`${card2} rounded-xl p-4`}>
                  <p className={`${muted} text-xs`}>{t("nakshatra")}</p>
                  <p className="font-bold mt-1">
                    {displayNakshatra(chart.nakshatra.name, lang)}
                  </p>
                  <p className={`${muted} text-xs mt-1`}>Pada {chart.nakshatra.pada}</p>
                </div>
                <div className={`${card2} rounded-xl p-4`}>
                  <p className={`${muted} text-xs`}>{t("dasha")}</p>
                  {chart.currentDasha ? (
                    <>
                      <p className="font-bold mt-1">
                        {displayPlanet(chart.currentDasha.maha, lang)} {t("mahaDasha")}
                      </p>
                      <p className={`${muted} text-xs mt-1`}>
                        {displayPlanet(chart.currentDasha.antar, lang)} {t("antarDasha")} · {formatDate(chart.currentDasha.antarUntil)} {t("until")}
                      </p>
                    </>
                  ) : (
                    <p className="font-bold mt-1">—</p>
                  )}
                </div>
              </div>

              {/* Hard terms, explained in one line */}
              <p className={`${muted} text-xs mt-4 leading-relaxed`}>{(["lagna", "rashi", "nakshatra", "dasha"] as const).map((term) => kundliTermGloss(term, lang)).join(" · ")}</p>
            </div>

            {/* Planets */}
            <div className={`p-5 rounded-2xl border ${border} ${card}`}>
              <h3 className="font-bold text-lg mb-3">{t("planets")}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className={`${muted} text-left`}>
                      <th className="py-2 pr-3 font-medium">{t("planet")}</th>
                      <th className="py-2 pr-3 font-medium">{t("sign")}</th>
                      <th className="py-2 pr-3 font-medium">{t("house")}</th>
                      <th className="py-2 font-medium">{t("degree")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chart.planets.map((p) => (
                      <tr key={p.planet} className={`border-t ${border}`}>
                        <td className="py-2 pr-3 font-medium">
                          {displayPlanet(p.planet, lang)}
                          {p.retrograde ? " (R)" : ""}
                        </td>
                        <td className="py-2 pr-3">
                          {displayRashi(p.rashiName, lang)}
                        </td>
                        <td className="py-2 pr-3">{p.house}</td>
                        <td className="py-2">{p.degreeInSign}°</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI interpretation — or an honest note when it is missing */}
            <div className={`p-5 rounded-2xl border ${border} ${card}`}>
              <h3 className="font-bold text-lg mb-2">{t("interpretation")}</h3>
              {interpretation ? (
                <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{interpretation}</p>
              ) : (
                <>
                  <p className="text-sm leading-relaxed">{t("interpNote")}</p>
                  <button
                    type="button"
                    onClick={handleRetryInterpretation}
                    disabled={retryingInterpretation}
                    className="mt-3 px-5 py-2.5 rounded-xl bg-[#ff6b00] text-white text-sm font-semibold disabled:opacity-60"
                  >
                    {retryingInterpretation ? t("retryingReading") : t("retryReading")}
                  </button>
                </>
              )}
            </div>

            {/* Calculated summary — the deterministic chart text, now actually shown */}
            {calculatedReport && (
              <div className={`p-5 rounded-2xl border ${border} ${card}`}>
                <h3 className="font-bold text-lg mb-2">{t("calcTitle")}</h3>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{calculatedReport}</p>
              </div>
            )}

            {/* One next step only */}
            <div className="p-5 rounded-2xl border border-[#ff8a00]/40 bg-[#ff6b00]/10">
              <p className="font-semibold mb-1">{t("oneNextStep")}</p>
              <p className="text-sm leading-relaxed">{kundliNextStepFor(worry, lang)}</p>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <button
                onClick={handleChatNow}
                className="flex-1 min-w-[220px] py-3.5 rounded-xl bg-[#ff6b00] hover:bg-[#e65c00] text-white font-semibold"
              >
                {t("talkAstro")} — {t("freeChat")}
              </button>
              <button
                onClick={handleDownloadPdf}
                className={`px-5 py-3.5 rounded-xl border ${border} ${card} font-semibold`}
              >
                {t("download")}
              </button>
              <button
                onClick={resetForm}
                className={`px-5 py-3.5 rounded-xl border ${border} ${card} font-semibold`}
              >
                {t("reset")}
              </button>
            </div>

            <ShareResultCard
              title={t("title")}
              highlight={`${t("lagna")}: ${displayRashi(chart.lagna.rashiName, lang)} • ${t("moon")}: ${displayRashi(chart.moonSign.rashiName, lang)} • ${t("nakshatra")}: ${displayNakshatra(chart.nakshatra.name, lang)}`}
              lang={lang}
            />

            {/* PDF branding — inside #kundli-result, so it prints at the end
                of the PDF and shows who made this Kundli: GitaTalk. */}
            <p className="text-center text-xs text-gray-500 pt-2">
              {kundliPdfCredit(lang)}
            </p>
          </div>
          {/* Review prompt (2026-12-05): halka link, result ke neeche —
              koi popup nahi. #kundli-result ke BAHAR hai, isliye PDF me
              nahi aata (print CSS sirf #kundli-result dikhata hai). */}
          <ReviewPrompt tool="kundli" lang={lang} />
          </>
        )}

        {/* FAQ + footer — ALWAYS below the form AND below the result */}
        <section className="mt-10 no-print">
          <h2 className="text-lg font-bold mb-3">{faq.introTitle}</h2>
          <p className={`${muted} text-sm leading-relaxed mb-4`}>{faq.introBody}</p>
          <div className="space-y-3">
            {faq.faqs.map((f) => (
              <details key={f.q} className={`${card} border ${border} rounded-xl px-4 py-3`}>
                <summary className="font-medium cursor-pointer text-sm">{f.q}</summary>
                <p className={`${muted} text-sm leading-relaxed mt-2`}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <footer className={`no-print mt-10 pt-5 border-t ${border} text-sm ${muted} flex flex-wrap gap-x-6 gap-y-2`}>
          <Link href={`/${lang}/privacy-policy`} className="hover:underline">Privacy Policy</Link>
          <Link href={`/${lang}/terms`} className="hover:underline">Terms</Link>
          <Link href={`/${lang}/contact`} className="hover:underline">Contact</Link>
          <span className="ml-auto">© 2026 GitaTalk</span>
        </footer>
      </div>
      <SiteBottomNav active={null} />
    </div>
  );
}
