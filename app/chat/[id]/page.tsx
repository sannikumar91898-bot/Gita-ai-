// app/chat/[id]/page.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getAstrologerById } from "@/lib/astrologers";
import {
  readChatContext,
  clearChatContext,
  saveChatContext,
  chatContextChipLabel,
  type ChatContext,
  type ChatContextTool,
} from "@/lib/chat-context";
import { useApp } from "../../Providers";
import { needsWalletRedirect } from "@/lib/wallet-gate";
import { Wallet, ArrowLeft, Send, Sparkles, X, Plus, Heart, ImageIcon, Loader2 } from "lucide-react";
import ChatMarkdown from "@/components/ChatMarkdown";
import FreeLimitCard from "@/components/FreeLimitCard";
import { useChatScroll } from "@/lib/chat-scroll";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  image?: string;
  handoff?: { toPersona: string; toName: string };
};

const INTENT_CHIPS = [
  "मेरी शादी कब होगी?",
  "करियर में सफलता कैसे मिलेगी?",
  "मुझे कौन सा रत्न पहनना चाहिए?",
  "क्या मेरा पार्टनर सच्चा है?",
];

const VALID_PERSONAS = new Set(["gita", "kriti", "devaki", "gargi"]);

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function AstrologerChatPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { lang, theme, me, loading, refresh, sessionError } = useApp(); 

  const isDark = theme === "dark";
  // 2 free messages per user (FREE_MESSAGE_LIMIT in /api/chat). Premium
  // users never run out; guests are asked to log in before the first
  // message (approved flow), so the strip shows them a login prompt.
  const freeUsed = me?.user?.freeMessagesUsed ?? 0;
  const freeLeft = Math.max(0, 2 - freeUsed);
  const isPremiumUser = Boolean(me?.user?.premiumUntil && new Date(me.user.premiumUntil) > new Date());
  // Wallet balance — homepage ke SiteHeader ki tarah hi AppProvider ke
  // `me.user.walletBalancePaise` se lo: wahi source, wahi value. Pehle
  // yahan alag local state (0 se shuru) thi jo sirf message bhejne ke
  // baad update hoti thi, isliye chat kholte hi header me hamesha ₹0
  // dikhta tha, chahe wallet me paise hon.
  const walletBalance = me?.user?.walletBalancePaise ?? 0;
  // LOGIN FIRST (approved flow): a guest — or a session that failed to
  // load — must log in before filling details or sending a message.
  const isGuest = !me?.user || me.user.isGuest;
  const id = typeof params?.id === "string" ? params.id : "";
  const astrologer = getAstrologerById(id);
  const validId = VALID_PERSONAS.has(id);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [showFreeLimitCard, setShowFreeLimitCard] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  // Tool → Chat handoff context (lib/chat-context.ts): the tool result
  // (Kundli / Matching / …) the user came from, shown as a small chip.
  const [prefillContext, setPrefillContext] = useState<ChatContext | null>(null);
  const sentToolRef = useRef<ChatContextTool | null>(null);
  const prefillAppliedRef = useRef(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const requestInProgress = useRef(false);
  // Wallet se recharge karke wapas aane par ruka hua sawal apne aap
  // bhej diya jayega — user ko dobara Send nahi dabana padega.
  const [autoSendText, setAutoSendText] = useState<string | null>(null);
  const activePersonaRef = useRef(id);

  // 🔥 10 LANGUAGES HELPER
  const getChatText = (key: string) => {
    const dict: Record<string, Record<string, string>> = {
      hi: {
        connecting: "ज्योतिषी जुड़ रही हैं...", placeholder: "अपना सवाल लिखें...",
        paywallTitle: "बैलेंस खत्म हो गया है", paywallDesc: "आपके फ्री मैसेज या वॉलेट बैलेंस खत्म हो गए हैं। भविष्य की सच्चाई जानने के लिए रिचार्ज करें।", 
        currentBalance: "वर्तमान बैलेंस", addCash: "अभी रिचार्ज करें", maybeLater: "बाद में", 
        chatEnded: "आपकी चैट अधूरी रह गई... सच्चाई जानने के लिए रिचार्ज करें।", freeLeft: "2 फ्री मैसेज में से {n} बचे", freeOver: "फ्री मैसेज खत्म — आगे बढ़ने के लिए रिचार्ज करें", loginForFree: "लॉगिन करें — 2 फ्री मैसेज पाएँ", loadingChat: "चैट खुल रही है…", backHome: "होम पर वापस", welcome: "नमस्ते! अपना सवाल नीचे लिखें, मैं जवाब देती हूँ।",
        missingDetails: "कृपया चैट शुरू करने से पहले अपनी जन्म कुंडली की जानकारी भरें।",
        fillDetails: "विवरण भरें", preparing: "ज्योतिषी जी तैयार हो रही हैं...",
        typing: "टाइप कर रही हैं..."
      },
      hinglish: {
        connecting: "Jyotishi jud rahi hain...", placeholder: "Apna sawal likhein...",
        paywallTitle: "Balance Exhausted", paywallDesc: "Aapke free messages ya wallet balance khatam ho gaye hain. Future ki sachai jaanne ke liye recharge karein.", 
        currentBalance: "Current Balance", addCash: "Recharge Now", maybeLater: "Maybe Later",
        chatEnded: "Aapki chat adhuri reh gayi... sachai jaanne ke liye recharge karein.", freeLeft: "{n} of 2 free messages left", freeOver: "Free messages khatam — continue karne ke liye recharge karein", loginForFree: "Login karein — 2 free messages paayein", loadingChat: "Chat khul raha hai…", backHome: "Home par wapas", welcome: "Namaste! Apna sawal neeche likhein, main jawab deti hoon.",
        missingDetails: "Kripya chat shuru karne se pehle apni janam kundli ki jankari bharein.",
        fillDetails: "Details Bharein", preparing: "Jyotishi ji taiyaar ho rahi hain...",
        typing: "Typing kar rahi hain..."
      },
      en: {
        connecting: "Astrologer is connecting...", placeholder: "Ask your question...",
        paywallTitle: "Balance Exhausted", paywallDesc: "Your free messages or wallet balance is over. Recharge to uncover the truth about your future.", 
        currentBalance: "Current Balance", addCash: "Recharge Now", maybeLater: "Maybe Later",
        chatEnded: "Your chat was left incomplete... Recharge to hear the truth.", freeLeft: "{n} of 2 free messages left", freeOver: "Free messages over — recharge to continue", loginForFree: "Login to get 2 free messages", loadingChat: "Chat is opening…", backHome: "Back to Home", welcome: "Namaste! Type your question below and I will answer.",
        missingDetails: "Please fill your birth details before starting a chat.",
        fillDetails: "Fill Details", preparing: "Astrologer is getting ready...",
        typing: "Typing..."
      },
      te: { connecting: "జ్యోతిష్యుడు కనెక్ట్ అవుతున్నారు...", placeholder: "మీ ప్రశ్న అడగండి...", paywallTitle: "బ్యాలెన్స్ అయిపోయింది", paywallDesc: "మీ ఉచిత సందేశాలు లేదా వాలెట్ బ్యాలెన్స్ ముగిసింది.", currentBalance: "ప్రస్తుత బ్యాలెన్స్", addCash: "ఇప్పుడే రీఛార్జ్ చేయండి", maybeLater: "తర్వాత", chatEnded: "మీ చాట్ అసంపూర్ణంగా మిగిలిపోయింది...", freeLeft: "2 ఉచిత సందేశాలలో {n} మిగిలి ఉన్నాయి", freeOver: "ఉచిత సందేశాలు అయిపోయాయి — కొనసాగించడానికి రీఛార్జ్ చేయండి", loginForFree: "2 ఉచిత సందేశాలు పొందడానికి లాగిన్ చేయండి", loadingChat: "చాట్ తెరుచుకుంటోంది…", backHome: "హోమ్‌కి తిరిగి", welcome: "నమస్తే! మీ ప్రశ్నను క్రింద వ్రాయండి, నేను సమాధానం ఇస్తాను.", missingDetails: "దయచేసి చాట్ ప్రారంభించే ముందు మీ పుట్టిన వివరాలను పూరించండి.", fillDetails: "వివరాలు పూరించండి", preparing: "జ్యోతిష్యుడు సిద్ధమవుతున్నారు...", typing: "టైప్ చేస్తోంది..." },
      ta: { connecting: "ஜோதிடர் இணைகிறார்...", placeholder: "உங்கள் கேள்வியைக் கேளுங்கள்...", paywallTitle: "இருப்பு தீர்ந்தது", paywallDesc: "உங்கள் இலவச செய்திகள் அல்லது பணப்பை இருப்பு தீர்ந்தது.", currentBalance: "தற்போதைய இருப்பு", addCash: "இப்போதே ரீசார்ஜ் செய்", maybeLater: "பின்னர்", chatEnded: "உங்கள் அரட்டை முழுமையடையவில்லை...", freeLeft: "2 இலவச செய்திகளில் {n} மீதம்", freeOver: "இலவச செய்திகள் தீர்ந்தன — தொடர ரீசார்ஜ் செய்யுங்கள்", loginForFree: "2 இலவச செய்திகளைப் பெற உள்நுழைக", loadingChat: "அரட்டை திறக்கிறது…", backHome: "முகப்புக்குத் திரும்பு", welcome: "வணக்கம்! உங்கள் கேள்வியை கீழே எழுதுங்கள், நான் பதிலளிக்கிறேன்.", missingDetails: "அரட்டையைத் தொடங்குவதற்கு முன் உங்கள் பிறப்பு விவரங்களை நிரப்பவும்.", fillDetails: "விவரங்களை நிரப்பவும்", preparing: "ஜோதிடர் தயாராகிறார்...", typing: "தட்டச்சு செய்கிறது..." },
      kn: { connecting: "ಜ್ಯೋತಿಷಿ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದಾರೆ...", placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ...", paywallTitle: "ಬ್ಯಾಲೆನ್ಸ್ ಖಾಲಿಯಾಗಿದೆ", paywallDesc: "ನಿಮ್ಮ ಉಚಿತ ಸಂದೇಶಗಳು ಅಥವಾ ವಾಲೆಟ್ ಬ್ಯಾಲೆನ್ಸ್ ಮುಗಿದಿದೆ.", currentBalance: "ಪ್ರಸ್ತುತ ಬ್ಯಾಲೆನ್ಸ್", addCash: "ಈಗಲೇ ರೀಚಾರ್ಜ್ ಮಾಡಿ", maybeLater: "ನಂತರ", chatEnded: "ನಿಮ್ಮ ಚಾಟ್ ಅಪೂರ್ಣವಾಗಿದೆ...", freeLeft: "2 ಉಚಿತ ಸಂದೇಶಗಳಲ್ಲಿ {n} ಉಳಿದಿವೆ", freeOver: "ಉಚಿತ ಸಂದೇಶಗಳು ಮುಗಿದಿವೆ — ಮುಂದುವರಿಸಲು ರೀಚಾರ್ಜ್ ಮಾಡಿ", loginForFree: "2 ಉಚಿತ ಸಂದೇಶಗಳನ್ನು ಪಡೆಯಲು ಲಾಗಿನ್ ಮಾಡಿ", loadingChat: "ಚಾಟ್ ತೆರೆಯುತ್ತಿದೆ…", backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ", welcome: "ನಮಸ್ತೆ! ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕೆಳಗೆ ಬರೆಯಿರಿ, ನಾನು ಉತ್ತರಿಸುತ್ತೇನೆ.", missingDetails: "ದಯವಿಟ್ಟು ಚಾಟ್ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.", fillDetails: "ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ", preparing: "ಜ್ಯೋತಿಷಿ ಸಿದ್ಧರಾಗುತ್ತಿದ್ದಾರೆ...", typing: "ಟೈಪ್ ಮಾಡುತ್ತಿದ್ದಾರೆ..." },
      bn: { connecting: "জ্যোতিষী সংযোগ করছেন...", placeholder: "আপনার প্রশ্ন জিজ্ঞাসা করুন...", paywallTitle: "ব্যালেন্স শেষ", paywallDesc: "আপনার ফ্রি মেসেজ বা ওয়ালেট ব্যালেন্স শেষ।", currentBalance: "বর্তমান ব্যালেন্স", addCash: "এখনই রিচার্জ করুন", maybeLater: "পরে", chatEnded: "আপনার চ্যাট অসম্পূর্ণ ছিল...", freeLeft: "২টি ফ্রি মেসেজের মধ্যে {n}টি বাকি", freeOver: "ফ্রি মেসেজ শেষ — চালিয়ে যেতে রিচার্জ করুন", loginForFree: "২টি ফ্রি মেসেজ পেতে লগইন করুন", loadingChat: "চ্যাট খুলছে…", backHome: "হোমে ফিরে যান", welcome: "নমস্কার! আপনার প্রশ্ন নিচে লিখুন, আমি উত্তর দেব।", missingDetails: "চ্যাট শুরু করার আগে আপনার জন্ম বিবরণ পূরণ করুন।", fillDetails: "বিবরণ পূরণ করুন", preparing: "জ্যোতিষী প্রস্তুত হচ্ছেন...", typing: "টাইপ করছেন..." },
      mr: { connecting: "ज्योतिषी जोडत आहेत...", placeholder: "तुमचा प्रश्न विचारा...", paywallTitle: "बॅलन्स संपला आहे", paywallDesc: "तुमचे फ्री मेसेज किंवा वॉलेट बॅलन्स संपले आहे.", currentBalance: "सध्याचा बॅलन्स", addCash: "आता रिचार्ज करा", maybeLater: "नंतर", chatEnded: "तुमची चॅट अपूर्ण राहिली...", freeLeft: "२ मोफत संदेशांपैकी {n} शिल्लक", freeOver: "फ्री मेसेज संपले — पुढे जाण्यासाठी रिचार्ज करा", loginForFree: "२ मोफत संदेश मिळवण्यासाठी लॉगिन करा", loadingChat: "चॅट उघडत आहे…", backHome: "होमवर परत जा", welcome: "नमस्कार! तुमचा प्रश्न खाली लिहा, मी उत्तर देते.", missingDetails: "कृपया चॅट सुरू करण्यापूर्वी तुमची जन्म तपशील भरा.", fillDetails: "तपशील भरा", preparing: "ज्योतिषी तयार होत आहेत...", typing: "टाइप करत आहे..." },
      gu: { connecting: "જ્યોતિષી જોડાઈ રહ્યા છે...", placeholder: "તમારો પ્રશ્ન પૂછો...", paywallTitle: "બેલેન્સ ખતમ", paywallDesc: "તમારા ફ્રી મેસેજ અથવા વોલેટ બેલેન્સ ખતમ થઈ ગયા છે.", currentBalance: "વર્તમાન બેલેન્સ", addCash: "હમણાં જ રિચાર્જ કરો", maybeLater: "પછી", chatEnded: "તમારી ચેટ અધૂરી રહી ગઈ...", freeLeft: "૨ ફ્રી મેસેજમાંથી {n} બાકી", freeOver: "ફ્રી મેસેજ ખતમ — આગળ વધવા રિચાર્જ કરો", loginForFree: "૨ ફ્રી મેસેજ મેળવવા લોગિન કરો", loadingChat: "ચેટ ખૂલી રહી છે…", backHome: "હોમ પર પાછા જાઓ", welcome: "નમસ્તે! તમારો પ્રશ્ન નીચે લખો, હું જવાબ આપીશ.", missingDetails: "કૃપા કરીને ચેટ શરૂ કરતા પહેલા તમારી જન્મ વિગતો ભરો.", fillDetails: "વિગતો ભરો", preparing: "જ્યોતિષી તૈયાર થઈ રહ્યા છે...", typing: "ટાઇપ કરી રહ્યા છે..." },
      ml: { connecting: "ജ്യോതിഷി ബന്ധിപ്പിക്കുന്നു...", placeholder: "നിങ്ങളുടെ ചോദ്യം ചോദിക്കുക...", paywallTitle: "ബാലൻസ് തീർന്നു", paywallDesc: "നിങ്ങളുടെ സൗജന്യ സന്ദേശങ്ങളോ വാലറ്റ് ബാലൻസോ തീർന്നു.", currentBalance: "നിലവിലെ ബാലൻസ്", addCash: "ഇപ്പോൾ റീചാർജ് ചെയ്യുക", maybeLater: "പിന്നീട്", chatEnded: "നിങ്ങളുടെ ചാറ്റ് അപൂർണ്ണമായി...", freeLeft: "2 സൗജന്യ സന്ദേശങ്ങളിൽ {n} ബാക്കി", freeOver: "സൗജന്യ സന്ദേശങ്ങൾ തീർന്നു — തുടരാൻ റീചാർജ് ചെയ്യുക", loginForFree: "2 സൗജന്യ സന്ദേശങ്ങൾ ലഭിക്കാൻ ലോഗിൻ ചെയ്യുക", loadingChat: "ചാറ്റ് തുറക്കുന്നു…", backHome: "ഹോമിലേക്ക് മടങ്ങുക", welcome: "നമസ്കാരം! നിങ്ങളുടെ ചോദ്യം താഴെ എഴുതൂ, ഞാൻ മറുപടി നൽകാം.", missingDetails: "ചാറ്റ് ആരംഭിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ ജനന വിവരങ്ങൾ പൂരിപ്പിക്കുക.", fillDetails: "വിവരങ്ങൾ പൂരിപ്പിക്കുക", preparing: "ജ്യോതിഷി തയ്യാറെടുക്കുന്നു...", typing: "ടൈപ്പ് ചെയ്യുന്നു..." },
    };
    return dict[lang || "en"]?.[key] || dict["en"][key];
  };

  const loadHistory = useCallback(
    async (signal?: AbortSignal) => {
      if (!VALID_PERSONAS.has(id)) return;
      setHistoryLoading(true);

      try {
        const query = new URLSearchParams({ persona: id });
        const response = await fetch(`/api/chat?${query.toString()}`, {
          method: "GET",
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal,
        });

        const data = await response.json().catch(() => ({}));

        if (response.status === 401) {
          router.push(`/login?redirect=/chat/${id}`);
          return;
        }

        if (!response.ok) throw new Error(data.error || "Chat history load nahi hui.");
        if (signal?.aborted || activePersonaRef.current !== id) return;

        const history: Message[] = [];
        if (Array.isArray(data.messages)) {
          for (const item of data.messages) {
            if (item && typeof item === "object" && typeof item.id === "string" && (item.role === "user" || item.role === "assistant") && typeof item.content === "string") {
              history.push({ id: item.id, role: item.role, content: item.content });
            }
          }
        }

        setConversationId(typeof data.conversationId === "string" ? data.conversationId : null);
        setMessages(history);
      } catch (error) {
        if (signal?.aborted) return;
        if (activePersonaRef.current === id) {
          setMessages([{ id: createMessageId(), role: "assistant", content: error instanceof Error ? error.message : "Session not found." }]);
          setConversationId(null);
        }
      } finally {
        if (!signal?.aborted && activePersonaRef.current === id) setHistoryLoading(false);
      }
    },
    [id, router],
  );

  // 🔥 Guest session creation
  useEffect(() => {
    if (loading) return;
    if (!me?.user) {
      fetch("/api/auth/guest", { method: "POST" })
        .then(res => res.json())
        .then(() => {
          if (refresh) refresh();
        })
        .catch(console.error);
    }
  }, [loading, me, refresh]);

  // 🔥 FIX: REDIRECT TO PREMIUM ONBOARDING PAGE IF DETAILS MISSING
  useEffect(() => {
    // Logged-in users without birth details go to the generic chat
    // onboarding; guests stay here and get the login CTA below.
    if (me?.user && !me.user.isGuest && !me?.birth) {
      router.replace(`/chat?redirect=/chat/${id}`);
    }
  }, [me, router, id]);

  useEffect(() => {
    if (loading || !me?.user || !me?.birth) return;
    const controller = new AbortController();
    void loadHistory(controller.signal);
    return () => controller.abort();
  }, [id, validId, astrologer, loading, me, loadHistory]);

  useEffect(() => {
    activePersonaRef.current = id;
    if (!validId || !astrologer) {
      router.replace("/");
      return;
    }
    setMessages([]);
    setConversationId(null);
    setInput("");
  }, [id, validId, astrologer, router]);

  // 🔥 Tool → Chat handoff (lib/chat-context.ts): if the user came from a
  // tool result (Kundli / Matching / …), prefill the chat input with that
  // tool's summary as an editable draft. NEVER auto-send — the user edits
  // it or presses Send. With no stored context the chat behaves exactly
  // as before. Runs once, after history loads, so it never clobbers the
  // user's typing or the loaded history.
  useEffect(() => {
    if (historyLoading || !me?.birth || prefillAppliedRef.current) return;
    prefillAppliedRef.current = true;
    const stored = readChatContext();
    if (stored) {
      setPrefillContext(stored);
      setInput((current) => (current.trim() ? current : stored.text));
      return;
    }
    // Legacy fallback: old ?prefill= links (e.g. Remedies) — the URL is
    // cleaned after reading so a refresh does not re-apply it.
    try {
      const legacy = new URLSearchParams(window.location.search).get("prefill");
      if (legacy) {
        setPrefillContext({ version: 1, tool: "other", lang, text: legacy, savedAt: Date.now() });
        setInput((current) => (current.trim() ? current : legacy));
        window.history.replaceState(null, "", window.location.pathname);
      }
    } catch {
      // Ignore — no prefill is a normal state for this chat.
    }
  }, [historyLoading, me, lang]);

  // Remove the handoff chip (and the draft, but only if the user has not
  // edited it — edited text is theirs to keep).
  const clearPrefill = useCallback(() => {
    if (prefillContext && input === prefillContext.text) setInput("");
    setPrefillContext(null);
    clearChatContext();
  }, [prefillContext, input]);

  // Scroll sirf chat container ke andar, sirf jab user neeche ke paas ho
  // ya usne khud message bheja ho (lib/chat-scroll.ts). scrollIntoView
  // window ko bhi kheench deta tha — keyboard khulne par page jump karta tha.
  const { setScrollRef, handleScroll, rootStyle } = useChatScroll(
    [messages, loadingChat, imagePreview],
    messages[messages.length - 1]?.role === "user",
  );

  // Wallet se wapas aane par (402 ke baad): save kiya hua draft wapas input me.
  // Prefill effect input ko overwrite nahi karta (khali hone par hi bharta
  // hai), isliye draft yahan pehle se hone par bhi surakshit rehta hai.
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
    if (!autoSendText || isGuest || historyLoading || loadingChat || requestInProgress.current) return;
    const text = autoSendText;
    setAutoSendText(null);
    void sendMessage(text);
    // sendMessage har render me naya banta hai; sirf autoSendText par chalao.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSendText, isGuest, historyLoading, loadingChat]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return alert("Image 5MB se choti honi chahiye.");
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  async function sendMessage(text: string, imageFile?: File | null) {
    // LOGIN FIRST: guests (or an unknown session) go to login BEFORE
    // any message is sent — the API rejects guests with 401 anyway.
    // The typed text is kept as a draft for after login.
    if (isGuest) {
      const draftText = text.trim();
      if (draftText) { try { localStorage.setItem("gitalk_chat_draft", draftText); } catch {} }
      router.push(`/login?redirect=/chat/${id}`);
      return;
    }

    if ((!text.trim() && !imageFile) || loadingChat || !astrologer || !validId || historyLoading || requestInProgress.current) return;

    const selectedPersona = id;
    const content = text.trim();
    const tempImageUrl = imageFile ? URL.createObjectURL(imageFile) : undefined;
    const userMessage: Message = { id: createMessageId(), role: "user", content: content || "Photo bheji hai", image: tempImageUrl };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    // The handoff context has now been sent — drop it so it is not
    // prefilled again on the next visit.
    if (prefillContext) {
      sentToolRef.current = prefillContext.tool;
      setPrefillContext(null);
      clearChatContext();
    }
    setLoadingChat(true);
    requestInProgress.current = true;

    try {
      const formData = new FormData();
      formData.append("message", content);
      formData.append("language", lang);
      formData.append("topic", astrologer.topic || "general");
      formData.append("persona", selectedPersona);
      if (conversationId) formData.append("conversationId", conversationId);
      if (imageFile) formData.append("image", imageFile);

      const response = await fetch("/api/chat", {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(90_000),
        body: formData,
      });

      const data = await response.json().catch(() => ({}));
      if (activePersonaRef.current !== selectedPersona) return;

      if (response.status === 401) {
        // Session gone: same as the 402 path — the message was never
        // answered, so take it back out and keep it as a draft.
        setMessages((previous) => previous.filter((m) => m.id !== userMessage.id));
        try { localStorage.setItem("gitalk_chat_draft", content); } catch {}
        router.push(`/login?redirect=/chat/${id}`);
        return;
      }

      if (response.status === 402) {
        // Limit over: message jawab bina gaya, use list se hatao, text
        // input me wapas rakho, aur wahin chat screen par continuation
        // card dikhao — wallet page par mat bhejo.
        setMessages((previous) => previous.filter((m) => m.id !== userMessage.id));
        setInput(content);
        // Wallet par pack chunke wapas aane par yahi sawal auto-send ho.
        try {
          if (content) {
            localStorage.setItem("gitalk_chat_draft", content);
            localStorage.setItem("gitalk_chat_autosend", "1");
          }
        } catch {}
        setShowFreeLimitCard(true);
        return;
      }

      if (!response.ok) {
        setMessages((previous) => [
          ...previous,
          { id: createMessageId(), role: "assistant", content: typeof data.error === "string" ? data.error : "क्षमा करें, अभी उत्तर नहीं मिल पाया।" },
        ]);
        return;
      }

      if (typeof data.conversationId === "string") setConversationId(data.conversationId);

      if (data.message && typeof data.message.content === "string" && data.message.content.trim()) {
        setMessages((previous) => [
          ...previous,
          { id: createMessageId(), role: "assistant", content: data.message.content, handoff: data.handoff ? { toPersona: data.handoff.toPersona, toName: data.handoff.toPersonaName } : undefined },
        ]);
        void refresh(); // Header ka balance (AppProvider `me`) bhi taza karo — message se wallet kata ho to. 
      } else {
        setMessages((previous) => [
          ...previous,
          { id: createMessageId(), role: "assistant", content: "अभी उत्तर खाली आया। कृपया फिर कोशिश करें।" },
        ]);
      }
    } catch (error) {
      if (activePersonaRef.current === selectedPersona) {
        const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
        setMessages((previous) => [
          ...previous,
          { id: createMessageId(), role: "assistant", content: timedOut ? "उत्तर आने में ज़्यादा समय लग गया।" : "नेटवर्क की समस्या है।" },
        ]);
      }
    } finally {
      requestInProgress.current = false;
      if (activePersonaRef.current === selectedPersona) setLoadingChat(false);
      clearImage();
    }
  }

  if (loading) {
    return (
      <div className={`flex h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center ${isDark ? "bg-[#0B0F19] text-slate-200" : "bg-[#FEF8EF] text-slate-700"}`}>
        <Sparkles className="animate-spin text-[#ff6b00]" size={32} />
        <p className="text-sm font-bold">{getChatText("loadingChat")}</p>
        <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
          <ArrowLeft size={16} strokeWidth={3} /> {getChatText("backHome")}
        </Link>
      </div>
    );
  }

  // LOGIN FIRST: guests (or a failed session) see a login button
  // instead of the "preparing" spinner — without login, chat cannot
  // start at all, and spend cannot be tracked.
  if (!loading && (!me?.user || sessionError || me.user.isGuest)) {
    return (
      <div className={`flex h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center ${isDark ? "bg-[#0B0F19] text-slate-200" : "bg-[#FEF8EF] text-slate-700"}`}>
        <p className="text-[18px] font-black">Chat shuru karne ke liye pehle login karein</p>
        <p className="text-sm font-medium">Login ke baad aap isi jyotishi se chat kar sakte hain — aapke 2 free messages milenge.</p>
        <Link href={`/login?redirect=/chat/${id}`} className="rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-3 text-[14px] font-bold text-white shadow-md active:scale-95 transition-transform">
          Login karein — Google / Email / Phone OTP
        </Link>
        <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
          <ArrowLeft size={16} strokeWidth={3} /> {getChatText("backHome")}
        </Link>
      </div>
    );
  }

  if (me?.user && !me?.birth) {
    return (
      <div className={`flex h-[100dvh] flex-col items-center justify-center p-4 ${isDark ? "bg-[#0B0F19] text-white" : "bg-[#FEF8EF] text-gray-900"}`}>
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-[#ff6b00]" size={40} />
          <p className={`text-sm font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>
            {getChatText("preparing")}
          </p>
          <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
            <ArrowLeft size={16} strokeWidth={3} /> {getChatText("backHome")}
          </Link>
        </div>
      </div>
    );
  }

  if (!me?.user) {
    return (
      <div className={`flex h-[100dvh] flex-col items-center justify-center p-4 ${isDark ? "bg-[#0B0F19] text-white" : "bg-[#FEF8EF] text-gray-600"}`}>
        <Loader2 className="animate-spin text-[#ff6b00] mb-4" size={32} />
        <p className="text-sm font-medium">{getChatText("preparing")}</p>
        <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
          <ArrowLeft size={16} strokeWidth={3} /> {getChatText("backHome")}
        </Link>
      </div>
    );
  }

  if (!astrologer || !validId) {
    return (
      <div className={`flex h-[100dvh] flex-col items-center justify-center gap-4 px-6 text-center ${isDark ? "bg-[#0B0F19] text-slate-200" : "bg-[#FEF8EF] text-slate-700"}`}>
        <Sparkles className="animate-spin text-[#ff6b00]" size={32} />
        <p className="text-sm font-bold">{getChatText("loadingChat")}</p>
        <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#ff6b00] px-5 py-2.5 text-[13.5px] font-extrabold text-[#ff6b00] transition-transform active:scale-95">
          <ArrowLeft size={16} strokeWidth={3} /> {getChatText("backHome")}
        </Link>
      </div>
    );
  }

  return (
    <div style={rootStyle} className={`flex h-[100dvh] flex-col overflow-hidden transition-colors duration-300 ${isDark ? "bg-[#0B0F19]" : "bg-[#FEF8EF]"}`}>
      
      {/* HEADER */}
      <header className={`sticky top-0 z-30 flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 shadow-sm ${isDark ? "border-slate-800 bg-[#151E2E]/95 backdrop-blur-md" : "border-orange-100 bg-white/95 backdrop-blur-md"}`}>
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <Link href={`/${lang}`} aria-label="Back" className={`p-2 rounded-full transition-transform active:scale-95 ${isDark ? "text-white hover:bg-slate-800" : "text-black hover:bg-gray-100"}`}>
            <ArrowLeft size={20} />
          </Link>
          <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-full border-2 border-[#ff6b00] shadow-sm">
            <img src={astrologer.photo} alt={astrologer.name} className="h-full w-full object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className={`truncate text-[16px] font-black ${isDark ? "text-white" : "text-gray-900"}`}>{astrologer.name}</h1>
            <p className="text-[11px] font-bold text-emerald-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span> Online</p>
          </div>
        </div>
        <Link href="/wallet" className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-bold border shadow-sm transition active:scale-95 ${isDark ? "bg-slate-800 border-slate-700 text-[#ff8a00] hover:bg-slate-700" : "bg-orange-50 border-orange-200 text-[#ff6b00] hover:bg-orange-100"}`}>
          <Wallet size={14} /> ₹{walletBalance / 100} <span className="h-3.5 w-px bg-current opacity-30 mx-0.5"></span> <Plus size={14} className="font-black" />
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
          <Link href={`/${lang}/login?redirect=/chat/${id}`} className={`shrink-0 px-4 py-2 text-center text-[12px] font-bold border-b ${isDark ? "bg-[#151E2E] text-orange-300 border-slate-800" : "bg-orange-50 text-[#ff6b00] border-orange-100"}`}>
            {getChatText("loginForFree")}
          </Link>
        ) : needsWalletRedirect(freeLeft, walletBalance, "chat", me?.user?.premiumUntil) ? (
          <button type="button" onClick={() => setShowFreeLimitCard(true)} className={`shrink-0 px-4 py-2 text-center text-[12px] font-bold border-b ${isDark ? "bg-[#151E2E] text-orange-300 border-slate-800" : "bg-orange-50 text-[#ff6b00] border-orange-100"}`}>
            {getChatText("freeOver")}
          </button>
        ) : freeLeft > 0 ? (
          <div className={`shrink-0 px-4 py-1.5 text-center text-[11.5px] font-bold border-b ${isDark ? "bg-[#0B0F19] text-slate-400 border-slate-800/60" : "bg-[#FEF8EF] text-slate-500 border-orange-100"}`}>
            {getChatText("freeLeft").replace("{n}", String(freeLeft))}
          </div>
        ) : null
      )}

      {/* WARNING BANNER (Positive Marketing) */}
      {/* SANNI rule (2026-12-03): recharge nudge sirf tabhi jab free 0
          AUR balance bhi charge se kam ho — free bache hon ya balance
          ho to nahi. Text user ki bhasha me (pehle hardcoded Hinglish tha). */}
      {needsWalletRedirect(freeLeft, walletBalance, "chat", me?.user?.premiumUntil) && (
         <button type="button" onClick={() => setShowFreeLimitCard(true)} className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-[12px] font-bold border-b animate-in slide-in-from-top-2 ${isDark ? "bg-orange-950/40 border-orange-900/50 text-orange-300" : "bg-orange-50 border-orange-200 text-orange-800"}`}>
          <div className="flex items-center gap-2">
            <Heart size={16} className="text-rose-500 animate-pulse" />
            <span>{getChatText("paywallDesc")}</span>
          </div>
          <span className="underline shrink-0">{getChatText("addCash")}</span>
        </button>
      )}

      {showFreeLimitCard && (
        <FreeLimitCard lang={lang} isDark={isDark} walletPath={`/wallet?reason=chat_limit&return=/chat/${id}`} onDismiss={() => { try { localStorage.removeItem("gitalk_chat_autosend"); } catch {} setShowFreeLimitCard(false); }} />
      )}

      {/* CHAT MESSAGES */}
      <main ref={setScrollRef} onScroll={handleScroll} className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5 pb-24 custom-scrollbar" aria-live="polite">
        <div className="w-full max-w-4xl mx-auto space-y-5">
          {historyLoading ? (
            <div className={`py-10 text-center flex flex-col items-center gap-2 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
              <Sparkles size={24} className="animate-spin text-[#ff6b00]" />
              <span className="text-sm font-medium">{getChatText("connecting")}</span>
            </div>
          ) : (
            <>
              {messages.length === 0 && (
                <div className="flex gap-3 justify-start">
                  <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                    <img src={astrologer.photo} alt="Astro" className="h-full w-full object-cover" />
                  </div>
                  <div className={`max-w-[85%] sm:max-w-[75%] rounded-[1.3rem] rounded-tl-sm px-5 py-3.5 text-[15.5px] leading-relaxed shadow-md ${isDark ? "bg-[#151E2E] text-slate-200 border border-slate-800" : "bg-white text-slate-800 border border-orange-100"}`}>
                    {getChatText("welcome")}
                  </div>
                </div>
              )}
              {messages.length === 0 && (
                <div className="flex flex-wrap justify-center gap-2 mb-6 animate-in fade-in slide-in-from-bottom-4">
                  {INTENT_CHIPS.map((chip, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => sendMessage(chip)} 
                      className={`rounded-full border px-4 py-2.5 text-[13px] font-semibold transition active:scale-95 shadow-sm ${
                        isDark ? "border-slate-700 bg-[#151E2E] text-slate-300 hover:bg-slate-800 hover:text-white" : "border-orange-200 bg-white text-[#ff6b00] hover:bg-orange-50"
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {/* Message List */}
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  {message.role === "assistant" && (
                    <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                      <img src={astrologer.photo} alt="Astro" className="h-full w-full object-cover" />
                    </div>
                  )}
                  <div className={`max-w-[85%] sm:max-w-[75%] rounded-[1.3rem] px-5 py-3.5 text-[15.5px] leading-relaxed shadow-md ${
                    message.role === "user" 
                      ? "bg-gradient-to-br from-[#ff8a00] to-[#ff6b00] text-white rounded-tr-sm font-medium" 
                      : isDark ? "bg-[#151E2E] text-slate-200 border border-slate-800 rounded-tl-sm" : "bg-white text-slate-800 border border-orange-100 rounded-tl-sm"
                  }`}>
                    {message.image && (
                      <div className="mb-2 overflow-hidden rounded-xl border border-black/10">
                        <img src={message.image} alt="User upload" className="max-w-[250px] max-h-[300px] object-cover w-full" />
                      </div>
                    )}
                    {message.role === "assistant" ? <ChatMarkdown content={message.content} /> : <div className="whitespace-pre-wrap break-words">{message.content}</div>}
                    {message.handoff && (
                      <button
                        onClick={() => {
                          const lastUser = [...messages].reverse().find((m) => m.role === "user");
                          if (lastUser) saveChatContext(sentToolRef.current ?? "other", lastUser.content, lang);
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

              {/* 🔥 TYPING INDICATOR (Humane feel) */}
              {loadingChat && (
                <div className="flex gap-3 justify-start animate-in fade-in slide-in-from-bottom-2">
                  <div className="h-8 w-8 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm border border-slate-700">
                    <img src={astrologer.photo} alt="Astro" className="h-full w-full object-cover" />
                  </div>
                  <div className={`inline-flex items-center gap-1.5 rounded-[1.3rem] rounded-tl-sm px-5 py-4 border shadow-sm ${isDark ? "bg-[#151E2E] border-slate-800" : "bg-white border-orange-100"}`}>
                    <span className="text-[12px] font-semibold text-slate-400 mr-1">{getChatText("typing")}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff6b00] animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* INPUT AREA */}
      <div className={`shrink-0 border-t p-3 sm:p-4 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white"}`}>
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          {prefillContext && (
            <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-semibold w-fit ${isDark ? "border-[#ff6b00]/40 bg-[#ff6b00]/10 text-orange-300" : "border-orange-300 bg-orange-50 text-[#ff6b00]"}`}>
              <Sparkles size={13} />
              <span>{chatContextChipLabel(prefillContext.tool, lang)}</span>
              <button onClick={clearPrefill} aria-label="Remove context" className="rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/10">
                <X size={13} />
              </button>
            </div>
          )}
          {imagePreview && (
            <div className="relative inline-block w-max">
              <img src={imagePreview} alt="Preview" className="h-16 w-16 object-cover rounded-lg border border-[#ff6b00]" />
              <button onClick={clearImage} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md">
                <X size={12} />
              </button>
            </div>
          )}
          <div className={`flex items-end gap-2 rounded-2xl border-2 p-2 transition-all ${
            isDark ? "bg-[#0B0F19] border-slate-700 focus-within:border-[#ff6b00]" : "bg-gray-50 border-gray-200 focus-within:border-[#ff8a00]"
          }`}>
            <button onClick={() => fileInputRef.current?.click()} className={`p-2 rounded-xl transition-colors ${isDark ? "text-slate-400 hover:text-white hover:bg-slate-800" : "text-gray-500 hover:text-black hover:bg-gray-200"}`}>
              <ImageIcon size={22} />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleImageSelect} accept="image/jpeg, image/png, image/webp" className="hidden" />
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={getChatText("placeholder")}
              rows={1}
              className={`flex-1 max-h-32 min-h-[44px] resize-none bg-transparent px-2 py-3 text-[15px] outline-none custom-scrollbar ${isDark ? "text-white placeholder-slate-500" : "text-gray-900 placeholder-gray-400"}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input, selectedImage);
                }
              }}
            />
            <button
              onClick={() => sendMessage(input, selectedImage)}
              disabled={(!input.trim() && !selectedImage) || loadingChat}
              className="p-3 rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] text-white shadow-md disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}