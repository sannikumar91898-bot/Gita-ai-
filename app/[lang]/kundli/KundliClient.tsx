// app/[lang]/kundli/KundliClient.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, Sparkles, Download, RefreshCcw, Star, 
  ShieldCheck, Home, MessageCircle, Sun, User, Loader2, FileText
} from "lucide-react";
import { useApp } from "../../Providers";
import { paywallCopy } from "@/lib/caring-copy";
import {
  buildChatSummary,
  saveChatContext,
  CHAT_GITA_ROUTE,
} from "@/lib/chat-context";
import {
  displayRashi,
  displayPlanet,
  displayNakshatra,
  resolveKundliLang,
} from "@/lib/kundli-i18n";

// ============================================================
// 10 Language Translation Helper
// ============================================================
const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: { 
      title: "जन्म कुंडली", subtitle: "गीता ज्योतिषी द्वारा तैयार", name: "पूरा नाम", dob: "जन्म तिथि", time: "जन्म का समय", place: "जन्म स्थान", calc: "गणना हो रही है...", generate: "कुंडली बनाएं", chart: "जन्म कुंडली", by: "गीता ज्योतिषी द्वारा", lagna: "लग्न", rashi: "चंद्र राशि", nakshatra: "नक्षत्र", dasha: "वर्तमान दशा", planetsTitle: "ग्रह स्पष्ट", planet: "ग्रह", sign: "राशि", house: "भाव", degree: "डिग्री", noPlanets: "ग्रहों की जानकारी उपलब्ध नहीं है", generated: "तैयार किया गया", notice: "विशेष सुझाव:", scareText: "अपनी कुंडली के ग्रहों और सही करियर/विवाह टाइमिंग को समझने के लिए हमारी ज्योतिषी से बात करें।", chatCTA: "ज्योतिषी से बात करें — पहली चैट मुफ्त", wait: "रुकें...", download: "PDF डाउनलोड", again: "दोबारा बनाएं", consentText: "मैं अपनी जन्म तिथि, समय और स्थान को सुरक्षित रूप से सहेजने की सहमति देता/देती हूँ।", unknownTime: "मुझे अपना सही जन्म समय नहीं पता (12:00 PM मान लिया जाएगा)", aiReport: "ज्योतिषीय विश्लेषण", loadingHistory: "आपकी पुरानी कुंडली लोड हो रही है...", moonDegree: "चंद्र डिग्री"
    },
    hinglish: { 
      title: "Janam Kundli", subtitle: "Gita Jyotishi dwara taiyar", name: "Full Name", dob: "Date of Birth", time: "Time of Birth", place: "Place of Birth", calc: "Calculating...", generate: "Generate Kundli", chart: "Birth Chart", by: "By Gita Jyotishi", lagna: "Lagna", rashi: "Moon Sign", nakshatra: "Nakshatra", dasha: "Current Dasha", planetsTitle: "Graha Spashta", planet: "Planet", sign: "Sign", house: "House", degree: "Degree", noPlanets: "Planetary details unavailable", generated: "Generated on", notice: "Special Advice:", scareText: "Apni kundli ke grahon aur sahi career/vivah timing ko samajhne ke liye humari jyotishi se baat karein.", chatCTA: "Jyotishi se baat karein — First chat FREE", wait: "Wait...", download: "Download PDF", again: "Calculate Again", consentText: "Main apni janm tithi, samay aur sthan ko securely save karne ki consent deta/deti hoon.", unknownTime: "Mujhe apna exact birth time nahi pata (12:00 PM assume kiya jayega)", aiReport: "Jyotishiy Vishleshan", loadingHistory: "Aapki purani kundli load ho rahi hai...", moonDegree: "Moon Degree"
    },
    en: { 
      title: "Janam Kundli", subtitle: "Prepared by Gita Jyotishi", name: "Full Name", dob: "Date of Birth", time: "Time of Birth", place: "Place of Birth", calc: "Calculating...", generate: "Generate Kundli", chart: "Birth Chart", by: "By Gita Jyotishi", lagna: "Lagna", rashi: "Moon Sign", nakshatra: "Nakshatra", dasha: "Current Dasha", planetsTitle: "Planetary Positions", planet: "Planet", sign: "Sign", house: "House", degree: "Degree", noPlanets: "Planetary details unavailable", generated: "Generated on", notice: "Special Advice:", scareText: "Talk to our Jyotishi to understand the planets in your chart and accurate career/marriage timing.", chatCTA: "Talk to Jyotishi — First chat FREE", wait: "Wait...", download: "Download PDF", again: "Calculate Again", consentText: "I consent to storing my birth details securely to generate my personal kundli and readings.", unknownTime: "I don't know my exact birth time (12:00 PM will be assumed)", aiReport: "Astrological Analysis", loadingHistory: "Loading your previous kundli...", moonDegree: "Moon Degree"
    },
    te: {
      title: "జన్మ కుండలి", subtitle: "గీత జ్యోతిష్యుడు తయారుచేసారు", name: "పూర్తి పేరు", dob: "పుట్టిన తేదీ", time: "పుట్టిన సమయం", place: "పుట్టిన స్థలం", calc: "లెక్కిస్తున్నాము...", generate: "కుండలి రూపొందించండి", chart: "జన్మ కుండలి", by: "గీత జ్యోతిష్యుడు ద్వారా", lagna: "లగ్నం", rashi: "చంద్ర రాశి", nakshatra: "నక్షత్రం", dasha: "ప్రస్తుత దశ", planetsTitle: "గ్రహ స్థితి", planet: "గ్రహం", sign: "రాశి", house: "భావం", degree: "డిగ్రీ", noPlanets: "గ్రహ వివరాలు అందుబాటులో లేవు", generated: "రూపొందించిన తేదీ", notice: "ప్రత్యేక సూచన:", scareText: "మీ కుండలిలోని గ్రహాలు, సరైన కెరీర్/వివాహ సమయం అర్థం చేసుకోవడానికి మా జ్యోతిష్యుడితో మాట్లాడండి.", chatCTA: "జ్యోతిష్యుడితో మాట్లాడండి — మొదటి చాట్ ఉచితం", wait: "ఆగండి...", download: "PDF డౌన్‌లోడ్", again: "మళ్లీ లెక్కించండి", consentText: "నా పుట్టిన తేదీ, సమయం, స్థలాన్ని సురక్షితంగా భద్రపరచడానికి నేను సమ్మతిస్తున్నాను.", unknownTime: "నాకు నా ఖచ్చితమైన పుట్టిన సమయం తెలియదు (12:00 PM గా భావించబడుతుంది)", aiReport: "జ్యోతిష్య విశ్లేషణ", loadingHistory: "మీ పాత కుండలి లోడ్ అవుతోంది...", moonDegree: "చంద్ర డిగ్రీ"
    },
    ta: {
      title: "ஜன்ம ஜாதகம்", subtitle: "கீதா ஜோதிடரால் தயாரிக்கப்பட்டது", name: "முழு பெயர்", dob: "பிறந்த தேதி", time: "பிறந்த நேரம்", place: "பிறந்த இடம்", calc: "கணக்கிடப்படுகிறது...", generate: "ஜாதகம் உருவாக்கு", chart: "பிறப்பு ஜாதகம்", by: "கீதா ஜோதிடரால்", lagna: "லக்னம்", rashi: "சந்திர ராசி", nakshatra: "நட்சத்திரம்", dasha: "தற்போதைய தசை", planetsTitle: "கிரக நிலைகள்", planet: "கிரகம்", sign: "ராசி", house: "பாவம்", degree: "டிகிரி", noPlanets: "கிரக விவரங்கள் இல்லை", generated: "உருவாக்கப்பட்டது", notice: "சிறப்பு ஆலோசனை:", scareText: "உங்கள் ஜாதகத்தில் உள்ள கிரகங்களையும், சரியான திருமண/தொழில் நேரத்தையும் புரிந்துகொள்ள எங்கள் ஜோதிடரிடம் பேசுங்கள்.", chatCTA: "ஜோதிடரிடம் பேசுங்கள் — முதல் அரட்டை இலவசம்", wait: "காத்திருங்கள்...", download: "PDF பதிவிறக்கம்", again: "மீண்டும் கணக்கிடு", consentText: "எனது பிறந்த தேதி, நேரம், இடத்தைப் பாதுகாப்பாகச் சேமிக்க நான் ஒப்புக்கொள்கிறேன்.", unknownTime: "எனக்கு எனது சரியான பிறந்த நேரம் தெரியாது (12:00 PM எனக் கொள்ளப்படும்)", aiReport: "ஜோதிடப் பகுப்பாய்வு", loadingHistory: "உங்கள் பழைய ஜாதகம் ஏற்றப்படுகிறது...", moonDegree: "சந்திர டிகிரி"
    },
    kn: {
      title: "ಜನ್ಮ ಕುಂಡಲಿ", subtitle: "ಗೀತಾ ಜ್ಯೋತಿಷಿಯಿಂದ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ", name: "ಪೂರ್ಣ ಹೆಸರು", dob: "ಜನ್ಮ ದಿನಾಂಕ", time: "ಜನ್ಮ ಸಮಯ", place: "ಜನ್ಮ ಸ್ಥಳ", calc: "ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತಿದೆ...", generate: "ಕುಂಡಲಿ ರಚಿಸಿ", chart: "ಜನ್ಮ ಕುಂಡಲಿ", by: "ಗೀತಾ ಜ್ಯೋತಿಷಿಯಿಂದ", lagna: "ಲಗ್ನ", rashi: "ಚಂದ್ರ ರಾಶಿ", nakshatra: "ನಕ್ಷತ್ರ", dasha: "ಪ್ರಸ್ತುತ ದಶಾ", planetsTitle: "ಗ್ರಹ ಸ್ಥಿತಿ", planet: "ಗ್ರಹ", sign: "ರಾಶಿ", house: "ಭಾವ", degree: "ಡಿಗ್ರಿ", noPlanets: "ಗ್ರಹ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ", generated: "ರಚಿಸಿದ ದಿನಾಂಕ", notice: "ವಿಶೇಷ ಸಲಹೆ:", scareText: "ನಿಮ್ಮ ಕುಂಡಲಿಯ ಗ್ರಹಗಳು ಮತ್ತು ಸರಿಯಾದ ವೃತ್ತಿ/ವಿವಾಹ ಸಮಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಮ್ಮ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ.", chatCTA: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", wait: "ನಿರೀಕ್ಷಿಸಿ...", download: "PDF ಡೌನ್‌ಲೋಡ್", again: "ಮತ್ತೆ ಲೆಕ್ಕ ಹಾಕಿ", consentText: "ನನ್ನ ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ಸ್ಥಳವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.", unknownTime: "ನನಗೆ ನನ್ನ ನಿಖರವಾದ ಜನ್ಮ ಸಮಯ ಗೊತ್ತಿಲ್ಲ (12:00 PM ಎಂದು ಭಾವಿಸಲಾಗುತ್ತದೆ)", aiReport: "ಜ್ಯೋತಿಷ್ಯ ವಿಶ್ಲೇಷಣೆ", loadingHistory: "ನಿಮ್ಮ ಹಳೆಯ ಕುಂಡಲಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...", moonDegree: "ಚಂದ್ರ ಡಿಗ್ರಿ"
    },
    bn: {
      title: "জন্ম কুণ্ডলী", subtitle: "গীতা জ্যোতিষী দ্বারা প্রস্তুত", name: "পুরো নাম", dob: "জন্ম তারিখ", time: "জন্ম সময়", place: "জন্মস্থান", calc: "গণনা চলছে...", generate: "কুণ্ডলী তৈরি করুন", chart: "জন্ম কুণ্ডলী", by: "গীতা জ্যোতিষী দ্বারা", lagna: "লগ্ন", rashi: "চন্দ্র রাশি", nakshatra: "নক্ষত্র", dasha: "বর্তমান দশা", planetsTitle: "গ্রহের অবস্থান", planet: "গ্রহ", sign: "রাশি", house: "ভাব", degree: "ডিগ্রি", noPlanets: "গ্রহের তথ্য পাওয়া যায়নি", generated: "তৈরির তারিখ", notice: "বিশেষ পরামর্শ:", scareText: "আপনার কুণ্ডলীর গ্রহ এবং সঠিক ক্যারিয়ার/বিবাহের সময় বুঝতে আমাদের জ্যোতিষীর সাথে কথা বলুন।", chatCTA: "জ্যোতিষীর সাথে কথা বলুন — প্রথম চ্যাট ফ্রি", wait: "অপেক্ষা করুন...", download: "PDF ডাউনলোড", again: "আবার তৈরি করুন", consentText: "আমি আমার জন্ম তারিখ, সময় ও স্থান নিরাপদে সংরক্ষণের সম্মতি দিচ্ছি।", unknownTime: "আমার সঠিক জন্ম সময় জানা নেই (12:00 PM ধরা হবে)", aiReport: "জ্যোতিষ বিশ্লেষণ", loadingHistory: "আপনার পুরনো কুণ্ডলী লোড হচ্ছে...", moonDegree: "চন্দ্র ডিগ্রি"
    },
    mr: {
      title: "जन्म कुंडली", subtitle: "गीता ज्योतिषींनी तयार केलेली", name: "पूर्ण नाव", dob: "जन्म तारीख", time: "जन्म वेळ", place: "जन्म ठिकाण", calc: "गणना सुरू आहे...", generate: "कुंडली तयार करा", chart: "जन्म कुंडली", by: "गीता ज्योतिषींनी", lagna: "लग्न", rashi: "चंद्र रास", nakshatra: "नक्षत्र", dasha: "सध्याची दशा", planetsTitle: "ग्रह स्थिती", planet: "ग्रह", sign: "रास", house: "भाव", degree: "डिग्री", noPlanets: "ग्रहांची माहिती उपलब्ध नाही", generated: "तयार केली", notice: "विशेष सल्ला:", scareText: "तुमच्या कुंडलीतील ग्रह आणि योग्य करिअर/लग्नाची वेळ समजून घेण्यासाठी आमच्या ज्योतिषाशी बोला.", chatCTA: "ज्योतिषाशी बोला — पहिली चॅट मोफत", wait: "थांबा...", download: "PDF डाउनलोड", again: "पुन्हा तयार करा", consentText: "मी माझी जन्म तारीख, वेळ आणि ठिकाण सुरक्षितपणे जतन करण्यास संमती देतो/देते.", unknownTime: "मला माझी अचूक जन्म वेळ माहीत नाही (12:00 PM गृहीत धरली जाईल)", aiReport: "ज्योतिषीय विश्लेषण", loadingHistory: "तुमची जुनी कुंडली लोड होत आहे...", moonDegree: "चंद्र डिग्री"
    },
    gu: {
      title: "જન્મ કુંડળી", subtitle: "ગીતા જ્યોતિષી દ્વારા તૈયાર", name: "પૂરું નામ", dob: "જન્મ તારીખ", time: "જન્મ સમય", place: "જન્મ સ્થળ", calc: "ગણતરી થઈ રહી છે...", generate: "કુંડળી બનાવો", chart: "જન્મ કુંડળી", by: "ગીતા જ્યોતિષી દ્વારા", lagna: "લગ્ન", rashi: "ચંદ્ર રાશિ", nakshatra: "નક્ષત્ર", dasha: "વર્તમાન દશા", planetsTitle: "ગ્રહ સ્થિતિ", planet: "ગ્રહ", sign: "રાશિ", house: "ભાવ", degree: "ડિગ્રી", noPlanets: "ગ્રહોની માહિતી ઉપલબ્ધ નથી", generated: "બનાવ્યાની તારીખ", notice: "ખાસ સૂચન:", scareText: "તમારી કુંડળીના ગ્રહો અને સાચો કારકિર્દી/લગ્ન સમય સમજવા અમારા જ્યોતિષી સાથે વાત કરો.", chatCTA: "જ્યોતિષી સાથે વાત કરો — પ્રથમ ચેટ મફત", wait: "રાહ જુઓ...", download: "PDF ડાઉનલોડ", again: "ફરી બનાવો", consentText: "હું મારી જન્મ તારીખ, સમય અને સ્થળ સુરક્ષિત રીતે સાચવવાની સંમતિ આપું છું.", unknownTime: "મને મારો ચોક્કસ જન્મ સમય ખબર નથી (12:00 PM માની લેવાશે)", aiReport: "જ્યોતિષીય વિશ્લેષણ", loadingHistory: "તમારી જૂની કુંડળી લોડ થઈ રહી છે...", moonDegree: "ચંદ્ર ડિગ્રી"
    },
    ml: {
      title: "ജന്മ കുണ്ഡലി", subtitle: "ഗീത ജ്യോതിഷി തയ്യാറാക്കിയത്", name: "മുഴുവൻ പേര്", dob: "ജനന തീയതി", time: "ജനന സമയം", place: "ജനന സ്ഥലം", calc: "കണക്കാക്കുന്നു...", generate: "കുണ്ഡലി ഉണ്ടാക്കുക", chart: "ജന്മ കുണ്ഡലി", by: "ഗീത ജ്യോതിഷി", lagna: "ലഗ്നം", rashi: "ചന്ദ്ര രാശി", nakshatra: "നക്ഷത്രം", dasha: "നിലവിലെ ദശ", planetsTitle: "ഗ്രഹ സ്ഥിതി", planet: "ഗ്രഹം", sign: "രാശി", house: "ഭാവം", degree: "ഡിഗ്രി", noPlanets: "ഗ്രഹ വിവരങ്ങൾ ലഭ്യമല്ല", generated: "ഉണ്ടാക്കിയ തീയതി", notice: "പ്രത്യേക നിർദ്ദേശം:", scareText: "നിങ്ങളുടെ കുണ്ഡലിയിലെ ഗ്രഹങ്ങളും ശരിയായ കരിയർ/വിവാഹ സമയവും മനസ്സിലാക്കാൻ ഞങ്ങളുടെ ജ്യോതിഷിയുമായി സംസാരിക്കൂ.", chatCTA: "ജ്യോതിഷിയുമായി സംസാരിക്കൂ — ആദ്യ ചാറ്റ് സൗജന്യം", wait: "കാത്തിരിക്കൂ...", download: "PDF ഡൗൺലോഡ്", again: "വീണ്ടും ഉണ്ടാക്കുക", consentText: "എന്റെ ജനന തീയതി, സമയം, സ്ഥലം സുരക്ഷിതമായി സൂക്ഷിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.", unknownTime: "എന്റെ കൃത്യമായ ജനന സമയം എനിക്കറിയില്ല (12:00 PM ആയി കണക്കാക്കും)", aiReport: "ജ്യോതിഷ വിശകലനം", loadingHistory: "നിങ്ങളുടെ പഴയ കുണ്ഡലി ലോഡ് ചെയ്യുന്നു...", moonDegree: "ചന്ദ്ര ഡിഗ്രി"
    },
  };
  return ui[lang]?.[key] || ui["en"][key] || ui["hi"][key] || "";
};

