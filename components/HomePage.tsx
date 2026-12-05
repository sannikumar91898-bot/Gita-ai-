// components/HomePage.tsx
"use client";

import { useState, useEffect } from "react";
import { useApp } from "@/app/Providers";
import {
  Home, MessageCircle, Sun, CalendarDays, User, Star, Settings,
  Sparkles, Hand, ScanFace, Heart, Scroll, Gem, Crown, ChevronRight, Newspaper
} from "lucide-react";
import Link from "next/link";

// Homepage "Latest Updates" section ka ek item — server page (page.tsx)
// BLOG_POSTS se banakar bhejta hai, isliye naya blog merge hote hi section
// khud update ho jata hai. Sirf ye 4 fields client tak jati hain, poora
// lib/blog.ts (500KB+ content) client bundle me nahi jata.
export type LatestPost = {
  slug: string;
  title: string;
  datePublished: string;
  href: string;
};

// 🔥 10 Languages Translation Helper
const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: {
      appName: "गीता टॉक", specialOffer: "सर्वज्ञान असीम", freeChat: "पहली चैट फ्री 🎉", heroSub: "4 एक्सपर्ट ज्योतिषी • तुरंत जवाब • 100% गोपनीयता", startFreeChat: "फ्री चैट शुरू करें", 
      freeTools: "फ्री टूल्स", kundli: "कुंडली", matching: "मिलान", horoscope: "राशिफल", panchang: "पंचांग", palmistry: "हस्तरेखा", gemstone: "रत्न", faceReading: "चेहरा वाचन", 
      talkTo: "ज्योतिषियों से बात करें", online: "ऑनलाइन", chatNow: "चैट करें", 
      home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल", 
      readMore: "और पढ़ें...", readLess: "कम पढ़ें...", min: "मिनट", perMessage: "₹2/मैसेज",
      stickyTitle: "ज्योतिषी - 24x7 उपलब्ध", stickySub: "अपने नाम करें – पहली चैट FREE",
      h1Text: "सर्वश्रेष्ठ AI ज्योतिषी और मुफ्त ऑनलाइन कुंडली",
      login: "लॉगिन", createAccount: "अकाउंट बनाएँ", loginTitle: "अकाउंट बनाएँ — पहली चैट FREE", loginSub: "Google, Email या Phone OTP से लॉगिन करें", loginBenefits: "✓ कुंडली सेव • ✓ वॉलेट • ✓ चैट हिस्ट्री", latestUpdates: "नए लेख", viewAll: "सभी देखें"
    },
    hinglish: {
      appName: "GitaTalk", specialOffer: "Special Offer", freeChat: "First Chat FREE 🎉", heroSub: "4 expert Astrologers • Instant replies • 100% Privacy", startFreeChat: "Start Free Chat", 
      freeTools: "Free Tools", kundli: "Kundli", matching: "Matching", horoscope: "Rashifal", panchang: "Panchang", palmistry: "Palmistry", gemstone: "Gemstone", faceReading: "Face Reading", 
      talkTo: "Talk to Astrologers", online: "Online", chatNow: "Chat Now", 
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile", 
      readMore: "read more...", readLess: "read less...", min: "min", perMessage: "₹2/message",
      stickyTitle: "Astrologer - 24x7 Available", stickySub: "Make them yours – First Chat FREE",
      h1Text: "Best AI Astrologer & Free Online Kundli",
      login: "Login", createAccount: "Create Account", loginTitle: "Account banayein — First Chat FREE", loginSub: "Google, Email ya Phone OTP se login karein", loginBenefits: "✓ Kundli save • ✓ Wallet • ✓ Chat history", latestUpdates: "Latest Updates", viewAll: "View All"
    },
    en: {
      appName: "GitaTalk", specialOffer: "Special Offer", freeChat: "First Chat FREE 🎉", heroSub: "4 expert Astrologers • Instant replies • 100% Privacy", startFreeChat: "Start Free Chat", 
      freeTools: "Free Tools", kundli: "Kundli", matching: "Matching", horoscope: "Horoscope", panchang: "Panchang", palmistry: "Palmistry", gemstone: "Gemstone", faceReading: "Face Reading", 
      talkTo: "Talk to Astrologers", online: "Online", chatNow: "Chat Now", 
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile", 
      readMore: "read more...", readLess: "read less...", min: "min", perMessage: "₹2/message",
      stickyTitle: "Astrologer - 24x7 Available", stickySub: "Make them yours – First Chat FREE",
      h1Text: "Best AI Astrologer & Free Online Kundli",
      login: "Login", createAccount: "Create Account", loginTitle: "Create Account — First Chat FREE", loginSub: "Login with Google, Email or Phone OTP", loginBenefits: "✓ Kundli saved • ✓ Wallet • ✓ Chat history", latestUpdates: "Latest Updates", viewAll: "View all"
    },
    te: {
      appName: "గీతా టాక్", specialOffer: "ప్రత్యేక ఆఫర్", freeChat: "మొదటి చాట్ ఉచితం 🎉", heroSub: "4 నిపుణుల జ్యోతిష్యులు • తక్షణ సమాధానాలు • 100% గోప్యత", startFreeChat: "ఉచిత చాట్ ప్రారంభించండి", 
      freeTools: "ఉచిత సాధనాలు", kundli: "కుండలి", matching: "మ్యాచింగ్", horoscope: "రాశిఫలం", panchang: "పంచాంగం", palmistry: "పామిస్ట్రీ", gemstone: "రత్నం", faceReading: "ఫేస్ రీడింగ్", 
      talkTo: "జ్యోతిష్యులతో మాట్లాడండి", online: "ఆన్‌లైన్", chatNow: "చాట్ చేయండి", 
      home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్", 
      readMore: "మరిన్ని చదవండి...", readLess: "తక్కువ చదవండి...", min: "నిమిషం", perMessage: "₹2/మెసేజ్",
      stickyTitle: "జ్యోతిష్యుడు • 24x7 అందుబాటులో", stickySub: "ఇప్పుడే మాట్లాడండి — మొదటి చాట్ ఉచితం",
      h1Text: "ఉత్తమ AI జ్యోతిష్యుడు & ఉచిత ఆన్‌లైన్ కుండలి",
      login: "లాగిన్", createAccount: "ఖాతా సృష్టించండి", loginTitle: "ఖాతా సృష్టించండి — మొదటి చాట్ ఉచితం", loginSub: "Google, Email లేదా Phone OTP తో లాగిన్ చేయండి", loginBenefits: "✓ కుండలి సేవ్ • ✓ వాలెట్ • ✓ చాట్ హిస్టరీ", latestUpdates: "తాజా అప్డేట్స్", viewAll: "అన్నీ చూడండి"
    },
    ta: {
      appName: "கீதா டாக்", specialOffer: "சிறப்பு சலுகை", freeChat: "முதல் அரட்டை இலவசம் 🎉", heroSub: "4 நிபுணர் ஜோதிடர்கள் • உடனடி பதில்கள் • 100% தனியுரிமை", startFreeChat: "இலவச அரட்டையைத் தொடங்கு", 
      freeTools: "இலவச கருவிகள்", kundli: "ஜாதகம்", matching: "பொருத்தம்", horoscope: "ராசிபலன்", panchang: "பஞ்சாங்கம்", palmistry: "கைரேகை", gemstone: "ரத்தினம்", faceReading: "முக படிப்பு", 
      talkTo: "ஜோதிடர்களிடம் பேசுங்கள்", online: "ஆன்லைன்", chatNow: "அரட்டை", 
      home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்", 
      readMore: "மேலும் படிக்க...", readLess: "குறைவாக படிக்க...", min: "நிமிடம்", perMessage: "₹2/மெசேஜ்",
      stickyTitle: "ஜோதிடர் • 24x7 கிடைக்கும்", stickySub: "இப்போது பேசுங்கள் — முதல் அரட்டை இலவசம்",
      h1Text: "சிறந்த AI ஜோதிடர் & இலவச ஆன்லைன் ஜாதகம்",
      login: "உள்நுழைக", createAccount: "கணக்கை உருவாக்கு", loginTitle: "கணக்கை உருவாக்கு — முதல் அரட்டை இலவசம்", loginSub: "Google, Email அல்லது Phone OTP மூலம் உள்நுழைக", loginBenefits: "✓ ஜாதகம் சேமி • ✓ பணப்பை • ✓ அரட்டை வரலாறு", latestUpdates: "சமீபத்திய பதிவுகள்", viewAll: "அனைத்தையும் பார்"
    },
    kn: {
      appName: "ಗೀತಾ ಟಾಕ್", specialOffer: "ವಿಶೇಷ ಕೊಡುಗೆ", freeChat: "ಮೊದಲ ಚಾಟ್ ಉಚಿತ 🎉", heroSub: "4 ತಜ್ಞ ಜ್ಯೋತಿಷಿಗಳು • ತ್ವರಿತ ಉತ್ತರಗಳು • 100% ಗೋಪ್ಯತೆ", startFreeChat: "ಉಚಿತ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ", 
      freeTools: "ಉಚಿತ ಪರಿಕರಗಳು", kundli: "ಕುಂಡಲಿ", matching: "ಹೊಂದಾಣಿಕೆ", horoscope: "ರಾಶಿಫಲ", panchang: "ಪಂಚಾಂಗ", palmistry: "ಹಸ್ತರೇಖೆ", gemstone: "ರತ್ನ", faceReading: "ಮುಖ ಓದುವಿಕೆ", 
      talkTo: "ಜ್ಯೋತಿಷಿಗಳೊಂದಿಗೆ ಮಾತನಾಡಿ", online: "ಆನ್‌ಲೈನ್", chatNow: "ಚಾಟ್ ಮಾಡಿ", 
      home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್", 
      readMore: "ಮತ್ತಷ್ಟು ಓದಿ...", readLess: "ಕಡಿಮೆ ಓದಿ...", min: "ನಿಮಿಷ", perMessage: "₹2/ಮೆಸೇಜ್",
      stickyTitle: "ಜ್ಯೋತಿಷಿ • 24x7 ಲಭ್ಯವಿದೆ", stickySub: "ಈಗ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ",
      h1Text: "ಅತ್ಯುತ್ತಮ AI ಜ್ಯೋತಿಷಿ ಮತ್ತು ಉಚಿತ ಆನ್‌ಲೈನ್ ಕುಂಡಲಿ",
      login: "ಲಾಗಿನ್", createAccount: "ಖಾತೆ ರಚಿಸಿ", loginTitle: "ಖಾತೆ ರಚಿಸಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", loginSub: "Google, Email ಅಥವಾ Phone OTP ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ", loginBenefits: "✓ ಕುಂಡಲಿ ಸೇವ್ • ✓ ವಾಲೆಟ್ • ✓ ಚಾಟ್ ಇತಿಹಾಸ", latestUpdates: "ಇತ್ತೀಚಿನ ಲೇಖನಗಳು", viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ"
    },
    bn: {
      appName: "গীতা টক", specialOffer: "বিশেষ অফার", freeChat: "প্রথম চ্যাট ফ্রি 🎉", heroSub: "4 জন বিশেষজ্ঞ জ্যোতিষী • তাত্ক্ষণিক উত্তর • 100% গোপনীয়তা", startFreeChat: "ফ্রি চ্যাট শুরু করুন", 
      freeTools: "ফ্রি টুলস", kundli: "কুণ্ডলী", matching: "ম্যাচিং", horoscope: "রাশিফল", panchang: "পঞ্জিকা", palmistry: "হস্তরেখা", gemstone: "রত্ন", faceReading: "মুখ পাঠ", 
      talkTo: "জ্যোতিষীদের সাথে কথা বলুন", online: "অনলাইন", chatNow: "চ্যাট করুন", 
      home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল", 
      readMore: "আরও পড়ুন...", readLess: "কম পড়ুন...", min: "মিনিট", perMessage: "₹2/মেসেজ",
      stickyTitle: "জ্যোতিষী • 24x7 উপলব্ধ", stickySub: "এখনই কথা বলুন — প্রথম চ্যাট ফ্রি",
      h1Text: "সেরা AI জ্যোতিষী এবং বিনামূল্যে অনলাইন কুণ্ডলী",
      login: "লগইন", createAccount: "অ্যাকাউন্ট তৈরি করুন", loginTitle: "অ্যাকাউন্ট তৈরি করুন — প্রথম চ্যাট ফ্রি", loginSub: "Google, Email বা Phone OTP দিয়ে লগইন করুন", loginBenefits: "✓ কুণ্ডলী সেভ • ✓ ওয়ালেট • ✓ চ্যাট হিস্ট্রি", latestUpdates: "সর্বশেষ আপডেট", viewAll: "সব দেখুন"
    },
    mr: {
      appName: "गीता टॉक", specialOffer: "विशेष ऑफर", freeChat: "पहिली चॅट मोफत 🎉", heroSub: "4 तज्ञ ज्योतिषी • त्वरित उत्तरे • 100% गोपनीयता", startFreeChat: "मोफत चॅट सुरू करा", 
      freeTools: "मोफत साधने", kundli: "कुंडली", matching: "जुळणी", horoscope: "राशीभविष्य", panchang: "पंचांग", palmistry: "हस्तरेषा", gemstone: "रत्न", faceReading: "चेहरा वाचन", 
      talkTo: "ज्योतिषांशी बोला", online: "ऑनलाइन", chatNow: "चॅट करा", 
      home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल", 
      readMore: "अधिक वाचा...", readLess: "कमी वाचा...", min: "मिनिट", perMessage: "₹2/मेसेज",
      stickyTitle: "ज्योतिषी • 24x7 उपलब्ध", stickySub: "आता बोला — पहिली चॅट मोफत",
      h1Text: "सर्वोत्तम AI ज्योतिषी आणि विनामूल्य ऑनलाइन कुंडली",
      login: "लॉगिन", createAccount: "खाते तयार करा", loginTitle: "खाते तयार करा — पहिली चॅट मोफत", loginSub: "Google, Email किंवा Phone OTP ने लॉगिन करा", loginBenefits: "✓ कुंडली सेव्ह • ✓ वॉलेट • ✓ चॅट हिस्ट्री", latestUpdates: "नवीन लेख", viewAll: "सर्व पहा"
    },
    gu: {
      appName: "ગીતા ટોક", specialOffer: "ખાસ ઑફર", freeChat: "પ્રથમ ચેટ મફત 🎉", heroSub: "4 નિષ્ણાત જ્યોતિષીઓ • તાત્કાલિક જવાબો • 100% ગોપનીયતા", startFreeChat: "મફત ચેટ શરૂ કરો", 
      freeTools: "મફત સાધનો", kundli: "કુંડળી", matching: "મેચિંગ", horoscope: "રાશિફળ", panchang: "પંચાંગ", palmistry: "હસ્તરેખા", gemstone: "રત્ન", faceReading: "ચહેરો વાંચન", 
      talkTo: "જ્યોતિષીઓ સાથે વાત કરો", online: "ઓનલાઇન", chatNow: "ચેટ કરો", 
      home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ", 
      readMore: "વધુ વાંચો...", readLess: "ઓછું વાંચો...", min: "મિનિટ", perMessage: "₹2/મેસેજ",
      stickyTitle: "જ્યોતિષી • 24x7 ઉપલબ્ધ", stickySub: "હમણાં વાત કરો — પ્રથમ ચેટ મફત",
      h1Text: "શ્રેષ્ઠ AI જ્યોતિષી અને મફત ઓનલાઈન કુંડળી",
      login: "લોગિન", createAccount: "એકાઉન્ટ બનાવો", loginTitle: "એકાઉન્ટ બનાવો — પ્રથમ ચેટ મફત", loginSub: "Google, Email અથવા Phone OTP થી લોગિન કરો", loginBenefits: "✓ કુંડળી સેવ • ✓ વોલેટ • ✓ ચેટ હિસ્ટ્રી", latestUpdates: "નવીનતમ અપડેટ્સ", viewAll: "બધા જુઓ"
    },
    ml: {
      appName: "ഗീത ടോക്ക്", specialOffer: "പ്രത്യേക ഓഫർ", freeChat: "ആദ്യ ചാറ്റ് സൗജന്യം 🎉", heroSub: "4 വിദഗ്ദ്ധ ജ്യോതിഷികൾ • തൽക്ഷണ മറുപടികൾ • 100% സ്വകാര്യത", startFreeChat: "സൗജന്യ ചാറ്റ് ആരംഭിക്കുക", 
      freeTools: "സൗജന്യ ടൂളുകൾ", kundli: "കുണ്ഡലി", matching: "മാച്ചിംഗ്", horoscope: "രാശിഫലം", panchang: "പഞ്ചാംഗം", palmistry: "കൈരേഖ", gemstone: "രത്നം", faceReading: "മുഖ വായന", 
      talkTo: "ജ്യോതിഷികളുമായി സംസാരിക്കുക", online: "ഓൺലൈൻ", chatNow: "ചാറ്റ് ചെയ്യുക", 
      home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", profile: "പ്രൊഫൈൽ", 
      readMore: "കൂടുതൽ വായിക്കുക...", readLess: "കുറച്ച് വായിക്കുക...", min: "മിനിറ്റ്", perMessage: "₹2/മെസേജ്",
      stickyTitle: "ജ്യോതിഷി • 24x7 ലഭ്യമാണ്", stickySub: "ഇപ്പോൾ സംസാരിക്കുക — ആദ്യ ചാറ്റ് സൗജന്യം",
      h1Text: "മികച്ച AI ജ്യോതിഷിയും സൗജന്യ ഓൺലൈൻ കുണ്ഡലിയും",
      login: "ലോഗിൻ", createAccount: "അക്കൗണ്ട് ഉണ്ടാക്കൂ", loginTitle: "അക്കൗണ്ട് ഉണ്ടാക്കൂ — ആദ്യ ചാറ്റ് സൗജന്യം", loginSub: "Google, Email അല്ലെങ്കിൽ Phone OTP ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യൂ", loginBenefits: "✓ കുണ്ഡലി സേവ് • ✓ വാലറ്റ് • ✓ ചാറ്റ് ഹിസ്റ്ററി", latestUpdates: "പുതിയ അപ്ഡേറ്റുകൾ", viewAll: "എല്ലാം കാണുക"
    },
  };
  return ui[lang]?.[key] || ui["en"][key] || ui["hi"][key];
};

