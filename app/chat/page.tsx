// app/chat/page.tsx
"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import type { FormEvent, ChangeEvent } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Send, Sparkles, Plus, Wallet, X, Copy, Check, Download, Menu, Heart, ImageIcon, ChevronLeft, ArrowLeft, Search, User, Calendar, Clock, MapPin, UserPlus } from "lucide-react";

import { useApp } from "../Providers";
import HistorySidebar from "../components/HistorySidebar";
import CitySearchInput from "@/components/CitySearchInput";
import { LANGUAGES, type Lang } from "../../i18n";
import { needsWalletRedirect } from "@/lib/wallet-gate";
import { buildChatPdfTranscript, chatPdfFilename } from "@/lib/chat-pdf";
import ChatMarkdown from "@/components/ChatMarkdown";
import FreeLimitCard from "@/components/FreeLimitCard";
import { saveChatContext } from "@/lib/chat-context";
import { useChatScroll } from "@/lib/chat-scroll";

type Message = { id: string; role: "user" | "assistant"; content: string; image?: string; handoff?: { toPersona: string; toName: string } };
type Draft = { name: string; dob: string; time: string; place: string; gender: string };

const EMPTY_DRAFT: Draft = { name: "", dob: "", time: "", place: "", gender: "" };

const getPersonaDetails = (p: string) => {
  switch (p) {
    case "kriti": return { name: "Acharya Kriti", img: "/astrologers/kriti.jpg" };
    case "devaki": return { name: "Dr. Devaki Shastri", img: "/astrologers/devaki.jpg" };
    case "gargi": return { name: "Gargi Maa", img: "/astrologers/gargi.jpg" };
    default: return { name: "Gita", img: "/astrologers/riya.jpg" }; 
  }
};

