"use client";

// FREE khatm hone par wahin chat screen par chhota continuation card.
// SANNI correction (2026-12-30): card par fixed amount zabardasti nahi —
// button user ko wallet page par le jata hai, wahan woh apne anusar
// pack/amount khud chunta hai. Pricing lock: daam bilkul wahi.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

const TEXT: Record<string, { title: string; desc: string; pack: string; button: string; secure: string; later: string; processing: string; failed: string }> = {
  hinglish: {
    title: "Aapka sawal yahin se aage badh sakta hai 🙏",
    desc: "Pehla chat FREE tha. Aage ki baat ke liye chhota sa recharge karein — Bharat ki sabse kam keemat mein, sabse behtareen jawab.",
    pack: "Wallet page par apna pack khud chunein — har baar ₹2 katega, bade pack par zyada baar chalega.",
    button: "Wallet par pack chunein",
    secure: "UPI / Card • 100% Secure • Aapki jaankari 100% private",
    later: "Abhi nahi — baad me",
    processing: "Payment khul raha hai…",
    failed: "Payment poora nahi hua — koi baat nahi, jab mann ho tab kar lein.",
  },
  hi: {
    title: "आपका सवाल यहीं से आगे बढ़ सकता है 🙏",
    desc: "पहली चैट FREE थी। आगे की बात के लिए छोटा सा रिचार्ज करें — भारत की सबसे कम कीमत में, सबसे बेहतरीन जवाब।",
    pack: "वॉलेट पेज पर अपना पैक खुद चुनें — हर बार ₹2 कटेगा, बड़े पैक पर ज़्यादा बार चलेगा।",
    button: "वॉलेट पर पैक चुनें",
    secure: "UPI / कार्ड • 100% सुरक्षित • आपकी जानकारी 100% private",
    later: "अभी नहीं — बाद में",
    processing: "पेमेंट खुल रहा है…",
    failed: "पेमेंट पूरा नहीं हुआ — कोई बात नहीं, जब मन हो तब कर लें।",
  },
  en: {
    title: "Your question can continue right here 🙏",
    desc: "Your first chat was FREE. For the rest, do a small recharge — India's lowest price, the best answer.",
    pack: "Choose your own pack on the wallet page — ₹2 per use, bigger packs last longer.",
    button: "Choose a pack in wallet",
    secure: "UPI / Card • 100% Secure • Your details 100% private",
    later: "Not now — later",
    processing: "Opening payment…",
    failed: "Payment did not complete — no problem, do it whenever you like.",
  },
  te: {
    title: "మీ ప్రశ్న ఇక్కడి నుంచే ముందుకు సాగవచ్చు 🙏",
    desc: "మీ మొదటి చాట్ FREE. తర్వాతి మాట కోసం చిన్న రీఛార్జ్ చేయండి — భారతదేశంలో అతి తక్కువ ధరలో, అత్యుత్తమ సమాధానం.",
    pack: "వాలెట్ పేజీలో మీ ప్యాక్ మీరే ఎంచుకోండి — ప్రతిసారీ ₹2 కట్ అవుతుంది, పెద్ద ప్యాక్ ఎక్కువ సార్లు వస్తుంది.",
    button: "వాలెట్‌లో ప్యాక్ ఎంచుకోండి",
    secure: "UPI / కార్డ్ • 100% సురక్షితం • మీ వివరాలు 100% private",
    later: "ఇప్పుడు కాదు — తర్వాత",
    processing: "పేమెంట్ తెరుచుకుంటోంది…",
    failed: "పేమెంట్ పూర్తి కాలేదు — పరవాలేదు, మనసు వచ్చినప్పుడు చేయండి.",
  },
  ta: {
    title: "உங்கள் கேள்வி இங்கிருந்தே தொடரலாம் 🙏",
    desc: "உங்கள் முதல் அரட்டை FREE. அடுத்த பேச்சுக்கு சிறிய ரீசார்ஜ் செய்யுங்கள் — இந்தியாவின் மிகக் குறைந்த விலையில், சிறந்த பதில்.",
    pack: "வாலட் பக்கத்தில் உங்கள் பேக்கை நீங்களே தேர்ந்தெடுங்கள் — ஒவ்வொரு முறையும் ₹2 கழியும், பெரிய பேக் அதிக முறை வரும்.",
    button: "வாலட்டில் பேக் தேர்ந்தெடுங்கள்",
    secure: "UPI / கார்டு • 100% பாதுகாப்பு • உங்கள் விவரங்கள் 100% private",
    later: "இப்போது இல்லை — பின்னர்",
    processing: "பணம் செலுத்தும் பக்கம் திறக்கிறது…",
    failed: "பணம் செலுத்துதல் முடியவில்லை — பரவாயில்லை, மனம் வரும்போது செய்யுங்கள்.",
  },
  kn: {
    title: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲಿಂದಲೇ ಮುಂದುವರಿಯಬಹುದು 🙏",
    desc: "ನಿಮ್ಮ ಮೊದಲ ಚಾಟ್ FREE ಆಗಿತ್ತು. ಮುಂದಿನ ಮಾತಿಗಾಗಿ ಸಣ್ಣ ರೀಚಾರ್ಜ್ ಮಾಡಿ — ಭಾರತದ ಅತಿ ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ, ಅತ್ಯುತ್ತಮ ಉತ್ತರ.",
    pack: "ವಾಲೆಟ್ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ಪ್ಯಾಕ್ ನೀವೇ ಆಯ್ಕೆಮಾಡಿ — ಪ್ರತಿ ಬಾರಿ ₹2 ಕಡಿತವಾಗುತ್ತದೆ, ದೊಡ್ಡ ಪ್ಯಾಕ್ ಹೆಚ್ಚು ಬಾರಿ ಬರುತ್ತದೆ.",
    button: "ವಾಲೆಟ್‌ನಲ್ಲಿ ಪ್ಯಾಕ್ ಆಯ್ಕೆಮಾಡಿ",
    secure: "UPI / ಕಾರ್ಡ್ • 100% ಸುರಕ್ಷಿತ • ನಿಮ್ಮ ವಿವರಗಳು 100% private",
    later: "ಈಗ ಬೇಡ — ನಂತರ",
    processing: "ಪಾವತಿ ತೆರೆಯುತ್ತಿದೆ…",
    failed: "ಪಾವತಿ ಪೂರ್ಣವಾಗಲಿಲ್ಲ — ಪರವಾಗಿಲ್ಲ, ಮನಸ್ಸು ಬಂದಾಗ ಮಾಡಿ.",
  },
  bn: {
    title: "আপনার প্রশ্ন এখান থেকেই এগিয়ে যেতে পারে 🙏",
    desc: "আপনার প্রথম চ্যাট FREE ছিল। পরের কথার জন্য ছোট্ট রিচার্জ করুন — ভারতের সবচেয়ে কম দামে, সবচেয়ে ভালো উত্তর।",
    pack: "ওয়ালেট পেজে নিজের প্যাক নিজেই বেছে নিন — প্রতিবার ₹2 কাটবে, বড় প্যাকে বেশি বার চলবে।",
    button: "ওয়ালেটে প্যাক বেছে নিন",
    secure: "UPI / কার্ড • 100% নিরাপদ • আপনার তথ্য 100% private",
    later: "এখন নয় — পরে",
    processing: "পেমেন্ট খুলছে…",
    failed: "পেমেন্ট সম্পূর্ণ হয়নি — কোনো কথা নয়, মন হলে তখন করুন।",
  },
  mr: {
    title: "तुमचा प्रश्न इथूनच पुढे जाऊ शकतो 🙏",
    desc: "तुमची पहिली चॅट FREE होती. पुढच्या बोलण्यासाठी छोटा रिचार्ज करा — भारतातील सर्वात कमी किमतीत, सर्वात चांगले उत्तर.",
    pack: "वॉलेट पेजवर तुमचा पॅक स्वतः निवडा — प्रत्येक वेळी ₹2 कापले जातील, मोठा पॅक जास्त वेळा चालेल.",
    button: "वॉलेटमध्ये पॅक निवडा",
    secure: "UPI / कार्ड • 100% सुरक्षित • तुमची माहिती 100% private",
    later: "आता नाही — नंतर",
    processing: "पेमेंट उघडत आहे…",
    failed: "पेमेंट पूर्ण झाले नाही — काही हरकत नाही, मन होईल तेव्हा करा.",
  },
  gu: {
    title: "તમારો પ્રશ્ન અહીંથી જ આગળ વધી શકે છે 🙏",
    desc: "તમારી પહેલી ચેટ FREE હતી. આગળની વાત માટે નાનું રિચાર્જ કરો — ભારતની સૌથી ઓછી કિંમતે, સૌથી સારો જવાબ.",
    pack: "વોલેટ પેજ પર તમારું પેક જાતે પસંદ કરો — દરેક વખતે ₹2 કપાશે, મોટું પેક વધુ વાર ચાલશે.",
    button: "વોલેટમાં પેક પસંદ કરો",
    secure: "UPI / કાર્ડ • 100% સુરક્ષિત • તમારી માહિતી 100% private",
    later: "અત્યારે નહીં — પછી",
    processing: "પેમેન્ટ ખૂલી રહ્યું છે…",
    failed: "પેમેન્ટ પૂરું ન થયું — કોઈ વાંધો નહીં, મન થાય ત્યારે કરો.",
  },
  ml: {
    title: "നിങ്ങളുടെ ചോദ്യം ഇവിടെ നിന്ന് തന്നെ തുടരാം 🙏",
    desc: "നിങ്ങളുടെ ആദ്യ ചാറ്റ് FREE ആയിരുന്നു. തുടർന്നുള്ള സംസാരത്തിന് ചെറിയ റീചാർജ് ചെയ്യൂ — ഇന്ത്യയിലെ ഏറ്റവും കുറഞ്ഞ വിലയിൽ, ഏറ്റവും നല്ല ഉത്തരം.",
    pack: "വാലറ്റ് പേജിൽ നിങ്ങളുടെ പാക്ക് സ്വയം തിരഞ്ഞെടുക്കൂ — ഓരോ തവണയും ₹2 കുറയും, വലിയ പാക്ക് കൂടുതൽ തവണ വരും.",
    button: "വാലറ്റിൽ പാക്ക് തിരഞ്ഞെടുക്കൂ",
    secure: "UPI / കാർഡ് • 100% സുരക്ഷിതം • നിങ്ങളുടെ വിവരങ്ങൾ 100% private",
    later: "ഇപ്പോൾ വേണ്ട — പിന്നീട്",
    processing: "പേയ്മെന്റ് തുറക്കുന്നു…",
    failed: "പേയ്മെന്റ് പൂർത്തിയായില്ല — സാരമില്ല, മനസ്സ് വരുമ്പോൾ ചെയ്യൂ.",
  },
};