type Review = { text: string; author: string; rating: number; };
type Astrologer = { 
  id: string; name: string; specialty: string; rating: number; 
  experience: string; image: string; isCelebrity?: boolean; reviews: Review[]; 
};

const ASTROLOGERS: Astrologer[] = [
  { id: "gita", name: "Gita", specialty: "Tarot • Love & Relationship", rating: 4.9, experience: "5 Years",  image: "/astrologers/riya.jpg", reviews: [{ text: "Bahot tension mein thi breakup ke baad. Gita ji ne bilkul calm karke sab samjhaya. Paisa vasool consultation. Thank you so much di ❤️", author: "Priya S.", rating: 5 }] },
  { id: "kriti", name: "Acharya Kriti", specialty: "Vedic • Kundli", rating: 4.8, experience: "7 Years",  image: "/astrologers/kriti.jpg", reviews: [{ text: "Sach mein bahut relief mila. Job switch karna tha par dar lag raha tha. Kriti ji ne kundli dekh kar exact date batayi. Ab confidence hai. 🌟", author: "Rahul Verma", rating: 5 }] },
  { id: "devaki", name: "Dr. Devaki Shastri", specialty: "Vedic • KP System", rating: 4.9, experience: "15 Years",  image: "/astrologers/devaki.jpg", isCelebrity: true, reviews: [{ text: "Devaki ma'am is really an expert. Rishta toothe wale tha, unhone remedies bataye aur sab thik ho gaya. Highly recommended.", author: "Neha M.", rating: 5 }] },
  { id: "gargi", name: "Gargi Maa", specialty: "Spiritual Healing • Vastu", rating: 4.9, experience: "25+ Years",  image: "/astrologers/gargi.jpg", reviews: [{ text: "Ghar me niche 2 saal se bahut kalesh tha. Gargi maa ne simple upay bataye the, believe nahi ho raha par shanti aa gayi hai. Really grateful maa 🙏", author: "Vikram R.", rating: 5 }] },
];