export default function KundliClient() {
  const { theme, lang, me, loading: authLoading } = useApp(); // authLoading add kiya
  const router = useRouter();
  const isDark = theme === "dark";
  
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [chart, setChart] = useState<any>(null);
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [suggestedChatPrompt, setSuggestedChatPrompt] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [consent, setConsent] = useState(false);
  const [notSureTime, setNotSureTime] = useState(false);
  // Paywall badge (server is the source of truth — see /api/kundli GET/POST):
  // "Free 2/2" before the 1st free Kundli, "Free 1/2" after it,
  // "Premium: Unlimited" for premium users, "" once free quota is used.
  const [freeLeft, setFreeLeft] = useState<number | "unlimited" | null>(null);

  const pdfRef = useRef<HTMLDivElement>(null);
  const t = (key: string) => getUIText(lang, key);
  // Kundli terms in the user's chosen language (lib/kundli-i18n.ts):
  // "गुरु (Jupiter)", "मिथुन (Gemini)" — chosen language first, simple
  // English only as a light aid in parentheses, never as a replacement.
  const kLang = resolveKundliLang(lang);
  const rashiOf = (v: any): string => {
    const name = typeof v === "string" ? v : v?.rashiName || v?.rashiNameHi || v?.name;
    return name ? displayRashi(name, kLang) : "";
  };
  const planetOf = (v: any): string => {
    const name = typeof v === "string" ? v : v?.name;
    return name ? displayPlanet(name, kLang) : "";
  };
  const nakshatraOf = (v: any): string => {
    const name = typeof v === "string" ? v : v?.name;
    return name ? displayNakshatra(name, kLang) : "";
  };
  // Caring paywall copy (lib/caring-copy.ts): warm, no pressure/guilt.
  const pc = paywallCopy("kundli", lang);

  // 🔥 PAGE PROTECTION: Check authentication on load
  useEffect(() => {
    if (authLoading) return; 
    if (!me?.user || me.user.isGuest) {
      router.replace("/login"); 
    }
  }, [authLoading, me, router]);

  // Fetch existing kundli
  useEffect(() => {
    let cancelled = false;
    async function fetchExisting() {
      try {
        const res = await fetch("/api/kundli", { cache: "no-store" });
        const data = await res.json().catch(() => null);
        if (cancelled || !data) return;
        
        if (data.chart) setChart(data.chart);
        if (typeof data.freeLeft === "number" || data.freeLeft === "unlimited") setFreeLeft(data.freeLeft);
        if (data.interpretation && typeof data.interpretation === "string") setInterpretation(data.interpretation);
        if (data.suggestedChatPrompt && typeof data.suggestedChatPrompt === "string") setSuggestedChatPrompt(data.suggestedChatPrompt);
        
        if (data.birth) {
          setName(String(data.birth.name || ""));
          setDob(String(data.birth.dob || ""));
          setTime(String(data.birth.birthTime || ""));
          setPlace(String(data.birth.birthPlace || ""));
          if (data.birth.isBirthTimeUnknown) setNotSureTime(true);
        }
      } catch (e) {
        console.error("Fetch existing kundli failed", e);
      } finally {
        if (!cancelled) setHistoryLoading(false);
      }
    }
    void fetchExisting();
    return () => { cancelled = true; };
  }, [me?.user]);

  const pageClass = isDark ? "bg-[#0A0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151d2c] shadow-lg" : "border-orange-100 bg-white shadow-md";
  const inputClass = isDark ? "w-full rounded-xl border border-slate-700 bg-[#0A0F19] p-4 text-[15px] font-medium focus:border-[#ff6b00] focus:outline-none text-white transition-colors" : "w-full rounded-xl border border-gray-300 bg-white p-4 text-[15px] font-medium focus:border-[#ff6b00] focus:outline-none text-gray-900 shadow-sm transition-colors";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 🔥 FIX: Check authentication before submit
    if (!me?.user || me.user.isGuest) {
      router.push("/login"); 
      return;
    }

    if (!consent) {
      setError(t("consentText")); 
      return;
    }
    
    setLoading(true);
    setError("");
    setChart(null);
    setInterpretation(null);
    setSuggestedChatPrompt(null);

    try {
      const res = await fetch("/api/kundli", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, 
          dateOfBirth: dob, 
          timeOfBirth: notSureTime ? "12:00" : time, 
          isBirthTimeUnknown: notSureTime, 
          placeOfBirth: place, 
          language: lang, 
          consent: true
        }),
      });
      
      const data = await res.json().catch(() => null);
      
      if (res.status === 401) {
        router.push("/login");
        return;
      }

      if (res.status === 402 || data?.code === "WALLET_RECHARGE_REQUIRED") {
        router.push("/wallet?reason=kundli_limit");
        return;
      }

      if (!res.ok) {
        throw new Error(data?.error || t("generate") + " Failed");
      }
      
      if (data?.chart) setChart(data.chart);
      if (typeof data?.freeLeft === "number" || data?.freeLeft === "unlimited") setFreeLeft(data.freeLeft);
      if (data?.interpretation && typeof data.interpretation === "string") setInterpretation(data.interpretation);
      if (data?.suggestedChatPrompt && typeof data.suggestedChatPrompt === "string") setSuggestedChatPrompt(data.suggestedChatPrompt);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!pdfRef.current) return;
    setIsDownloading(true);
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const html2pdf = (await import("html2pdf.js")).default;
      
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Kundli_${name || "User"}.pdf`,
        image:        { type: 'jpeg' as const, quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, backgroundColor: "#ffffff", logging: false }, 
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
      };

      await html2pdf().set(opt).from(pdfRef.current).save();
    } catch (error) {
      console.error("PDF Generation Error:", error);
      alert("PDF download failed. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Kundli → Chat handoff (lib/chat-context.ts): the full Kundli summary is
  // saved to sessionStorage — never into the URL, so birth details (name,
  // DOB, time, place) never leak into a shareable link — and the chat page
  // prefills it as an editable draft. Never auto-sent; the user edits it
  // or presses Send. Button label/copy below is unchanged.
  const handleChatNow = () => {
    if (!chart) return;
    const summaryText = buildChatSummary(
      "kundli",
      {
        name,
        dob,
        time: notSureTime ? "12:00 PM" : time,
        place,
        lagna: rashiOf(chart.lagna),
        lagnaDegree: chart.lagna?.degreeInSign,
        moonSign: rashiOf(chart.moonSign),
        nakshatra: nakshatraOf(chart.nakshatra),
        nakshatraPada: chart.nakshatra?.pada,
        dashaMaha: planetOf(chart.currentDasha?.maha ?? chart.currentDasha),
        dashaMahaUntil: chart.currentDasha?.mahaUntil,
        dashaAntar: planetOf(chart.currentDasha?.antar),
        planets: Array.isArray(chart.planets)
          ? chart.planets.map((p: any) => ({
              planet: planetOf(p.planet),
              rashi: rashiOf(p.rashiName),
              house: p.house,
              degree: p.degreeInSign,
              retrograde: p.retrograde,
            }))
          : [],
      },
      lang,
    );
    if (summaryText) saveChatContext("kundli", summaryText, lang);
    router.push(CHAT_GITA_ROUTE);
  };

  const resetForm = () => {
    setChart(null);
    setInterpretation(null);
    setSuggestedChatPrompt(null);
  };

  // 🔥 LOADING & AUTH CHECK UI
  if (authLoading || historyLoading || !me?.user || me.user.isGuest) {
    return (
      <div className={`min-h-[100dvh] flex flex-col items-center justify-center ${pageClass}`}>
        <Sparkles className="animate-spin text-[#ff6b00] mb-4" size={40} />
        <p className="text-[15px] font-bold text-[#ff6b00]">{historyLoading ? t("loadingHistory") : "Checking authentication..."}</p>
      </div>
    );
  }

  return (
    <main className={`min-h-[100dvh] w-full pb-36 ${pageClass} font-sans`}>
      
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 space-y-5">
        
        {/* HEADER */}
        <header className={`flex items-center gap-3 rounded-2xl border p-4 ${cardClass}`}>
          <Link href="/" className={`rounded-xl p-2.5 transition-colors ${isDark ? "bg-[#0A0F19] text-slate-300" : "bg-orange-50 text-orange-600"}`}>
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-[17px] sm:text-[20px] font-black uppercase tracking-tight text-[#ff6b00]">{t("title")}</h1>
            <p className={`text-[11px] sm:text-[13px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("subtitle")}</p>
          </div>
        </header>

        {/* FORM */}
        {!chart && (
          <form onSubmit={handleSubmit} className={`space-y-5 rounded-[1.5rem] border p-6 sm:p-8 ${cardClass}`}>
            <div className="space-y-2">
              <label className={`text-[12px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("name")}</label>
              <input required value={name} onChange={e => setName(e.target.value)} className={inputClass} placeholder="e.g. Rahul Sharma" />
            </div>
            
            <div className="space-y-2">
              <label className={`text-[12px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("dob")}</label>
              <input required type="date" value={dob} onChange={e => setDob(e.target.value)} className={inputClass} />
            </div>
            
            <div className="space-y-2">
              <label className={`text-[12px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("time")}</label>
              <input required type="time" value={time} onChange={e => setTime(e.target.value)} disabled={notSureTime} className={`${inputClass} ${notSureTime ? "opacity-50" : ""}`} />
              
              <div className={`flex items-center gap-3 mt-3 p-3 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/30" : "border-gray-200 bg-gray-50"}`}>
                <input type="checkbox" id="unknownTime" checked={notSureTime} onChange={e => setNotSureTime(e.target.checked)} className="w-5 h-5 accent-[#ff6b00] cursor-pointer rounded" />
                <label htmlFor="unknownTime" className={`text-[12.5px] font-medium cursor-pointer ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t("unknownTime")}</label>
              </div>
            </div>

            <div className="space-y-2">
              <label className={`text-[12px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("place")}</label>
              <input required value={place} onChange={e => setPlace(e.target.value)} className={inputClass} placeholder="e.g. New Delhi, India" />
            </div>

            <div className={`flex items-start gap-3 p-3 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/30" : "border-orange-100 bg-orange-50/50"}`}>
              <input type="checkbox" id="consent" checked={consent} onChange={e => setConsent(e.target.checked)} className="w-5 h-5 mt-0.5 accent-[#ff6b00] cursor-pointer rounded" />
              <label htmlFor="consent" className={`text-[12px] font-medium cursor-pointer leading-tight ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t("consentText")}</label>
            </div>

            {error && <p className="text-red-500 text-[13px] font-bold text-center">{error}</p>}

            {/* Paywall: 2 free Kundli per user, 3rd onwards ₹2 (wallet). */}
            {freeLeft !== null && freeLeft !== 0 && (
              <p className="text-center text-[13px] font-bold text-emerald-500">
                {freeLeft === "unlimited" ? "Premium: Unlimited" : `Free ${freeLeft}/2`}
              </p>
            )}
            {freeLeft === 0 && (
              <div className={`rounded-xl border p-4 text-center space-y-2 ${isDark ? "border-orange-500/40 bg-orange-500/10" : "border-orange-200 bg-orange-50"}`}>
                <p className="text-[14px] font-black text-[#ff6b00]">{pc.title}</p>
                <p className={`text-[13px] font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>{pc.sub}</p>
                <ul className={`text-left text-[13px] font-medium space-y-1 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  {pc.whatYouGet.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <p className="text-[12px] font-bold text-emerald-500">{pc.trust}</p>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full bg-[#ff6b00] hover:bg-[#e65c00] text-white font-black text-[16px] uppercase tracking-wider py-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2">
              {loading ? <><Loader2 className="animate-spin" size={20} /> {t("calc")}</> : <><Sparkles size={20} /> {t("generate")}</>}
            </button>
          </form>
        )}

        {/* CHART RESULT */}
        {chart && (
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* PDF Content Area */}
            <div ref={pdfRef} className={`rounded-[1.5rem] border overflow-hidden ${cardClass}`}>
              
              <div className="bg-gradient-to-r from-[#ff6b00] to-[#ff9a44] p-6 text-center text-white relative">
                <h2 className="text-2xl font-black mb-1">{name}</h2>
                <p className="text-[13px] opacity-90">{dob} • {notSureTime ? "12:00 PM" : time} • {place}</p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20"></div>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className={`p-3 rounded-xl text-center border ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-orange-50 border-orange-100"}`}>
                    <p className="text-[10px] font-bold text-[#ff6b00] uppercase tracking-wider mb-1">{t("lagna")}</p>
                    <p className="text-[14px] font-black">{rashiOf(chart.lagna) || "-"}</p>
                  </div>
                  <div className={`p-3 rounded-xl text-center border ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-orange-50 border-orange-100"}`}>
                    <p className="text-[10px] font-bold text-[#ff6b00] uppercase tracking-wider mb-1">{t("rashi")}</p>
                    <p className="text-[14px] font-black">{rashiOf(chart.moonSign) || "-"}</p>
                  </div>
                  <div className={`p-3 rounded-xl text-center border ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-orange-50 border-orange-100"}`}>
                    <p className="text-[10px] font-bold text-[#ff6b00] uppercase tracking-wider mb-1">{t("nakshatra")}</p>
                    <p className="text-[14px] font-black">{nakshatraOf(chart.nakshatra) || "-"}</p>
                  </div>
                  {chart.currentDasha && (
                    <div className={`p-3 rounded-xl text-center border ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-orange-50 border-orange-100"}`}>
                      <p className="text-[10px] font-bold text-[#ff6b00] uppercase tracking-wider mb-1">{t("dasha")}</p>
                      <p className="text-[14px] font-black">{planetOf(chart.currentDasha?.maha ?? chart.currentDasha) || "-"}</p>
                    </div>
                  )}
                </div>

                {/* Planets Table */}
                <div>
                  <h3 className="text-[14px] font-black text-[#ff6b00] mb-3 uppercase tracking-wider">{t("planetsTitle")}</h3>
                  <div className={`rounded-xl border overflow-hidden ${isDark ? "border-slate-700" : "border-gray-200"}`}>
                    <table className="w-full text-left text-[12.5px]">
                      <thead className={`${isDark ? "bg-slate-800 text-slate-300" : "bg-gray-50 text-gray-600"} font-bold`}>
                        <tr>
                          <th className="px-4 py-3">{t("planet")}</th>
                          <th className="px-4 py-3">{t("sign")}</th>
                          <th className="px-4 py-3">{t("house")}</th>
                          <th className="px-4 py-3">{t("degree")}</th> {/* 🔥 Degree Header Added */}
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${isDark ? "divide-slate-700/50" : "divide-gray-100"}`}>
                        {chart.planets?.map((p: any, i: number) => (
                          <tr key={i} className={isDark ? "hover:bg-slate-800/30" : "hover:bg-orange-50/30"}>
                            
                            {/* 1. Planet Name */}
                            <td className="px-4 py-3 font-bold flex items-center gap-2">
                              {planetOf(p.planet) || "-"} 
                              {p.retrograde && <span className="text-[9px] text-red-500 border border-red-500 rounded px-1">R</span>}
                            </td>
                            
                            {/* 2. Rashi */}
                            <td className="px-4 py-3">
                              {rashiOf(p.rashiName) || "-"}
                            </td>
                            
                            {/* 3. House */}
                            <td className="px-4 py-3">
                              {p.house || "-"}
                            </td>
                            
                            {/* 4. Degree (FIXED) */}
                            <td className="px-4 py-3">
                              {typeof p.degreeInSign === "number" 
                                ? `${p.degreeInSign.toFixed(2)}°` 
                                : "-"}
                            </td>
                            
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Interpretation */}
            {interpretation && (
              <div className={`rounded-[1.5rem] border p-6 ${cardClass}`}>
                <h3 className="text-[15px] font-black text-[#ff6b00] mb-4 flex items-center gap-2 uppercase tracking-wider">
                  <Star size={18} /> {t("aiReport")}
                </h3>
                <div className={`prose prose-sm max-w-none text-[14px] leading-relaxed ${isDark ? "prose-invert text-slate-300" : "text-gray-700"}`}>
                  {interpretation.split('\n').map((line, idx) => (
                    <p key={idx} className="mb-2">{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button onClick={resetForm} className={`flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold text-[14px] border transition-all ${isDark ? "border-slate-700 bg-slate-800 hover:bg-slate-700 text-white" : "border-gray-300 bg-white hover:bg-gray-50 text-gray-800"}`}>
                <RefreshCcw size={16} /> {t("again")}
              </button>
              <button onClick={handleDownload} disabled={isDownloading} className="flex-1 flex justify-center items-center gap-2 py-3 rounded-xl font-bold text-[14px] bg-[#ff6b00] hover:bg-[#e65c00] text-white shadow-md transition-all">
                {isDownloading ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />} 
                {t("download")}
              </button>
            </div>

            {/* Chat CTA */}
            <div className={`rounded-2xl border p-5 ${isDark ? "bg-blue-900/20 border-blue-800/50" : "bg-blue-50 border-blue-100"}`}>
              <p className={`text-[13px] font-medium mb-3 ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t("scareText")}</p>
              <button onClick={handleChatNow} className="w-full bg-[#ff6b00] text-white font-black py-3.5 rounded-xl shadow-lg hover:bg-[#e65c00] transition-colors flex justify-center items-center gap-2">
                <MessageCircle size={18} /> {t("chatCTA")}
              </button>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}