export default function FreeLimitCard({
  lang,
  isDark,
  onDismiss,
  descOverride,
  walletPath = "/wallet?reason=chat_limit",
}: {
  lang: string;
  isDark?: boolean;
  // Purane callers ke liye rakha hai; payment ab wallet page par hota
  // hai, isliye card khud success nahi deta.
  onSuccess?: () => void;
  onDismiss: () => void;
  descOverride?: string;
  /** Wallet page ka rasta — wahan user apna pack khud chunta hai. */
  walletPath?: string;
}) {
  const t = TEXT[lang] || TEXT.en;
  const router = useRouter();

  useEffect(() => {
    trackEvent("free_limit_card_shown");
  }, []);

  const goWallet = () => {
    trackEvent("free_limit_card_wallet_click");
    router.push(walletPath);
  };

  return (
    <div
      className={`shrink-0 border-b px-4 py-4 ${isDark ? "bg-[#151E2E] border-slate-800" : "bg-[#FFFBF5] border-[#FED7AA]"}`}
      role="region"
      aria-label={t.title}
    >
      <div className="mx-auto w-full max-w-xl text-center">
        <p className={`text-[15px] font-black ${isDark ? "text-white" : "text-[#9A3412]"}`}>{t.title}</p>
        <p className={`mt-1 text-[13px] font-medium leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>{descOverride ?? t.desc}</p>
        <p className={`mt-2 rounded-full px-3 py-1.5 text-[12.5px] font-extrabold ${isDark ? "bg-slate-800 text-orange-300" : "bg-orange-50 text-[#9A3412]"}`}>{t.pack}</p>
        <button
          type="button"
          onClick={goWallet}
          className="mt-3 min-h-[48px] w-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-3 text-[14.5px] font-extrabold text-white shadow-md transition active:scale-95"
        >
          {t.button}
        </button>
        <p className={`mt-2 text-[11px] font-semibold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t.secure}</p>
        <button
          type="button"
          onClick={() => {
            trackEvent("free_limit_card_dismissed");
            onDismiss();
          }}
          className={`mt-1 min-h-[44px] px-4 text-[12.5px] font-bold underline ${isDark ? "text-slate-400" : "text-gray-500"}`}
        >
          {t.later}
        </button>
      </div>
    </div>
  );
}