export default function HomePage({ lang: langProp, latestPosts = [] }: { lang?: string; latestPosts?: LatestPost[] } = {}) {
  const { lang: contextLang, me, refresh, theme, loading } = useApp();
  const lang = langProp || contextLang;
  const isDark = theme === "dark"; 
  const [expandedReview, setExpandedReview] = useState<string | null>(null);
  
  const t = (key: string) => getUIText(lang || "hi", key);
  const walletBalanceRupees = (me?.user?.walletBalancePaise ?? 0) / 100;
  // LOGIN FIRST: guests (not logged in) are the only ones who need to
  // SEE login — and an unknown session counts as guest once loading
  // finishes, so the login buttons (and login-first chat links) still
  // show when the session failed to load. While loading, keep the old
  // behaviour (no button) so logged-in users see no flash.
  const isGuest = !loading && me?.user?.isGuest !== false;

  useEffect(() => { refresh(); }, [refresh]);

  return (
    <main className={`min-h-screen w-full pb-36 font-sans selection:bg-[#ff6b00]/30 flex flex-col ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FEF8EF] text-slate-900"}`}>
      
      <header className={`sticky top-0 z-40 flex items-center justify-between px-4 py-3.5 backdrop-blur-md border-b w-full ${isDark ? "bg-[#070b14]/95 border-white/5" : "bg-[#FEF8EF]/95 border-orange-100"}`}>
        <div className="flex items-center gap-2.5">
          {/* 🔥 FIX 1: Logo Alt Text */}
          <img src="/icon-192.png" alt="GitaTalk - AI Astrologer" className="h-[38px] w-[38px] rounded-full object-cover border border-[#ff6b00]/50" onError={(e) => { (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=G&background=ff6b00&color=fff'; }} />
          <span className={`text-[20px] font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>{t("appName")}</span>
        </div>
        <div className="flex items-center gap-2.5">
          {/* 🔥 FIX 2: Settings Icon Link */}
          <Link
            href={`/${lang}/settings`}
            aria-label="Settings"
            title="Settings"
            className={`rounded-full p-2.5 border focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] text-slate-300 border-slate-700 hover:bg-[#1f2937]" : "bg-white text-[#ff6b00] border-orange-200 hover:bg-orange-50"}`}
          >
            <Settings size={20} aria-hidden="true" />
          </Link>

          <Link 
            href={`/${lang}/wallet`} 
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-bold border transition-colors ${
              isDark 
                ? "bg-[#151d2c] text-slate-200 border-slate-700 hover:bg-[#1f2937]" 
                : "bg-orange-50 text-[#ff6b00] border-orange-200 hover:bg-orange-100"
            }`}
          >
            ₹{me?.user ? walletBalanceRupees : "0"} 
            <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#ff6b00] text-[12px] text-white ml-0.5">+</span>
          </Link>

          {/* Login — guests only. Before this, a new user landing on the
              homepage had NO way to know login exists at all. */}
          {isGuest && (
            <Link
              href={`/${lang}/login`}
              className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-2 text-[13px] font-extrabold text-white shadow-md transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]"
            >
              {t("login")}
            </Link>
          )}
        </div>
      </header>

      <div className="w-full flex-1 space-y-6 px-3 py-5">
        
        {/* HERO BANNER (SEO H1 FIXED) */}
        <section className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#FF6B00] via-[#FF8A00] to-[#B90000] p-6 shadow-xl min-h-[170px] flex flex-col justify-center w-full">
          
          <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-70 pointer-events-none mix-blend-screen">
            <svg viewBox="0 0 100 100" fill="none" stroke="#FFD700" strokeWidth="0.8" className="drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]">
              <circle cx="50" cy="50" r="45" strokeWidth="1" />
              <circle cx="50" cy="50" r="35" />
              <circle cx="50" cy="50" r="20" />
              <circle cx="50" cy="50" r="5" fill="#FFD700" />
              {[...Array(12)].map((_, i) => (
                <line key={i} x1="50" y1="5" x2="50" y2="95" transform={`rotate(${i * 30} 50 50)`} />
              ))}
            </svg>
          </div>
          <div className="absolute right-0 top-0 w-[60%] h-full bg-gradient-to-l from-[#ff8a00]/30 to-transparent blur-xl pointer-events-none"></div>

          <div className="relative z-10 space-y-2 w-[85%] sm:w-[75%]">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-orange-100">
              <Sparkles size={14} className="text-amber-200" /> {t("specialOffer")}
            </p>
            
            <h1 className="text-[26px] sm:text-[32px] font-black leading-tight text-white tracking-tight">
              {t("h1Text")}
            </h1>
            
            <p className="text-[13px] font-medium text-orange-100/90 leading-snug">
              <span className="bg-white/20 px-2 py-0.5 rounded mr-1">{t("freeChat")}</span> 
              {t("heroSub")}
            </p>
            <div className="pt-3">
              <Link href={isGuest ? `/${lang}/login?redirect=/chat` : `/${lang}/chat`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] shadow-md transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {t("startFreeChat")} <ChevronRight size={16} strokeWidth={3} />
              </Link>
            </div>

            {/* Login / Create Account — guests only, right in the hero,
                with the methods named (Google, Email, Phone OTP). */}
            {isGuest && (
              <div className="pt-2">
                <Link href={`/${lang}/login`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/80 px-5 py-2.5 text-[13.5px] font-extrabold text-white transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {t("login")} / {t("createAccount")} <ChevronRight size={16} strokeWidth={3} />
                </Link>
                <p className="pt-2 text-[12px] font-semibold text-orange-100/90">{t("loginSub")}</p>
              </div>
            )}
          </div>
        </section>

        {/* LOGIN BENEFITS — guests only: what an account gives them. */}
        {isGuest && (
          <section className={`w-full rounded-[1.5rem] border p-4 ${isDark ? "border-[#ff6b00]/30 bg-[#151d2c]" : "border-orange-200 bg-white shadow-sm"}`}>
            <p className={`text-[14px] font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{t("loginTitle")}</p>
            <p className={`mt-1 text-[12.5px] font-medium ${isDark ? "text-slate-300" : "text-slate-600"}`}>{t("loginBenefits")}</p>
          </section>
        )}

        {/* FREE TOOLS */}
        <section className="space-y-3.5 pt-1 w-full">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-5 bg-[#ff6b00] rounded-full"></div>
              <h2 className={`text-[17px] font-bold tracking-wide ${isDark ? "text-white" : "text-slate-900"}`}>{t("freeTools")}</h2>
            </div>
            <span className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full border ${isDark ? "text-emerald-400 bg-[#121927] border-emerald-500/30" : "text-emerald-600 bg-emerald-50 border-emerald-200"}`}>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span> {t("online")}
            </span>
          </div>
          
          <div className="flex justify-between items-start w-full gap-2 px-1 flex-wrap">
            {[
              { name: t("kundli"), icon: Scroll, href: `/${lang}/kundli` },
              { name: t("matching"), icon: Heart, href: `/${lang}/matching` },
              { name: t("horoscope"), icon: Sun, href: `/${lang}/daily` },
              { name: t("panchang"), icon: CalendarDays, href: `/${lang}/panchang` },
              { name: t("palmistry"), icon: Hand, href: `/${lang}/palmistry` },
              { name: t("gemstone"), icon: Gem, href: `/${lang}/remedies` },
              { name: t("faceReading"), icon: ScanFace, href: `/${lang}/face-reading` },
            ].map((tool, idx) => (
              <Link key={idx} href={tool.href} className="flex flex-col items-center justify-center gap-2 flex-1 min-w-[60px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded-lg">
                <div className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 text-[#ff6b00] transition-transform hover:scale-105 active:scale-95 ${isDark ? "border-slate-700/80 bg-[#121927]" : "border-orange-200 bg-white"}`}>
                  <tool.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <span className={`text-[10.5px] text-center font-bold w-full truncate ${isDark ? "text-slate-300" : "text-slate-600"}`}>{tool.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ASTROLOGER LIST */}
        <section className="space-y-4 w-full">
          <div className="flex items-center justify-between mt-2 px-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-5 bg-[#ff6b00] rounded-full"></div>
              <h2 className={`text-[17px] font-bold tracking-wide ${isDark ? "text-white" : "text-slate-900"}`}>{t("talkTo")}</h2>
            </div>
          </div>
          
          <div className="space-y-5 w-full">
            {ASTROLOGERS.map((astro) => {
              const firstReview = astro.reviews[0];
              const isExpanded = expandedReview === astro.id;

              return (
                <article key={astro.id} className={`rounded-[1.5rem] p-4 sm:p-5 shadow-lg border relative w-full ${isDark ? "bg-[#151d2c] border-slate-800/80" : "bg-white border-orange-100"}`}>
                  <div className="flex gap-4">
                    <div className="relative h-[80px] w-[80px] shrink-0">
                      <img src={astro.image} alt={astro.name} className={`h-full w-full object-cover object-top rounded-full border-2 shadow-md ${isDark ? "border-slate-600" : "border-orange-200"}`} onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${astro.name}&background=ff6b00&color=fff`; }} />
                      <span className={`absolute bottom-1 right-1 h-4 w-4 rounded-full border-[3px] bg-emerald-500 ${isDark ? "border-[#151d2c]" : "border-white"}`}></span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between py-1">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`text-[18px] font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{astro.name}</h3>
                          {astro.isCelebrity && <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">Celebrity</span>}
                        </div>
                        <p className={`text-[12.5px] font-medium mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{astro.specialty}</p>
                        <div className={`flex items-center gap-2 text-[12px] font-medium mt-1.5 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                          <Star size={13} fill="#ff6b00" className="text-[#ff6b00]" aria-hidden="true" /> {astro.rating}
                          {/* 🔥 FIX 3: Contrast (text-slate-500 -> text-slate-400) */}
                          <span className="text-slate-400">•</span>
                          <span>{astro.experience}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-[18px] font-black text-[#ff6b00]">
                          {t("perMessage")}
                        </p>
                        {/* 🔥 FIX 4: Chat Now Button Accessibility */}
                        <Link
                          href={isGuest ? `/${lang}/login?redirect=/chat/${astro.id}` : `/${lang}/chat/${astro.id}`}
                          aria-label={`Chat Now with ${astro.name}`} 
                          className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-2 text-[13.5px] font-bold text-white shadow-md active:scale-95 transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]"
                        >
                          {t("chatNow")}
                        </Link>
                      </div>
                    </div>
                  </div>
                  
                  {firstReview && (
                    <div className={`mt-4 rounded-[1rem] p-3.5 text-[12.5px] leading-relaxed border ${isDark ? "bg-[#0c111b] text-slate-300 border-slate-800/50" : "bg-orange-50 text-slate-600 border-orange-100"}`}>
                      <div className="flex items-center gap-1.5 mb-1.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} fill={i < firstReview.rating ? "#ff6b00" : "transparent"} className={i < firstReview.rating ? "text-[#ff6b00]" : isDark ? "text-slate-600" : "text-slate-300"} aria-hidden="true" />
                        ))}
                        <span className={`ml-1 font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>- {firstReview.author}</span>
                      </div>
                      <p>
                        {isExpanded ? firstReview.text : `${firstReview.text.substring(0, 80)}...`}
                        {/* 🔥 FIX 5: Read More Button Accessibility */}
                        <button 
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpandedReview(isExpanded ? null : astro.id)}
                          className="text-[#ff6b00] font-semibold ml-1 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded"
                        >
                          {isExpanded ? t("readLess") : t("readMore")}
                        </button>
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* LATEST UPDATES — newest blog posts, automatic from BLOG_POSTS.
            Data server se `latestPosts` prop me aata hai (page.tsx), isliye
            naya blog merge hote hi section khud update ho jata hai. Sirf
            GitaTalk ke internal blog links — koi external link nahi. */}
        {latestPosts.length > 0 && (
          <section className="space-y-3.5 pt-1 w-full">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-5 bg-[#ff6b00] rounded-full"></div>
                <h2 className={`text-[17px] font-bold tracking-wide ${isDark ? "text-white" : "text-slate-900"}`}>{t("latestUpdates")}</h2>
              </div>
              <Link href={`/${lang}/blog`} className="flex items-center gap-0.5 rounded text-[12px] font-bold text-[#ff6b00] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]">
                {t("viewAll")} <ChevronRight size={14} strokeWidth={3} aria-hidden="true" />
              </Link>
            </div>
            <div className={`overflow-hidden rounded-[1.5rem] border shadow-sm ${isDark ? "border-slate-800/80 bg-[#151d2c]" : "border-orange-100 bg-white"}`}>
              {latestPosts.map((post, i) => (
                <Link
                  key={post.slug}
                  href={post.href}
                  className={`flex items-center gap-3 px-4 py-3.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${i > 0 ? (isDark ? "border-t border-slate-800/80" : "border-t border-orange-100") : ""} ${isDark ? "hover:bg-[#1a2334]" : "hover:bg-orange-50/60"}`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff6b00]/10 text-[#ff6b00]">
                    <Newspaper size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[13.5px] font-bold leading-snug line-clamp-2 ${isDark ? "text-slate-100" : "text-slate-900"}`}>{post.title}</span>
                    <time dateTime={post.datePublished} className={`mt-0.5 block text-[11.5px] font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>{post.datePublished}</time>
                  </span>
                  <ChevronRight size={16} strokeWidth={3} className="shrink-0 text-[#ff6b00]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FOOTER — legal links only. Social links live in Profile ("Follow on Social Media"), not here. */}
        <footer className={`w-full rounded-[1.5rem] border p-5 text-center ${isDark ? "border-slate-800/80 bg-[#151d2c]" : "border-orange-100 bg-white shadow-sm"}`}>
          <div className={`mt-4 flex flex-wrap justify-center gap-4 text-[12px] font-semibold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            <Link href={`/${lang}/privacy`} className="hover:text-[#ff6b00]">Privacy Policy</Link>
            <Link href={`/${lang}/terms`} className="hover:text-[#ff6b00]">Terms &amp; Refund Policy</Link>
            <Link href={`/${lang}/contact`} className="hover:text-[#ff6b00]">Contact Us</Link>
          </div>
          <p className={`mt-3 text-[11px] font-medium leading-relaxed ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            © {new Date().getFullYear()} GitaTalk (gitatalk.in). All rights reserved.<br />
            Astrology is for guidance purposes only. Not a substitute for professional advice.
          </p>
        </footer>

      </div>

      {/* 🔥 FIX 6: Bottom Navigation with aria-current="page" */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t py-2 backdrop-blur-md ${isDark ? "border-white/5 bg-[#070b14]/95" : "border-orange-100 bg-white/95"}`}>
        <Link href={`/${lang}`} aria-current="page" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded">
          <Home size={18} aria-hidden="true" />
          <span className="text-[9.5px] font-bold">{t("home")}</span>
        </Link>
        <Link href={`/${lang}/chat`} className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-900"}`}>
          <MessageCircle size={18} aria-hidden="true" />
          <span className="text-[9.5px] font-bold">{t("chat")}</span>
        </Link>
        <Link href={`/${lang}/daily`} className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-900"}`}>
          <Sun size={18} aria-hidden="true" />
          <span className="text-[9.5px] font-bold">{t("daily")}</span>
        </Link>
        <Link href={`/${lang}/profile`} className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] rounded ${isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-900"}`}>
          <User size={18} aria-hidden="true" />
          <span className="text-[9.5px] font-bold">{t("profile")}</span>
        </Link>
      </nav>

    </main>
  );
}