// Loading screen: never a bare spinner on an empty screen — always text
// plus a way back home.
function ChatLoadingScreen() {
  const { lang, theme } = useApp();
  const isDark = theme === "dark";
  const text: Record<string, { loading: string; back: string; trust: string }> = {
    hi: { loading: "चैट खुल रही है…", back: "होम पर वापस", trust: "24x7 उपलब्ध • आपकी जानकारी निजी रहेगी" },
    hinglish: { loading: "Chat khul raha hai…", back: "Home par wapas", trust: "24x7 uplabdh • aapki jaankari private rahegi" },
    en: { loading: "Chat is opening…", back: "Back to Home", trust: "Available 24x7 • your details stay private" },
    te: { loading: "చాట్ తెరుచుకుంటోంది…", back: "హోమ్‌కి తిరిగి", trust: "24x7 అందుబాటులో • మీ వివరాలు ప్రైవేట్‌గా ఉంటాయి" },
    ta: { loading: "அரட்டை திறக்கிறது…", back: "முகப்புக்குத் திரும்பு", trust: "24x7 கிடைக்கும் • உங்கள் விவரங்கள் தனிப்பட்டதாக இருக்கும்" },
    kn: { loading: "ಚಾಟ್ ತೆರೆಯುತ್ತಿದೆ…", back: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ", trust: "24x7 ಲಭ್ಯವಿದೆ • ನಿಮ್ಮ ವಿವರಗಳು ಖಾಸಗಿಯಾಗಿರುತ್ತವೆ" },
    bn: { loading: "চ্যাট খুলছে…", back: "হোমে ফিরে যান", trust: "24x7 উপলব্ধ • আপনার তথ্য ব্যক্তিগত থাকবে" },
    mr: { loading: "चॅट उघडत आहे…", back: "होमवर परत जा", trust: "24x7 उपलब्ध • तुमची माहिती खाजगी राहील" },
    gu: { loading: "ચેટ ખૂલી રહી છે…", back: "હોમ પર પાછા જાઓ", trust: "24x7 ઉપલબ્ધ • તમારી માહિતી ખાનગી રહેશે" },
    ml: { loading: "ചാറ്റ് തുറക്കുന്നു…", back: "ഹോമിലേക്ക് മടങ്ങുക", trust: "24x7 ലഭ്യമാണ് • നിങ്ങളുടെ വിവരങ്ങൾ സ്വകാര്യമായിരിക്കും" },
  };
  const s = text[lang] || text.en;
  return (
    <div className={`flex h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center ${isDark ? "bg-[#0B0F19] text-slate-200" : "bg-[#FEF8EF] text-slate-700"}`}>
      <div className="flex -space-x-3">
        {[{ name: "Gita", img: "/astrologers/riya.jpg" }, { name: "Acharya Kriti", img: "/astrologers/kriti.jpg" }, { name: "Dr. Devaki Shastri", img: "/astrologers/devaki.jpg" }, { name: "Gargi Maa", img: "/astrologers/gargi.jpg" }].map((a) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={a.name} src={a.img} alt={a.name} width={64} height={64} className="h-16 w-16 rounded-full border-[3px] border-[#ff6b00] object-cover shadow-lg" />
        ))}
      </div>
      <p className="text-[15px] font-semibold">{s.loading}</p>
      <p className={`flex items-center gap-1.5 text-[12.5px] font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
        <Sparkles className="animate-spin text-[#ff6b00]" size={14} /> {s.trust}
      </p>
      <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
        <ArrowLeft size={16} strokeWidth={3} /> {s.back}
      </Link>
    </div>
  );
}

function ChatPageContent() {
  const { lang, setLanguage, me, refresh, loading, sessionError, theme, t } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter(); 

  // 🔥 FIX 1: URL से persona पढ़ें, अगर नहीं है तो 'gita' डिफ़ॉल्ट रखें
  const [persona, setPersona] = useState(searchParams.get("persona") || "gita");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showFreeLimitCard, setShowFreeLimitCard] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  
  // Onboarding State
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardStep, setOnboardStep] = useState(0); 
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [notSureTime, setNotSureTime] = useState(false);
  const [hasConsent, setHasConsent] = useState(false); 
  const [sidebarOpen, setSidebarOpen] = useState(false); 


  const conversationId = useRef("");
  // Wallet se recharge karke wapas aane par ruka hua sawal apne aap
  // bhej diya jayega — user ko dobara Send nahi dabana padega.
  const [autoSendText, setAutoSendText] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLDivElement>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const isDark = theme === "dark";
  const personaDetails = getPersonaDetails(persona);
  // 2 free messages per user (FREE_MESSAGE_LIMIT in /api/chat). Premium
  // users never run out; guests are asked to log in before the first
  // message (approved flow), so the strip shows them a login prompt.
  const freeUsed = me?.user?.freeMessagesUsed ?? 0;
  const freeLeft = Math.max(0, 2 - freeUsed);
  const isPremiumUser = Boolean(me?.user?.premiumUntil && new Date(me.user.premiumUntil) > new Date());

  // LOGIN FIRST (approved flow): a guest — or a session that failed to
  // load — must log in before filling details or sending a message.
  const isGuest = !me?.user || me.user.isGuest;
  // Where to send the user after login: back to the astrologer chat
  // this page was bounced from (?redirect=/chat/<id>), else /chat.
  const loginRedirectTarget = (() => {
    const r = searchParams.get("redirect");
    return r && r.startsWith("/chat/") ? r : "/chat";
  })();

  // 🔥 FIX 2: अगर यूज़र चैट के अंदर रहते हुए दूसरे ज्योतिषी पर जाए, तो state अपडेट हो
  useEffect(() => {
    const urlPersona = searchParams.get("persona");
    if (urlPersona && ["gita", "kriti", "devaki", "gargi"].includes(urlPersona)) {
      setPersona(urlPersona);
    }
  }, [searchParams]);

  // Honour ?redirect= (e.g. /chat/<astrologer> after the per-astrologer
  // page bounces a guest here): once the user is logged in and has
  // birth details, go to the requested chat instead of staying here.
  useEffect(() => {
    if (loading || !me?.user || me.user.isGuest || !me?.birth) return;
    const redirect = searchParams.get("redirect");
    if (redirect && redirect.startsWith("/chat/")) router.replace(redirect);
  }, [loading, me, searchParams, router]);

  // 🔥 10 LANGUAGES HELPER FOR THIS CHAT PAGE
  const getChatText = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      hi: {
        connecting: "ज्योतिषी जुड़ रही हैं...", placeholder: "अपना सवाल लिखें...",
        paywallTitle: "बैलेंस खत्म हो गया है", paywallDesc: "आपके फ्री मैसेज या वॉलेट बैलेंस खत्म हो गए हैं। भविष्य की सच्चाई जानने के लिए रिचार्ज करें।", 
        currentBalance: "वर्तमान बैलेंस", addCash: "अभी रिचार्ज करें", maybeLater: "बाद में", 
        chatEnded: "आपकी चैट अधूरी रह गई... सच्चाई जानने के लिए रिचार्ज करें।", enterName: "अपना पूरा नाम लिखें", freeLeft: "2 फ्री मैसेज में से {n} बचे", freeOver: "फ्री मैसेज खत्म — ₹2/मैसेज या ₹499/महीना Unlimited (AutoPay) के लिए रिचार्ज करें", loginForFree: "लॉगिन करें — 2 फ्री मैसेज पाएँ", loadingChat: "चैट खुल रही है…", backHome: "होम पर वापस", welcome: "नमस्ते! अपना सवाल नीचे लिखें, मैं जवाब देती हूँ।", downloadPdf: "PDF डाउनलोड करें"
      },
      hinglish: {
        connecting: "Jyotishi jud rahi hain...", placeholder: "Apna sawal likhein...",
        paywallTitle: "Balance Exhausted", paywallDesc: "Aapke free messages ya wallet balance khatam ho gaye hain. Future ki sachai jaanne ke liye recharge karein.", 
        currentBalance: "Current Balance", addCash: "Recharge Now", maybeLater: "Maybe Later",
        chatEnded: "Aapki chat adhuri reh gayi... sachai jaanne ke liye recharge karein.", enterName: "Apna poora naam likhein", freeLeft: "{n} of 2 free messages left", freeOver: "Free messages khatam — ₹2/message ya ₹499/month Unlimited (AutoPay) ke liye recharge karein", loginForFree: "Login karein — 2 free messages paayein", loadingChat: "Chat khul raha hai…", backHome: "Home par wapas", welcome: "Namaste! Apna sawal neeche likhein, main jawab deti hoon.", downloadPdf: "PDF Download karein"
      },
      en: {
        connecting: "Astrologer is connecting...", placeholder: "Ask your question...",
        paywallTitle: "Balance Exhausted", paywallDesc: "Your free messages or wallet balance is over. Recharge to uncover the truth about your future.", 
        currentBalance: "Current Balance", addCash: "Recharge Now", maybeLater: "Maybe Later",
        chatEnded: "Your chat was left incomplete... Recharge to hear the truth.", enterName: "Enter your full name", freeLeft: "{n} of 2 free messages left", freeOver: "Free messages over — recharge for ₹2/message or ₹499/month Unlimited (AutoPay)", loginForFree: "Login to get 2 free messages", loadingChat: "Chat is opening…", backHome: "Back to Home", welcome: "Namaste! Type your question below and I will answer.", downloadPdf: "Download PDF"
      },
      te: {
        connecting: "జ్యోతిష్యుడు కనెక్ట్ అవుతున్నారు...", placeholder: "మీ ప్రశ్న అడగండి...",
        paywallTitle: "బ్యాలెన్స్ అయిపోయింది", paywallDesc: "మీ ఉచిత సందేశాలు లేదా వాలెట్ బ్యాలెన్స్ ముగిసింది. మీ భవిష్యత్తు నిజం తెలుసుకోవడానికి రీఛార్జ్ చేయండి.", 
        currentBalance: "ప్రస్తుత బ్యాలెన్స్", addCash: "ఇప్పుడే రీఛార్జ్ చేయండి", maybeLater: "తర్వాత",
        chatEnded: "మీ చాట్ అసంపూర్ణంగా మిగిలిపోయింది... నిజం తెలుసుకోవడానికి రీఛార్జ్ చేయండి.", enterName: "మీ పూర్తి పేరు నమోదు చేయండి", freeLeft: "2 ఉచిత సందేశాలలో {n} మిగిలి ఉన్నాయి", freeOver: "ఉచిత సందేశాలు అయిపోయాయి — కొనసాగించడానికి రీఛార్జ్ చేయండి", loginForFree: "2 ఉచిత సందేశాలు పొందడానికి లాగిన్ చేయండి", loadingChat: "చాట్ తెరుచుకుంటోంది…", backHome: "హోమ్‌కి తిరిగి", welcome: "నమస్తే! మీ ప్రశ్నను క్రింద వ్రాయండి, నేను సమాధానం ఇస్తాను.", downloadPdf: "PDF డౌన్‌లోడ్ చేయండి"
      },
      ta: {
        connecting: "ஜோதிடர் இணைகிறார்...", placeholder: "உங்கள் கேள்வியைக் கேளுங்கள்...",
        paywallTitle: "இருப்பு தீர்ந்தது", paywallDesc: "உங்கள் இலவச செய்திகள் அல்லது பணப்பை இருப்பு தீர்ந்தது. உங்கள் எதிர்கால உண்மையை அறிய ரீசார்ஜ் செய்யுங்கள்.", 
        currentBalance: "தற்போதைய இருப்பு", addCash: "இப்போதே ரீசார்ஜ் செய்", maybeLater: "பின்னர்",
        chatEnded: "உங்கள் அரட்டை முழுமையடையவில்லை... உண்மையை அறிய ரீசார்ஜ் செய்யுங்கள்.", enterName: "உங்கள் முழு பெயரை உள்ளிடுக", freeLeft: "2 இலவச செய்திகளில் {n} மீதம்", freeOver: "இலவச செய்திகள் தீர்ந்தன — தொடர ரீசார்ஜ் செய்யுங்கள்", loginForFree: "2 இலவச செய்திகளைப் பெற உள்நுழைக", loadingChat: "அரட்டை திறக்கிறது…", backHome: "முகப்புக்குத் திரும்பு", welcome: "வணக்கம்! உங்கள் கேள்வியை கீழே எழுதுங்கள், நான் பதிலளிக்கிறேன்.", downloadPdf: "PDF பதிவிறக்கம்"
      },
      kn: {
        connecting: "ಜ್ಯೋತಿಷಿ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದಾರೆ...", placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ...",
        paywallTitle: "ಬ್ಯಾಲೆನ್ಸ್ ಖಾಲಿಯಾಗಿದೆ", paywallDesc: "ನಿಮ್ಮ ಉಚಿತ ಸಂದೇಶಗಳು ಅಥವಾ ವಾಲೆಟ್ ಬ್ಯಾಲೆನ್ಸ್ ಮುಗಿದಿದೆ. ನಿಮ್ಮ ಭವಿಷ್ಯದ ಸತ್ಯ ತಿಳಿಯಲು ರೀಚಾರ್ಜ್ ಮಾಡಿ.", 
        currentBalance: "ಪ್ರಸ್ತುತ ಬ್ಯಾಲೆನ್ಸ್", addCash: "ಈಗಲೇ ರೀಚಾರ್ಜ್ ಮಾಡಿ", maybeLater: "ನಂತರ",
        chatEnded: "ನಿಮ್ಮ ಚಾಟ್ ಅಪೂರ್ಣವಾಗಿದೆ... ಸತ್ಯ ತಿಳಿಯಲು ರೀಚಾರ್ಜ್ ಮಾಡಿ.", enterName: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ", freeLeft: "2 ಉಚಿತ ಸಂದೇಶಗಳಲ್ಲಿ {n} ಉಳಿದಿವೆ", freeOver: "ಉಚಿತ ಸಂದೇಶಗಳು ಮುಗಿದಿವೆ — ಮುಂದುವರಿಸಲು ರೀಚಾರ್ಜ್ ಮಾಡಿ", loginForFree: "2 ಉಚಿತ ಸಂದೇಶಗಳನ್ನು ಪಡೆಯಲು ಲಾಗಿನ್ ಮಾಡಿ", loadingChat: "ಚಾಟ್ ತೆರೆಯುತ್ತಿದೆ…", backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ", welcome: "ನಮಸ್ತೆ! ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೆಳಗೆ ಬರೆಯಿರಿ, ನಾನು ಉತ್ತರಿಸುತ್ತೇನೆ.", downloadPdf: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ"
      },
      bn: {
        connecting: "জ্যোতিষী সংযোগ করছেন...", placeholder: "আপনার প্রশ্ন জিজ্ঞাসা করুন...",
        paywallTitle: "ব্যালেন্স শেষ", paywallDesc: "আপনার ফ্রি মেসেজ বা ওয়ালেট ব্যালেন্স শেষ। ভবিষ্যতের সত্য জানতে রিচার্জ করুন।", 
        currentBalance: "বর্তমান ব্যালেন্স", addCash: "এখনই রিচার্জ করুন", maybeLater: "পরে",
        chatEnded: "আপনার চ্যাট অসম্পূর্ণ ছিল... সত্য জানতে রিচার্জ করুন।", enterName: "আপনার পুরো নাম লিখুন", freeLeft: "২টি ফ্রি মেসেজের মধ্যে {n}টি বাকি", freeOver: "ফ্রি মেসেজ শেষ — চালিয়ে যেতে রিচার্জ করুন", loginForFree: "২টি ফ্রি মেসেজ পেতে লগইন করুন", loadingChat: "চ্যাট খুলছে…", backHome: "হোমে ফিরে যান", welcome: "নমস্কার! আপনার প্রশ্ন নিচে লিখুন, আমি উত্তর দেব।", downloadPdf: "PDF ডাউনলোড করুন"
      },
      mr: {
        connecting: "ज्योतिषी जोडत आहेत...", placeholder: "तुमचा प्रश्न विचारा...",
        paywallTitle: "बॅलन्स संपला आहे", paywallDesc: "तुमचे फ्री मेसेज किंवा वॉलेट बॅलन्स संपले आहे. भविष्यातील सत्य जाणून घेण्यासाठी रिचार्ज करा.", 
        currentBalance: "सध्याचा बॅलन्स", addCash: "आता रिचार्ज करा", maybeLater: "नंतर",
        chatEnded: "तुमची चॅट अपूर्ण राहिली... सत्य जाणून घेण्यासाठी रिचार्ज करा.", enterName: "तुमचे पूर्ण नाव लिहा", freeLeft: "२ मोफत संदेशांपैकी {n} शिल्लक", freeOver: "फ्री मेसेज संपले — पुढे जाण्यासाठी रिचार्ज करा", loginForFree: "२ मोफत संदेश मिळवण्यासाठी लॉगिन करा", loadingChat: "चॅट उघडत आहे…", backHome: "होमवर परत जा", welcome: "नमस्कार! तुमचा प्रश्न खाली लिहा, मी उत्तर देते.", downloadPdf: "PDF डाउनलोड करा"
      },
      gu: {
        connecting: "જ્યોતિષી જોડાઈ રહ્યા છે...", placeholder: "તમારો પ્રશ્ન પૂછો...",
        paywallTitle: "બેલેન્સ ખતમ", paywallDesc: "તમારા ફ્રી મેસેજ અથવા વોલેટ બેલેન્સ ખતમ થઈ ગયા છે. ભવિષ્યનું સત્ય જાણવા રિચાર્જ કરો.", 
        currentBalance: "વર્તમાન બેલેન્સ", addCash: "હમણાં જ રિચાર્જ કરો", maybeLater: "પછી",
        chatEnded: "તમારી ચેટ અધૂરી રહી ગઈ... સત્ય જાણવા રિચાર્જ કરો.", enterName: "તમારું પૂરું નામ લખો", freeLeft: "૨ ફ્રી મેસેજમાંથી {n} બાકી", freeOver: "ફ્રી મેસેજ ખતમ — આગળ વધવા રિચાર્જ કરો", loginForFree: "૨ ફ્રી મેસેજ મેળવવા લોગિન કરો", loadingChat: "ચેટ ખૂલી રહી છે…", backHome: "હોમ પર પાછા જાઓ", welcome: "નમસ્તે! તમારો પ્રશ્ન નીચે લખો, હું જવાબ આપીશ.", downloadPdf: "PDF ડાઉનલોડ કરો"
      },
      ml: {
        connecting: "ജ്യോതിഷി ബന്ധിപ്പിക്കുന്നു...", placeholder: "നിങ്ങളുടെ ചോദ്യം ചോദിക്കുക...",
        paywallTitle: "ബാലൻസ് തീർന്നു", paywallDesc: "നിങ്ങളുടെ സൗജന്യ സന്ദേശങ്ങളോ വാലറ്റ് ബാലൻസോ തീർന്നു. ഭാവിയുടെ സത്യം അറിയാൻ റീചാർജ് ചെയ്യുക.", 
        currentBalance: "നിലവിലെ ബാലൻസ്", addCash: "ഇപ്പോൾ റീചാർജ് ചെയ്യുക", maybeLater: "പിന്നീട്",
        chatEnded: "നിങ്ങളുടെ ചാറ്റ് അപൂർണ്ണമായി... സത്യം അറിയാൻ റീചാർജ് ചെയ്യുക.", enterName: "നിങ്ങളുടെ മുഴുവൻ പേര് എഴുതുക", freeLeft: "2 സൗജന്യ സന്ദേശങ്ങളിൽ {n} ബാക്കി", freeOver: "സൗജന്യ സന്ദേശങ്ങൾ തീർന്നു — തുടരാൻ റീചാർജ് ചെയ്യുക", loginForFree: "2 സൗജന്യ സന്ദേശങ്ങൾ ലഭിക്കാൻ ലോഗിൻ ചെയ്യുക", loadingChat: "ചാറ്റ് തുറക്കുന്നു…", backHome: "ഹോമിലേക്ക് മടങ്ങുക", welcome: "നമസ്കാരം! നിങ്ങളുടെ ചോദ്യം താഴെ എഴുതൂ, ഞാൻ മറുപടി നൽകാം.", downloadPdf: "PDF ഡൗൺലോഡ് ചെയ്യൂ"
      }
    };
    return dict[lang || "en"]?.[key] || dict["en"][key];
  };

  useEffect(() => {
    if (me?.birth?.name) {
      setShowOnboarding(false);
      setDraft({ 
        name: me.birth.name, 
        dob: me.birth.dob, 
        time: me.birth.birthTime, 
        place: me.birth.birthPlace,
        gender: me.birth.gender || "Not specified"
      });
      setHistoryLoading(false);
    } else {
      setShowOnboarding(true);
      setOnboardStep(0);
    }
  }, [me]);

  const handleNextStep = () => {
    if (onboardStep === 0) { setOnboardStep(1); } 
    else if (onboardStep === 1) { if(draft.name.length < 2) return; setOnboardStep(2); }
    else if (onboardStep === 2) { if(!draft.gender) return; setOnboardStep(3); }
    else if (onboardStep === 3) { if(!draft.dob) return; setOnboardStep(4); }
    else if (onboardStep === 4) { if(!draft.time && !notSureTime) return; setOnboardStep(5); }
  };

  const finishOnboarding = async (isRegistering: boolean) => {
    if (draft.place.length < 2 || !hasConsent) return;

    // NOTE: `me` here is the value from before refresh() — it is stale
    // after the save, so decide guest/logged-in BEFORE the request.
    const wasGuest = !me?.user || me.user.isGuest;

    setIsLoading(true);
    try {
      // saveOnly: only STORE the birth details so the user can proceed.
      // It generates no Kundli, consumes no free generation and charges
      // nothing — that is why guests are allowed to call it. Chatting
      // itself needs login before the first message (approved flow):
      // guests are sent to /login on Send, and after login their
      // 2 free messages apply.
      const response = await fetch("/api/kundli", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          gender: draft.gender,
          dateOfBirth: draft.dob,
          timeOfBirth: notSureTime ? "12:00" : draft.time,
          isBirthTimeUnknown: notSureTime,
          placeOfBirth: draft.place,
          consent: hasConsent,
          isRegistering: isRegistering,
          saveOnly: true
        })
      });

      // Session gone (e.g. expired): send the user to login instead of
      // leaving them stuck on this step with an alert.
      if (response.status === 401) {
        router.push("/login?redirect=/chat");
        return;
      }

      if (!response.ok) throw new Error("Failed");
      await refresh();

      if (isRegistering) {
        localStorage.removeItem("is_guest_user");
        if (wasGuest) {
            router.push("/login?redirect=/chat");
        } else {
            setShowOnboarding(false);
        }
      } else {
        localStorage.setItem("is_guest_user", "true");
        setShowOnboarding(false);
      }

    } catch (error) {
      alert("Details save nahi ho payi. Kripya check karein.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (showOnboarding || loading || !me?.user) return;
    setHistoryLoading(true); setMessages([]); conversationId.current = "";
    fetch(`/api/chat?persona=${persona}`, { cache: "no-store" })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data.messages) && data.messages.length > 0) setMessages(data.messages);
        if (data.conversationId) conversationId.current = data.conversationId;
      }).catch(console.error).finally(() => setHistoryLoading(false));
  }, [persona, loading, me?.user, showOnboarding]);

  // Scroll sirf chat container ke andar, sirf jab user neeche ke paas ho
  // ya usne khud message bheja ho (lib/chat-scroll.ts). scrollIntoView
  // window ko bhi kheench deta tha — keyboard khulne par page jump karta tha.
  const { setScrollRef, handleScroll, rootStyle } = useChatScroll(
    [messages, isLoading, imagePreview],
    messages[messages.length - 1]?.role === "user",
  );

  // Wallet se wapas aane par (402 ke baad): save kiya hua draft wapas
  // input me. Recharge karke aaya ho (autosend flag) to wahi sawal
  // apne aap bhej diya jayega.
  useEffect(() => {
    try {
      const draftText = localStorage.getItem("gitalk_chat_draft");
      const autoSend = localStorage.getItem("gitalk_chat_autosend") === "1";
      localStorage.removeItem("gitalk_chat_autosend");
      if (draftText) {
        localStorage.removeItem("gitalk_chat_draft");
        if (autoSend) setAutoSendText(draftText);
        else setInput(draftText);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!autoSendText || isGuest || historyLoading || isLoading) return;
    const text = autoSendText;
    setAutoSendText(null);
    void sendToAi(undefined, text);
    // sendToAi har render me naya banta hai; sirf autoSendText par chalao.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSendText, isGuest, historyLoading, isLoading]);

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedImage(file); setImagePreview(URL.createObjectURL(file));
  };

  // CHAT PDF (2026-12-07): the astrologer used to promise a PDF that did
  // not exist — and once even invented a fake example.com link. The real
  // power is this button: client-side html2pdf.js (same library Matching
  // uses), transcript only, no API call, no charge, no free-count change.
  // No window.print() fallback here on purpose: print CSS only scopes
  // #kundli-result, so printing the chat would leak nav/wallet/footer.
  async function handleDownloadPdf() {
    const el = pdfRef.current;
    if (!el || messages.length === 0 || downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .set({
          margin: 10,
          filename: chatPdfFilename(persona),
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(el)
        .save();
    } catch {
      alert(lang === "hi" || lang === "hinglish" ? "PDF ban nahi paya. Kripya dobara koshish karein." : "PDF could not be created. Please try again.");
    } finally {
      setDownloadingPdf(false);
    }
  }

  async function sendToAi(e?: FormEvent, text?: string) {
    e?.preventDefault();
    
    // LOGIN FIRST: guests (or an unknown session) go to login BEFORE
    // any message is sent — the API rejects guests with 401 anyway, so
    // sending first only shows an error. The typed text is kept as a
    // draft so it is still in the input after they come back from
    // /login. (The old localStorage "is_guest_user" flag is no longer
    // needed: me.user.isGuest is the source of truth, and it also
    // covers guests who never completed onboarding.)
    if (isGuest) {
      const draftText = (text || input.trim());
      if (draftText) { try { localStorage.setItem("gitalk_chat_draft", draftText); } catch {} }
      router.push(`/login?redirect=${loginRedirectTarget}`);
      return;
    }

    const msg = text || input.trim();
    if ((!msg && !selectedImage) || isLoading) return;
    
    setInput(""); setIsLoading(true);
    const tempImage = imagePreview;
    // Keep the optimistic message id so the 402 path can take it back out
    // (it was never answered) and keep the text as a draft instead.
    const optimisticId = crypto.randomUUID();
    setMessages(prev => [...prev, { id: optimisticId, role: "user", content: msg || "Photo", image: tempImage || undefined }]);
    const imgFile = selectedImage;
    setSelectedImage(null); setImagePreview(null);

    try {
      const formData = new FormData();
      formData.append("message", msg); formData.append("language", lang); formData.append("persona", persona);
      if (conversationId.current) formData.append("conversationId", conversationId.current);
      if (imgFile) formData.append("image", imgFile);

      const response = await fetch("/api/chat", { method: "POST", body: formData });
      const data = await response.json();

      if (response.status === 401) {
        // Session gone: same as the 402 path — the message was never
        // answered, so take it back out and keep it as a draft.
        setMessages(prev => prev.filter(m => m.id !== optimisticId));
        try { localStorage.setItem("gitalk_chat_draft", msg); } catch {}
        router.push(`/login?redirect=${loginRedirectTarget}`);
        return;
      }

      if (response.status === 402) {
        // Limit over: message jawab bina gaya, use list se hatao, text
        // input me wapas rakho, aur wahin chat screen par continuation
        // card dikhao — wallet page par mat bhejo. Payment ke baad
        // wahi sawal yahin se jaari hoga.
        setMessages(prev => prev.filter(m => m.id !== optimisticId));
        setInput(msg);
        // Wallet par pack chunke wapas aane par yahi sawal auto-send ho.
        try {
          if (msg) {
            localStorage.setItem("gitalk_chat_draft", msg);
            localStorage.setItem("gitalk_chat_autosend", "1");
          }
        } catch {}
        setShowFreeLimitCard(true);
        return;
      }

      if (!response.ok) {
        const errorMsg = data.error || data.message || "Server error. Please try again.";
        throw new Error(errorMsg);
      }
      
      if (data.message) {
        setMessages(prev => [...prev, { id: crypto.randomUUID(), role: "assistant", content: data.message.content, handoff: data.handoff ? { toPersona: data.handoff.toPersona, toName: data.handoff.toPersonaName } : undefined }]);
      }
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : "Network error. Please try again.";
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: "assistant", content: errMsg }]);
    } finally { setIsLoading(false); }
  }

  if (loading) return <ChatLoadingScreen />;

  // LOGIN FIRST: guests (or a failed session) see a login button
  // instead of the details onboarding — filling name/DOB/time/place
  // first and only then being sent to login is what made users think
  // the app is broken. Logged-in users never reach this.
  if (!loading && (!me?.user || sessionError || me.user.isGuest)) {
    return (
      <div className={`min-h-[100dvh] w-full flex flex-col items-center justify-center gap-4 px-6 text-center ${isDark ? "bg-[#0B0F19] text-white" : "bg-[#FEF8EF] text-gray-900"}`}>
        <h1 className="text-2xl font-black">Chat shuru karne ke liye pehle login karein</h1>
        <p className={`text-[15px] ${isDark ? "text-slate-400" : "text-gray-500"}`}>
          Login ke baad aapki 2 free messages milengi — bina login ke chat shuru nahi ho sakta.
        </p>
        <Link href={`/login?redirect=${loginRedirectTarget}`} className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-3.5 text-[15px] font-extrabold text-white shadow-lg active:scale-95 transition-transform">
          Login karein — Google / Email / Phone OTP
        </Link>
        <Link href={`/${lang}`} className={`text-[14px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>
          {getChatText("backHome")}
        </Link>
      </div>
    );
  }

  // ==========================================
  // 🔥 PREMIUM ONBOARDING UI
  // ==========================================
  if (showOnboarding) {
    return (
      <div className={`min-h-[100dvh] w-full flex flex-col px-5 py-6 transition-colors duration-300 ${isDark ? "bg-[#0B0F19] text-white" : "bg-[#FEF8EF] text-gray-900"}`}>
        
        <div className="w-full max-w-md mx-auto flex items-center gap-4 mb-8">
          {onboardStep > 0 ? (
            <button onClick={() => setOnboardStep(onboardStep - 1)} aria-label="Back" className={`p-2.5 rounded-full ${isDark ? "bg-slate-800" : "bg-white shadow-sm"}`}>
              <ChevronLeft size={22} />
            </button>
          ) : (
            <Link href={`/${lang}`} aria-label={getChatText("backHome")} className={`p-2.5 rounded-full ${isDark ? "bg-slate-800" : "bg-white shadow-sm"}`}>
              <ChevronLeft size={22} />
            </Link>
          )}
          <h1 className="text-2xl font-black">{t("enterDetails") || "Enter Your Details"}</h1>
        </div>

        <div className="w-full max-w-md mx-auto flex gap-2 mb-10">
          {[0, 1, 2, 3, 4, 5].map((s) => (
            <div key={s} className={`h-10 w-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              onboardStep >= s 
                ? "bg-gradient-to-br from-[#ff6b00] to-[#ff8a00] text-white shadow-lg shadow-[#ff6b00]/30 scale-105" 
                : isDark ? "bg-slate-800 text-slate-500" : "bg-white text-gray-400 shadow-sm"
            }`}>
               {s === 0 && <Sparkles size={18} />}
               {s === 1 && <User size={18} />}
               {s === 2 && <Heart size={18} />}
               {s === 3 && <Calendar size={18} />}
               {s === 4 && <Clock size={18} />}
               {s === 5 && <MapPin size={18} />}
            </div>
          ))}
        </div>

        <div className="w-full max-w-md mx-auto flex-1">
          
          {onboardStep === 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-black mb-6">{t("chooseLanguage") || "Choose your language"}</h2>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {LANGUAGES.map(l => (
                  <button key={l.code} onClick={() => setLanguage(l.code)} 
                    className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      lang === l.code 
                        ? "border-[#ff6b00] bg-[#ff6b00]/10 shadow-[0_0_15px_rgba(255,107,0,0.2)]" 
                        : isDark ? "border-slate-700 bg-slate-800 hover:border-slate-500" : "border-gray-200 bg-white shadow-sm hover:border-orange-200"
                    }`}>
                    <span className="block font-bold text-[16px] mb-1">{l.native}</span>
                    <span className={`text-[12px] ${isDark ? "text-slate-400" : "text-gray-500"}`}>{l.label}</span>
                  </button>
                ))}
              </div>
              <button onClick={handleNextStep} disabled={!lang} className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform">
                {t("next") || "Next"}
              </button>
            </div>
          )}

          {onboardStep === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black mb-2">{t("heyThere") || "Hey there!"}</h2>
              <p className={`text-[15px] mb-6 ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("yourName") || "What is your name?"}</p>
              <input autoFocus value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})} placeholder={getChatText("enterName")} 
                className={`w-full p-5 rounded-2xl border-2 outline-none text-lg mb-6 transition-colors ${
                  isDark ? "bg-slate-800 border-slate-700 text-white focus:border-[#ff6b00]" : "bg-white border-gray-200 text-black focus:border-[#ff6b00] shadow-sm"
                }`} />
              <button onClick={handleNextStep} disabled={draft.name.length < 2} className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform">{t("next") || "Next"}</button>
            </div>
          )}

          {onboardStep === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black mb-6">{t("yourGender") || "What is your gender?"}</h2>
              <div className="flex justify-between gap-3 mb-8">
                {["Male", "Female", "Transgender"].map((g) => (
                  <button key={g} onClick={() => setDraft({...draft, gender: g})} 
                    className={`flex-1 flex flex-col items-center gap-3 p-4 rounded-3xl border-2 transition-all duration-200 ${
                      draft.gender === g 
                        ? "border-[#ff6b00] bg-[#ff6b00]/10 shadow-[0_0_15px_rgba(255,107,0,0.2)]" 
                        : isDark ? "border-slate-700 bg-slate-800" : "border-gray-200 bg-white shadow-sm"
                    }`}>
                    <div className={`h-16 w-16 rounded-full flex items-center justify-center transition-colors ${draft.gender === g ? "bg-gradient-to-br from-[#ff6b00] to-[#ff8a00]" : isDark ? "bg-slate-700" : "bg-gray-100"}`}>
                      <User size={30} className={draft.gender === g ? "text-black" : (isDark ? "text-slate-400" : "text-gray-400")} />
                    </div>
                    <span className="font-bold text-[13px] text-center">{g}</span>
                  </button>
                ))}
              </div>
              <button onClick={handleNextStep} disabled={!draft.gender} className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform">{t("next") || "Next"}</button>
            </div>
          )}

          {onboardStep === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <h2 className="text-3xl font-black mb-10">{t("birthDate") || "Enter your birth date"}</h2>
              <input type="date" value={draft.dob} onChange={e => setDraft({...draft, dob: e.target.value})} 
                className={`w-full text-center text-3xl font-black bg-transparent outline-none mb-10 py-4 border-b-2 ${
                  isDark ? "text-white border-slate-700 focus:border-[#ff6b00]" : "text-black border-gray-300 focus:border-[#ff6b00]"
                }`} />
              <button onClick={handleNextStep} disabled={!draft.dob} className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform">{t("next") || "Next"}</button>
            </div>
          )}

          {onboardStep === 4 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <h2 className="text-3xl font-black mb-10">{t("birthTime") || "Enter your birth time"}</h2>
              <input type="time" value={draft.time} onChange={e => setDraft({...draft, time: e.target.value})} disabled={notSureTime}
                className={`w-full text-center text-3xl font-black bg-transparent outline-none mb-6 py-4 border-b-2 disabled:opacity-30 ${
                  isDark ? "text-white border-slate-700 focus:border-[#ff6b00]" : "text-black border-gray-300 focus:border-[#ff6b00]"
                }`} />
              
              <label className={`flex items-center justify-center gap-3 mb-10 cursor-pointer p-4 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/50" : "border-gray-200 bg-white"}`}>
                <input type="checkbox" checked={notSureTime} onChange={e => setNotSureTime(e.target.checked)} className="w-5 h-5 accent-[#ff6b00] rounded" />
                <span className={`text-[14px] font-medium ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t("unknownTime") || "Don't know my exact time of birth"}</span>
              </label>
              <button onClick={handleNextStep} disabled={!draft.time && !notSureTime} className="w-full py-5 rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform">{t("next") || "Next"}</button>
            </div>
          )}

          {onboardStep === 5 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-3xl font-black mb-6">{t("birthPlace") || "Where were you born?"}</h2>
              <div className="relative mb-6">
                <CitySearchInput
                  autoFocus
                  value={draft.place}
                  onChange={(v: string) => setDraft({...draft, place: v})}
                  placeholder={t("searchPlace") || "Search city (e.g. Patna, Bihar)"}
                  className={`w-full p-5 pl-12 rounded-2xl border-2 outline-none text-[16px] transition-colors ${
                    isDark ? "bg-slate-800 border-slate-700 text-white focus:border-[#ff6b00]" : "bg-white border-gray-200 text-black focus:border-[#ff6b00] shadow-sm"
                  }`}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={22} />
              </div>
              
              <label className={`flex items-start gap-3 mb-8 cursor-pointer p-4 rounded-2xl border ${isDark ? "border-slate-700 bg-slate-800/50" : "border-gray-200 bg-white shadow-sm"}`}>
                <input type="checkbox" checked={hasConsent} onChange={e => setHasConsent(e.target.checked)} className="mt-1 w-5 h-5 accent-[#ff6b00] rounded" />
                <span className={`text-[13px] font-medium text-left leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                  {t("consent") || "I consent to storing my birth details securely to generate my personal kundli and readings."}
                </span>
              </label>

              <div className="flex flex-col gap-3">
                <button onClick={() => finishOnboarding(true)} disabled={draft.place.length < 2 || !hasConsent || isLoading} className="w-full py-4 rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white font-black text-[16px] disabled:opacity-50 shadow-lg shadow-[#ff6b00]/20 active:scale-95 transition-transform flex justify-center items-center gap-2">
                  {isLoading ? <Sparkles className="animate-spin" size={22} /> : (
                    <><User size={20} /> Register & Start Chat</>
                  )}
                </button>
                
                <button onClick={() => finishOnboarding(false)} disabled={draft.place.length < 2 || !hasConsent || isLoading} className={`w-full py-3.5 rounded-xl font-bold text-[14px] border disabled:opacity-50 active:scale-95 transition-transform ${isDark ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700" : "bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200"}`}>
                  Save Details (Continue as Admin/Guest)
                </button>
              </div>

              {(draft.place.length < 2 || !hasConsent) && (
                <p className={`mt-4 text-center text-[13px] font-medium ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                  {draft.place.length < 2
                    ? "↑ Upar apna sheher likhein — jaise Delhi, Mumbai — aur suggestion chunein"
                    : "↑ Aage badhne ke liye upar consent wale box par tick karein"}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==========================================
  // 💬 CHAT UI
  // ==========================================
  return (
    <div style={rootStyle} className={`flex h-[100dvh] w-full flex-col overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0B0F19]" : "bg-[#FEF8EF]"}`}>
      
      <HistorySidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        currentConversationId={conversationId.current} 
        onSelectChat={(id) => { conversationId.current = id; setMessages([]); setSidebarOpen(false); }} 
        onNewChat={() => { conversationId.current = ""; setMessages([]); setSidebarOpen(false); }} 
      />

      {/* HEADER */}
      <header className={`flex shrink-0 items-center justify-between border-b px-4 py-3 shadow-sm z-10 ${isDark ? "bg-[#151E2E]/95 backdrop-blur-md border-slate-800" : "bg-white/95 backdrop-blur-md border-orange-100"}`}>
        <div className="flex items-center gap-3">
          <Link href={`/${lang}`} aria-label={getChatText("backHome")} className={`p-2 rounded-full transition-colors ${isDark ? "hover:bg-slate-800 text-white" : "hover:bg-gray-100 text-black"}`}>
            <ArrowLeft size={22} />
          </Link>
          <button onClick={() => setSidebarOpen(true)} className={`p-2 rounded-full transition-colors ${isDark ? "hover:bg-slate-800" : "hover:bg-gray-100"}`}>
            <Menu size={22} className={isDark ? "text-white" : "text-black"} />
          </button>
          <div className="relative">
            <div className={`h-11 w-11 rounded-full overflow-hidden border-2 shadow-sm border-[#ff6b00]`}>
              <img src={personaDetails.img} alt="Astro" className="h-full w-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Gita&background=ff6b00&color=fff'; }} />
            </div>
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></span>
          </div>
          <div>
            <h1 className={`text-[16px] font-black ${isDark ? "text-white" : "text-black"}`}>{personaDetails.name}</h1>
            <p className="text-[11px] text-emerald-500 font-bold">● Online</p>
          </div>
        </div>
        
        <button onClick={handleDownloadPdf} disabled={messages.length === 0 || downloadingPdf} aria-label={getChatText("downloadPdf")} title={getChatText("downloadPdf")} className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-bold border transition-colors disabled:opacity-40 ${
          isDark ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700" : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
        }`}>
          <Download size={14} /> <span className="hidden sm:inline">{downloadingPdf ? "..." : getChatText("downloadPdf")}</span>
        </button>
        <Link href="/wallet" className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold border transition-colors ${
          isDark ? "bg-slate-800 border-slate-700 text-[#ff8a00] hover:bg-slate-700" : "bg-orange-50 border-orange-200 text-[#ff6b00] hover:bg-orange-100"
        }`}>
          <Wallet size={14} /> ₹{(me?.user?.walletBalancePaise ?? 0) / 100}
        </Link>
      </header>

      {/* FREE-COUNT STRIP — guests see a login prompt (login is required
          before the first message, approved flow), logged-in users see
          what is left of their 2 free messages; premium users see nothing.
          SANNI rule (2026-12-03): "free over" link sirf tabhi jab free 0
          AUR wallet balance bhi charge se kam ho — balance hai to koi
          recharge prompt nahi, user seedha bhej sakta hai. */}
      {!isPremiumUser && me?.user && (
        me.user.isGuest ? (
          <Link href={`/${lang}/login?redirect=/chat`} className={`shrink-0 px-4 py-2 text-center text-[12px] font-bold border-b ${isDark ? "bg-[#151E2E] text-orange-300 border-slate-800" : "bg-orange-50 text-[#ff6b00] border-orange-100"}`}>
            {getChatText("loginForFree")}
          </Link>
        ) : needsWalletRedirect(freeLeft, me?.user?.walletBalancePaise, "chat", me?.user?.premiumUntil) ? (
          <button type="button" onClick={() => setShowFreeLimitCard(true)} className={`shrink-0 px-4 py-2 text-center text-[12px] font-bold border-b ${isDark ? "bg-[#151E2E] text-orange-300 border-slate-800" : "bg-orange-50 text-[#ff6b00] border-orange-100"}`}>
            {getChatText("freeOver")}
          </button>
        ) : freeLeft > 0 ? (
          <div className={`shrink-0 px-4 py-1.5 text-center text-[11.5px] font-bold border-b ${isDark ? "bg-[#0B0F19] text-slate-400 border-slate-800/60" : "bg-[#FEF8EF] text-slate-500 border-orange-100"}`}>
            {getChatText("freeLeft").replace("{n}", String(freeLeft))}
          </div>
        ) : null
      )}

      {showFreeLimitCard && (
        <FreeLimitCard lang={lang} isDark={isDark} walletPath="/wallet?reason=chat_limit" onDismiss={() => { try { localStorage.removeItem("gitalk_chat_autosend"); } catch {} setShowFreeLimitCard(false); }} />
      )}

      {/* CHAT MESSAGES */}
      <div ref={setScrollRef} onScroll={handleScroll} className={`flex-1 overflow-y-auto overscroll-contain p-4 space-y-6 custom-scrollbar pb-24 ${isDark ? "bg-[#0B0F19]" : "bg-[#FEF8EF]"}`}>
        {historyLoading ? (
           <div className={`text-center py-10 flex flex-col items-center gap-2 ${isDark ? "text-slate-500" : "text-gray-400"}`}>
            <Sparkles className="animate-spin text-[#ff6b00]" size={28} /> 
            <span className="text-[14px] font-medium">{getChatText("connecting")}</span>
           </div>
        ) : (
          <div className="w-full max-w-4xl mx-auto space-y-6">
            {messages.length === 0 && (
              <div className="flex gap-3 justify-start">
                <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                  <img src={personaDetails.img} alt="Astro" className="h-full w-full object-cover" />
                </div>
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-[1.3rem] rounded-tl-sm px-5 py-4 text-[15.5px] leading-relaxed shadow-md ${isDark ? "bg-[#151E2E] text-slate-200 border border-slate-800" : "bg-white text-gray-800 border border-gray-200"}`}>
                  {getChatText("welcome")}
                </div>
              </div>
            )}
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                
                {message.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                    <img src={personaDetails.img} alt="Astro" className="h-full w-full object-cover" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] rounded-[1.3rem] px-5 py-4 text-[15.5px] leading-relaxed shadow-md ${
                  message.role === "user" 
                    ? "bg-gradient-to-br from-[#ff6b00] to-[#ff8a00] text-white rounded-tr-sm font-medium" 
                    : isDark ? "bg-[#151E2E] text-slate-200 border border-slate-800 rounded-tl-sm" : "bg-white text-gray-800 border border-gray-200 rounded-tl-sm"
                }`}>
                  {message.image && (
                    <div className="mb-3 overflow-hidden rounded-xl border border-black/10">
                      <img src={message.image} alt="User upload" className="max-w-[250px] max-h-[300px] object-cover w-full" />
                    </div>
                  )}
                  {message.role === "assistant" ? <ChatMarkdown content={message.content} /> : <div className="whitespace-pre-wrap">{message.content}</div>}
                  {message.handoff && (
                    <button
                      onClick={() => {
                        const lastUser = [...messages].reverse().find((m) => m.role === "user");
                        if (lastUser) saveChatContext("other", lastUser.content, lang);
                        router.push(`/chat/${message.handoff!.toPersona}`);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-2 text-[13px] font-bold text-white shadow-md active:scale-95"
                    >
                      {message.handoff.toName} se baat karein →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        {isLoading && (
          <div className="flex gap-3 justify-start w-full max-w-4xl mx-auto">
             <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                <img src={personaDetails.img} alt="Astro" className="h-full w-full object-cover" />
             </div>
            <div className={`rounded-[1.3rem] rounded-tl-sm px-5 py-4 shadow-md flex items-center gap-1.5 ${isDark ? "bg-[#151E2E] border border-slate-800" : "bg-white border border-gray-200"}`}>
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
      </div>

      {/* CHAT PDF TRANSCRIPT (hidden on screen, PDF only) — renders ONLY
          the chat text: persona, date, messages in order, GitaTalk credit.
          Off-screen (never display:none — html2canvas cannot render that),
          so nav/header/wallet/footer can never leak into the PDF. */}
      <div aria-hidden="true" ref={pdfRef} id="chat-pdf-content" style={{ position: "fixed", left: "-10000px", top: 0, width: 700, background: "#ffffff", color: "#111827", padding: 24, fontFamily: "sans-serif" }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>GitaTalk — Chat with {personaDetails.name}</h1>
        <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>{draft.name ? `${draft.name} • ` : ""}{new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })} • gitatalk.in</p>
        {buildChatPdfTranscript(messages, lang === "hi" || lang === "hinglish" ? "Aap" : "You", personaDetails.name).map((line, i) => (
          <div key={i} style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{line.label}</p>
            <p style={{ fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{line.text}</p>
          </div>
        ))}
        <p style={{ fontSize: 11, color: "#6b7280", marginTop: 20, borderTop: "1px solid #e5e7eb", paddingTop: 8 }}>GitaTalk • gitatalk.in — First Chat FREE</p>
      </div>

      {/* INPUT AREA */}
      <div className={`shrink-0 p-4 border-t z-20 ${isDark ? "bg-[#0B0F19]/95 backdrop-blur-xl border-slate-800" : "bg-[#FEF8EF]/95 backdrop-blur-xl border-orange-100"}`}>
        <form onSubmit={sendToAi} className="flex flex-col gap-3 w-full max-w-4xl mx-auto">
          
          {imagePreview && (
            <div className="px-2">
              <div className="relative inline-block">
                <img src={imagePreview} alt="Selected" className="h-20 w-20 object-cover rounded-xl border-2 border-[#ff6b00] shadow-md" />
                <button type="button" onClick={() => { setSelectedImage(null); setImagePreview(null); }} className="absolute -top-2.5 -right-2.5 bg-rose-500 text-white rounded-full p-1.5 shadow-lg hover:bg-rose-600">
                  <X size={14} strokeWidth={3} />
                </button>
              </div>
            </div>
          )}

          <div className={`flex items-end gap-2 rounded-3xl border p-2 transition-all shadow-lg ${
            isDark ? "bg-[#151E2E] border-slate-700 focus-within:border-[#ff6b00] focus-within:shadow-[#ff6b00]/10" : "bg-white border-gray-300 focus-within:border-[#ff6b00] focus-within:shadow-[#ff6b00]/10"
          }`}>
            <button type="button" onClick={() => fileInputRef.current?.click()} className={`p-3.5 rounded-full transition-colors ${isDark ? "text-slate-400 hover:text-[#ff8a00] hover:bg-slate-800" : "text-gray-500 hover:text-[#ff6b00] hover:bg-gray-100"}`}>
              <ImageIcon size={22} />
            </button>
            <input type="file" hidden ref={fileInputRef} onChange={handleImageSelect} />
            
            <input 
              value={input} 
              onChange={e => setInput(e.target.value)} 
              placeholder={getChatText("placeholder")}
              className={`flex-1 bg-transparent outline-none text-[15.5px] py-3 px-2 max-h-32 custom-scrollbar ${isDark ? "text-white placeholder-slate-500" : "text-black placeholder-gray-400"}`} 
            />
            
            <button type="submit" disabled={(!input.trim() && !selectedImage) || isLoading} className="p-3.5 bg-gradient-to-br from-[#ff6b00] to-[#ff8a00] text-white rounded-full disabled:opacity-50 disabled:grayscale hover:scale-105 active:scale-95 transition-all shadow-md">
              <Send size={20} className="ml-0.5" />
            </button>
          </div>
        </form>
      </div>


    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<ChatLoadingScreen />}>
      <ChatPageContent />
    </Suspense>
  );
}