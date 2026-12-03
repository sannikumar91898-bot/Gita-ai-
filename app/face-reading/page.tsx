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
      limitTitle: "आपकी 2 free reading पूरी हो गई है!", limitSub: "कोई जल्दी नहीं है — जब मन करे, ₹2/स्कैन से आगे बढ़ सकते हैं।", chatFree: "ज्योतिषी से फ्री बात करें", recharge: "वॉलेट रिचार्ज करें", close: "बंद करें", chatNow: "इस रिपोर्ट पर ज्योतिषी से बात करें", errNotFace: "आपने जो फोटो भेजी है वह चेहरे की नहीं लग रही। कृपया साफ चेहरे की फोटो भेजें।", privacyNote: "आपकी फोटो सुरक्षित है – सर्वर पर सेव नहीं होती।", reassure: "आपका चेहरा आपकी कहानी है — जो भी दिखे, वह एक मार्गदर्शन है, फैसला नहीं। एक-एक कदम, शांति से।", loginWarning: "फेस रीडिंग के लिए लॉगिन करें — Google, Email या Phone OTP से लॉगिन करें। पहली 2 रीडिंग फ्री हैं, उसके बाद सिर्फ ₹2।", worryQuestion: "आज किस बात की चिंता है?", worryChip: "आपकी चिंता", scansLeft: "बचे हुए फ्री स्कैन"
    },
    hinglish: {
      title: "Face Reading", subtitle: "Vedic Analysis", free: "FREE", errorTitle: "Error", errSize: "Photo 10MB se chhoti honi chahiye.", errType: "Sirf JPG, PNG ya WEBP upload karein.", uploadTitle: "Apna photo upload karein", uploadDesc: "Aapke chehre ke lakshan aapke bhagya ki disha batate hain (Sirf face ki clear photo daalein, Max 10MB)", chooseBtn: "Choose Photo", complete: "Analysis Complete", talkAstro: "Talk to Astrologer — FREE", tryAnother: "Try another photo", bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Apni samasya ka samadhan paayein – Pehli Chat FREE", home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      limitTitle: "Aapki 2 free reading poori ho gayi hai!", limitSub: "Koi jaldi nahi hai — jab mann kare, ₹2/scan se aage badh sakte hain.", chatFree: "Jyotishi se Free baat karein", recharge: "Wallet Recharge", close: "Band karein", chatNow: "Is report par jyotishi se baat karein", errNotFace: "Aapne jo photo bheji hai wo chehre ki nahi lag rahi. Kripya saaf chehre ki photo bhejein.", privacyNote: "Aapki photo safe hai – server par save nahi hoti.", reassure: "Aapka chehra aapki kahani hai — jo bhi dikhe, woh ek guidance hai, faisla nahi. Ek-ek kadam, shaanti se.", loginWarning: "Face Reading ke liye login karein — Google, Email ya Phone OTP se login karein. Pehli 2 reading FREE hain, uske baad sirf ₹2.", worryQuestion: "Aaj kis baat ki chinta hai?", worryChip: "Aapki chinta", scansLeft: "Free Scans Bache Hain"
    },
    en: {
      title: "Face Reading", subtitle: "Vedic Analysis", free: "FREE", errorTitle: "Error", errSize: "Photo must be under 10MB.", errType: "Only JPG, PNG or WEBP are supported.", uploadTitle: "Upload your photo", uploadDesc: "Your facial features reveal your destiny (Upload clear face only, Max 10MB)", chooseBtn: "Choose Photo", complete: "Analysis Complete", talkAstro: "Talk to Astrologer — FREE", tryAnother: "Try another photo", bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Get solutions to your problems – First Chat FREE", home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      limitTitle: "Your 2 free readings are complete!", limitSub: "There is no rush — continue whenever you like, at ₹2/scan.", chatFree: "Chat with Astrologer FREE", recharge: "Recharge Wallet", close: "Close", chatNow: "Talk to Astrologer about this", errNotFace: "The photo you sent does not look like a face. Please send a clear photo of your face.", privacyNote: "Your photo is safe — it is not saved on the server.", reassure: "Your face is your story — whatever it shows, it is guidance, not a verdict. One calm step at a time.", loginWarning: "Login for Face Reading — with Google, Email or Phone OTP. Your first 2 readings are FREE, then just ₹2.", worryQuestion: "What is worrying you today?", worryChip: "Your worry", scansLeft: "Free Scans Left"
    },
    te: { title: "ఫేస్ రీడింగ్", subtitle: "వేద విశ్లేషణ", free: "ఉచితం", errorTitle: "లోపం", errSize: "ఫోటో 10MB కంటే తక్కువ ఉండాలి.", errType: "JPG, PNG లేదా WEBP మాత్రమే.", uploadTitle: "మీ ఫోటో అప్‌లోడ్ చేయండి", uploadDesc: "మీ ముఖ లక్షణాలు మీ విధిని వెల్లడిస్తాయి (స్పష్టమైన ఫోటో మాత్రమే, Max 10MB)", chooseBtn: "ఫోటో ఎంచుకోండి", complete: "విశ్లేషణ పూర్తయింది", talkAstro: "జ్యోతిష్యుడితో మాట్లాడండి — ఉచితం", tryAnother: "మరో ఫోటో ప్రయత్నించండి", bannerTitle: "జ్యోతిష్యుడు - 24x7 అందుబాటులో", bannerSub: "ఇప్పుడే మాట్లాడండి — మొదటి చాట్ ఉచితం", home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", limitTitle: "మీ ఉచిత పరిమితి ముగిసింది!", limitSub: "మరింత సమాచారం కోసం జ్యోతిష్యుడిని సంప్రదించండి.", chatFree: "ఉచితంగా మాట్లాడండి", recharge: "వాలెట్ రీఛార్జ్", close: "మూసివేయి", chatNow: "ఈ నివేదిక గురించి జ్యోతిష్యుడితో మాట్లాడండి", errNotFace: "మీరు పంపిన ఫోటో ముఖం అనిపించడం లేదు. దయచేసి ముఖం స్పష్టంగా కనిపించే ఫోటో పంపండి.", privacyNote: "మీ ఫోటో సురక్షితం — సర్వర్‌లో సేవ్ అవ్వదు." },
    ta: { title: "முக படிப்பு", subtitle: "வேத பகுப்பாய்வு", free: "இலவசம்", errorTitle: "பிழை", errSize: "புகைப்படம் 10MB க்குள் இருக்க வேண்டும்.", errType: "JPG, PNG அல்லது WEBP மட்டும்.", uploadTitle: "உங்கள் புகைப்படத்தை பதிவேற்றவும்", uploadDesc: "உங்கள் முக அம்சங்கள் உங்கள் விதியை வெளிப்படுத்துகின்றன (தெளிவான முகம் மட்டும், Max 10MB)", chooseBtn: "புகைப்படத்தை தேர்ந்தெடு", complete: "பகுப்பாய்வு முடிந்தது", talkAstro: "ஜோதிடரிடம் பேசுங்கள் — இலவசம்", tryAnother: "மற்றொரு புகைப்படத்தை முயற்சிக்கவும்", bannerTitle: "ஜோதிடர் - 24x7 கிடைக்கும்", bannerSub: "இப்போது பேசுங்கள் — முதல் அரட்டை இலவசம்", home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", limitTitle: "உங்கள் இலவச வரம்பு முடிந்தது!", limitSub: "மேலும் அறிய ஜோதிடரை அணுகவும்.", chatFree: "இலவசமாக பேசுங்கள்", recharge: "வாலெட் ரீசார்ஜ்", close: "மூடு", chatNow: "இந்த அறிக்கை பற்றி ஜோதிடரிடம் பேசுங்கள்", errNotFace: "நீங்கள் அனுப்பிய புகைப்படம் முகமாக தெரியவில்லை. தயவுசெய்து தெளிவான முக புகைப்படத்தை அனுப்புங்கள்.", privacyNote: "உங்கள் புகைப்படம் பாதுகாப்பானது — சர்வரில் சேமிக்கப்படாது." },
    kn: { title: "ಮುಖ ಓದುವಿಕೆ", subtitle: "ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ", free: "ಉಚಿತ", errorTitle: "ದೋಷ", errSize: "ಫೋಟೋ 10MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.", errType: "JPG, PNG ಅಥವಾ WEBP ಮಾತ್ರ.", uploadTitle: "ನಿಮ್ಮ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ", uploadDesc: "ನಿಮ್ಮ ಮುಖದ ಲಕ್ಷಣಗಳು ನಿಮ್ಮ ಭವಿಷ್ಯವನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತವೆ (ಸ್ಪಷ್ಟ ಮುಖ ಮಾತ್ರ, Max 10MB)", chooseBtn: "ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ", complete: "ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ", talkAstro: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ — ಉಚಿತ", tryAnother: "ಇನ್ನೊಂದು ಫೋಟೋ ಪ್ರಯತ್ನಿಸಿ", bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7 ಲಭ್ಯವಿದೆ", bannerSub: "ಈಗ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", limitTitle: "ನಿಮ್ಮ ಉಚಿತ ಮಿತಿ ಮುಗಿದಿದೆ!", limitSub: "ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.", chatFree: "ಉಚಿತವಾಗಿ ಮಾತನಾಡಿ", recharge: "ವಾಲೆಟ್ ರೀಚಾರ್ಜ್", close: "ಮುಚ್ಚಿ", chatNow: "ಈ ವರದಿ ಬಗ್ಗೆ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ", errNotFace: "ನೀವು ಕಳುಹಿಸಿದ ಫೋಟೋ ಮುಖದಂತೆ ಕಾಣುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾದ ಮುಖದ ಫೋಟೋ ಕಳುಹಿಸಿ.", privacyNote: "ನಿಮ್ಮ ಫೋಟೋ ಸುರಕ್ಷಿತವಾಗಿದೆ — ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಯುವುದಿಲ್ಲ." },
    bn: { title: "মুখ পাঠ", subtitle: "বৈদিক বিশ্লেষণ", free: "ফ্রি", errorTitle: "ত্রুটি", errSize: "ছবি 10MB এর কম হতে হবে।", errType: "শুধুমাত্র JPG, PNG বা WEBP।", uploadTitle: "আপনার ছবি আপলোড করুন", uploadDesc: "আপনার মুখের বৈশিষ্ট্য আপনার ভাগ্য প্রকাশ করে (শুধুমাত্র স্পষ্ট মুখ, Max 10MB)", chooseBtn: "ছবি চয়ন করুন", complete: "বিশ্লেষণ সম্পন্ন", talkAstro: "জ্যোতিষীর সাথে কথা বলুন — ফ্রি", tryAnother: "অন্য ছবি চেষ্টা করুন", bannerTitle: "জ্যোতিষী - 24x7 উপলব্ধ", bannerSub: "এখনই কথা বলুন — প্রথম চ্যাট ফ্রি", home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", limitTitle: "আপনার ফ্রি সীমা শেষ!", limitSub: "আরও জানতে জ্যোতিষীর সাথে কথা বলুন।", chatFree: "ফ্রি চ্যাট করুন", recharge: "ওয়ালেট রিচার্জ", close: "বন্ধ করুন", chatNow: "এই রিপোর্ট সম্পর্কে জ্যোতিষীর সাথে কথা বলুন", errNotFace: "আপনি যে ছবি পাঠিয়েছেন তা মুখ বলে মনে হচ্ছে না। অনুগ্রহ করে মুখ স্পষ্ট দেখা যায় এমন ছবি পাঠান।", privacyNote: "আপনার ছবি নিরাপদ — সার্ভারে সংরক্ষণ করা হয় না।" },
    mr: { title: "चेहरा वाचन", subtitle: "वैदिक विश्लेषण", free: "मोफत", errorTitle: "त्रुटी", errSize: "फोटो 10MB पेक्षा लहान असावा.", errType: "फक्त JPG, PNG किंवा WEBP.", uploadTitle: "तुमचा फोटो अपलोड करा", uploadDesc: "तुमची चेहऱ्याची वैशिष्ट्ये तुमचे भविष्य सांगतात (फक्त स्पष्ट चेहरा, Max 10MB)", chooseBtn: "फोटो निवडा", complete: "विश्लेषण पूर्ण", talkAstro: "ज्योतिषाशी बोला — मोफत", tryAnother: "दुसरा फोटो वापरून पहा", bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "आता बोला — पहिली चॅट मोफत", home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", limitTitle: "तुमची मोफत मर्यादा संपली आहे!", limitSub: "अधिक माहितीसाठी ज्योतिषाशी बोला.", chatFree: "मोफत बोला", recharge: "वॉलेट रिचार्ज", close: "बंद करा", chatNow: "या अहवालाबद्दल ज्योतिषाशी बोला", errNotFace: "तुम्ही पाठवलेला फोटो चेहऱ्यासारखा वाटत नाही. कृपया स्पष्ट चेहऱ्याचा फोटो पाठवा.", privacyNote: "तुमचा फोटो सुरक्षित आहे — सर्व्हरवर सेव्ह होत नाही." },
    gu: { title: "ચહેરો વાંચન", subtitle: "વૈદિક વિશ્લેષણ", free: "મફત", errorTitle: "ભૂલ", errSize: "ફોટો 10MB થી ઓછો હોવો જોઈએ.", errType: "ફક્ત JPG, PNG અથવા WEBP.", uploadTitle: "તમારો ફોટો અપલોડ કરો", uploadDesc: "તમારા ચહેરાના લક્ષણો તમારું ભાગ્ય જણાવે છે (ફક્ત સ્પષ્ટ ચહેરો, Max 10MB)", chooseBtn: "ફોટો પસંદ કરો", complete: "વિશ્લેષણ પૂર્ણ", talkAstro: "જ્યોતિષી સાથે વાત કરો — મફત", tryAnother: "બીજો ફોટો પ્રયાસ કરો", bannerTitle: "જ્યોતિષી - 24x7 ઉપલબ્ધ", bannerSub: "હમણાં વાત કરો — પ્રથમ ચેટ મફત", home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", limitTitle: "તમારી મફત મર્યાદા સમાપ્ત થઈ ગઈ છે!", limitSub: "વધુ માહિતી માટે જ્યોતિષી સાથે વાત કરો.", chatFree: "મફત વાત કરો", recharge: "વોલેટ રિચાર્જ", close: "બંધ કરો", chatNow: "આ રિપોર્ટ વિશે જ્યોતિષી સાથે વાત કરો", errNotFace: "તમે મોકલેલો ફોટો ચહેરા જેવો લાગતો નથી. કૃપા કરીને સ્પષ્ટ ચહેરાનો ફોટો મોકલો.", privacyNote: "તમારો ફોટો સુરક્ષિત છે — સર્વર પર સેવ થતો નથી." },
    ml: { title: "മുഖ വായന", subtitle: "വൈദിക വിശകലനം", free: "സൗജന്യം", errorTitle: "പിശക്", errSize: "ഫോട്ടോ 10MB-യിൽ കുറവായിരിക്കണം.", errType: "JPG, PNG അല്ലെങ്കിൽ WEBP മാത്രം.", uploadTitle: "നിങ്ങളുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക", uploadDesc: "നിങ്ങളുടെ മുഖ സവിശേഷതകൾ നിങ്ങളുടെ വിധി വെളിപ്പെടുത്തുന്നു (വ്യക്തമായ മുഖം മാത്രം, Max 10MB)", chooseBtn: "ഫോട്ടോ തിരഞ്ഞെടുക്കുക", complete: "വിശകലനം പൂർത്തിയായി", talkAstro: "ജ്യോതിഷിയോട് സംസാരിക്കുക — സൗജന്യം", tryAnother: "മറ്റൊരു ഫോട്ടോ പരീക്ഷിക്കുക", bannerTitle: "ജ്യോതിഷി - 24x7 ലഭ്യമാണ്", bannerSub: "ഇപ്പോൾ സംസാരിക്കുക — ആദ്യ ചാറ്റ് സൗജന്യം", home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", profile: "പ്രൊഫൈൽ", limitTitle: "നിങ്ങളുടെ സൗജന്യ പരിധി തീർന്നു!", limitSub: "കൂടുതൽ അറിയാൻ ജ്യോതിഷിയുമായി സംസാരിക്കുക.", chatFree: "സൗജന്യമായി സംസാരിക്കുക", recharge: "വാലറ്റ് റീചാർജ്", close: "അടയ്ക്കുക", chatNow: "ഈ റിപ്പോർട്ടിനെക്കുറിച്ച് ജ്യോതിഷിയോട് സംസാരിക്കുക", errNotFace: "നിങ്ങൾ അയച്ച ഫോട്ടോ മുഖം പോലെ തോന്നുന്നില്ല. മുഖം വ്യക്തമായി കാണുന്ന ഫോട്ടോ അയയ്ക്കുക.", privacyNote: "നിങ്ങളുടെ ഫോട്ടോ സുരക്ഷിതമാണ് — സെർവറിൽ സേവ് ചെയ്യില്ല." },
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

export default function FaceReadingPage() {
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

  const openFilePicker = () => {
    if (authLoading) return;

    // Free scans over — do NOT open the file picker, go to the
    // wallet first (pre-check, before upload/API call).
    if (scansLeft === 0) {
      goWallet();
      return;
    }

    // One guest check, one click — the old code had the check and the
    // click() duplicated.
    if (isGuest) {
      router.push("/login?redirect=/face-reading");
      return;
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
    router.push(CHAT_GITA_ROUTE);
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

          {/* 🔥 FREE LIMIT OVER — visible card above the Choose Photo button.
              The user cannot miss it: title + sub + real Wallet button. */}
          {scansLeft === 0 && !result && (
            <div className={`mb-6 rounded-2xl border p-5 text-center ${isDark ? "border-[#ff6b00]/40 bg-[#ff6b00]/10" : "border-orange-300 bg-orange-50"}`}>
              <p className="text-[16px] font-black text-[#ff6b00] mb-2">{t("limitTitle")}</p>
              <p className={`text-[13px] leading-relaxed mb-4 ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                {t("limitSub")}
              </p>
              <button
                type="button"
                onClick={goWallet}
                className="w-full rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-8 py-3.5 text-[15px] font-bold text-white shadow-lg transition-transform active:scale-95"
              >
                {t("recharge")}
              </button>
              <Link href={`/${lang}/chat`} className="mt-3 inline-block text-[13px] font-bold text-[#ff6b00] underline">
                {t("chatFree")}
              </Link>
            </div>
          )}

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
                className="w-full rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-8 py-4 text-[15px] font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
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
            </div>
          )}
        </section>

        {/* SEO CONTENT & FAQ */}
        <section className={`mt-4 px-5 sm:px-7 py-6 w-full rounded-[1.5rem] border ${isDark ? "border-slate-800/60 bg-[#0c111b]" : "border-orange-100 bg-white"} space-y-4`}>
          <h2 className={`text-[18px] sm:text-[20px] font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            Free AI Face Reading (Chehra Vachan)
          </h2>
          <p className={`text-[13px] sm:text-[14px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
            सामुद्रिक शास्त्र (Physiognomy) के अनुसार, किसी व्यक्ति के चेहरे की बनावट, माथे, आँखों और नाक की बनावट उसके स्वभाव और भविष्य के बारे में बहुत कुछ बताती है। GitaTalk का AI फेस रीडिंग टूल आपकी फोटो को स्कैन करके आपके चेहरे के लक्षणों का विश्लेषण करता है और आपके करियर, रिश्तों और समृद्धि के बारे में सटीक जानकारी देता है।
          </p>
          
          <h3 className={`text-[15px] font-bold mt-6 ${isDark ? "text-white" : "text-gray-900"}`}>Frequently Asked Questions (FAQs)</h3>
          
          <div className="space-y-4 mt-2">
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> AI फेस रीडिंग कैसे काम करती है?
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> हमारा AI आपके चेहरे की बनावट और समरूपता का विश्लेषण सामुद्रिक शास्त्र के नियमों के आधार पर करता है और फिर ग्रहों के प्रभाव से इसका मिलान करके रिपोर्ट बनाता है।
              </p>
            </div>
            <div>
              <p className={`text-[13.5px] font-bold flex items-start gap-2 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                <span className="text-[#ff6b00]">Q:</span> क्या मेरी फोटो सुरक्षित है?
              </p>
              <p className={`text-[13px] leading-relaxed mt-1.5 pl-5 ${isDark ? "text-slate-400" : "text-gray-600"}`}>
                <span className="text-[#ff6b00] font-bold">A:</span> बिल्कुल! आपकी प्राइवेसी हमारी प्राथमिकता है। हम आपकी इमेज को रियल-टाइम में प्रोसेस करते हैं और उसे सर्वर पर सेव नहीं करते हैं।
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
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
