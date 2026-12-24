"use client";

// FREE khatm hone par wahin chat screen par chhota continuation card —
// user ko bheed wale wallet page par nahi bhejna. Payment wahi existing
// wallet recharge flow hai (sabse chhota pack ₹11, daam unchanged),
// success par card band aur wahi chat jaari rehti hai.

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

declare global {
  interface Window { Razorpay: any; }
}

const TEXT: Record<string, { title: string; desc: string; button: string; secure: string; later: string; processing: string; failed: string }> = {
  hinglish: {
    title: "Aapka sawal yahin se aage badh sakta hai 🙏",
    desc: "Pehla chat FREE tha. Aage ki baat ke liye chhota sa recharge karein — Bharat ki sabse kam keemat mein, sabse behtareen jawab.",
    button: "₹11 Recharge karke baat jaari rakhein",
    secure: "UPI / Card • 100% Secure • Aapki jaankari 100% private",
    later: "Abhi nahi — baad me",
    processing: "Payment khul raha hai…",
    failed: "Payment poora nahi hua — koi baat nahi, jab mann ho tab kar lein.",
  },
  hi: {
    title: "आपका सवाल यहीं से आगे बढ़ सकता है 🙏",
    desc: "पहली चैट FREE थी। आगे की बात के लिए छोटा सा रिचार्ज करें — भारत की सबसे कम कीमत में, सबसे बेहतरीन जवाब।",
    button: "₹11 रिचार्ज करके बात जारी रखें",
    secure: "UPI / कार्ड • 100% सुरक्षित • आपकी जानकारी 100% private",
    later: "अभी नहीं — बाद में",
    processing: "पेमेंट खुल रहा है…",
    failed: "पेमेंट पूरा नहीं हुआ — कोई बात नहीं, जब मन हो तब कर लें।",
  },
  en: {
    title: "Your question can continue right here 🙏",
    desc: "Your first chat was FREE. For the rest, do a small recharge — India's lowest price, the best answer.",
    button: "Recharge ₹11 and continue",
    secure: "UPI / Card • 100% Secure • Your details 100% private",
    later: "Not now — later",
    processing: "Opening payment…",
    failed: "Payment did not complete — no problem, do it whenever you like.",
  },
  te: {
    title: "మీ ప్రశ్న ఇక్కడి నుంచే ముందుకు సాగవచ్చు 🙏",
    desc: "మీ మొదటి చాట్ FREE. తర్వాతి మాట కోసం చిన్న రీఛార్జ్ చేయండి — భారతదేశంలో అతి తక్కువ ధరలో, అత్యుత్తమ సమాధానం.",
    button: "₹11 రీఛార్జ్ చేసి కొనసాగించండి",
    secure: "UPI / కార్డ్ • 100% సురక్షితం • మీ వివరాలు 100% private",
    later: "ఇప్పుడు కాదు — తర్వాత",
    processing: "పేమెంట్ తెరుచుకుంటోంది…",
    failed: "పేమెంట్ పూర్తి కాలేదు — పరవాలేదు, మనసు వచ్చినప్పుడు చేయండి.",
  },
  ta: {
    title: "உங்கள் கேள்வி இங்கிருந்தே தொடரலாம் 🙏",
    desc: "உங்கள் முதல் அரட்டை FREE. அடுத்த பேச்சுக்கு சிறிய ரீசார்ஜ் செய்யுங்கள் — இந்தியாவின் மிகக் குறைந்த விலையில், சிறந்த பதில்.",
    button: "₹11 ரீசார்ஜ் செய்து தொடரவும்",
    secure: "UPI / கார்டு • 100% பாதுகாப்பு • உங்கள் விவரங்கள் 100% private",
    later: "இப்போது இல்லை — பின்னர்",
    processing: "பணம் செலுத்தும் பக்கம் திறக்கிறது…",
    failed: "பணம் செலுத்துதல் முடியவில்லை — பரவாயில்லை, மனம் வரும்போது செய்யுங்கள்.",
  },
  kn: {
    title: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲಿಂದಲೇ ಮುಂದುವರಿಯಬಹುದು 🙏",
    desc: "ನಿಮ್ಮ ಮೊದಲ ಚಾಟ್ FREE ಆಗಿತ್ತು. ಮುಂದಿನ ಮಾತಿಗಾಗಿ ಸಣ್ಣ ರೀಚಾರ್ಜ್ ಮಾಡಿ — ಭಾರತದ ಅತಿ ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ, ಅತ್ಯುತ್ತಮ ಉತ್ತರ.",
    button: "₹11 ರೀಚಾರ್ಜ್ ಮಾಡಿ ಮುಂದುವರಿಸಿ",
    secure: "UPI / ಕಾರ್ಡ್ • 100% ಸುರಕ್ಷಿತ • ನಿಮ್ಮ ವಿವರಗಳು 100% private",
    later: "ಈಗ ಬೇಡ — ನಂತರ",
    processing: "ಪಾವತಿ ತೆರೆಯುತ್ತಿದೆ…",
    failed: "ಪಾವತಿ ಪೂರ್ಣವಾಗಲಿಲ್ಲ — ಪರವಾಗಿಲ್ಲ, ಮನಸ್ಸು ಬಂದಾಗ ಮಾಡಿ.",
  },
  bn: {
    title: "আপনার প্রশ্ন এখান থেকেই এগিয়ে যেতে পারে 🙏",
    desc: "আপনার প্রথম চ্যাট FREE ছিল। পরের কথার জন্য ছোট্ট রিচার্জ করুন — ভারতের সবচেয়ে কম দামে, সবচেয়ে ভালো উত্তর।",
    button: "₹11 রিচার্জ করে চালিয়ে যান",
    secure: "UPI / কার্ড • 100% নিরাপদ • আপনার তথ্য 100% private",
    later: "এখন নয় — পরে",
    processing: "পেমেন্ট খুলছে…",
    failed: "পেমেন্ট সম্পূর্ণ হয়নি — কোনো কথা নয়, মন হলে তখন করুন।",
  },
  mr: {
    title: "तुमचा प्रश्न इथूनच पुढे जाऊ शकतो 🙏",
    desc: "तुमची पहिली चॅट FREE होती. पुढच्या बोलण्यासाठी छोटा रिचार्ज करा — भारतातील सर्वात कमी किमतीत, सर्वात चांगले उत्तर.",
    button: "₹11 रिचार्ज करून पुढे जा",
    secure: "UPI / कार्ड • 100% सुरक्षित • तुमची माहिती 100% private",
    later: "आता नाही — नंतर",
    processing: "पेमेंट उघडत आहे…",
    failed: "पेमेंट पूर्ण झाले नाही — काही हरकत नाही, मन होईल तेव्हा करा.",
  },
  gu: {
    title: "તમારો પ્રશ્ન અહીંથી જ આગળ વધી શકે છે 🙏",
    desc: "તમારી પહેલી ચેટ FREE હતી. આગળની વાત માટે નાનું રિચાર્જ કરો — ભારતની સૌથી ઓછી કિંમતે, સૌથી સારો જવાબ.",
    button: "₹11 રિચાર્જ કરીને આગળ વધો",
    secure: "UPI / કાર્ડ • 100% સુરક્ષિત • તમારી માહિતી 100% private",
    later: "અત્યારે નહીં — પછી",
    processing: "પેમેન્ટ ખૂલી રહ્યું છે…",
    failed: "પેમેન્ટ પૂરું ન થયું — કોઈ વાંધો નહીં, મન થાય ત્યારે કરો.",
  },
  ml: {
    title: "നിങ്ങളുടെ ചോദ്യം ഇവിടെ നിന്ന് തന്നെ തുടരാം 🙏",
    desc: "നിങ്ങളുടെ ആദ്യ ചാറ്റ് FREE ആയിരുന്നു. തുടർന്നുള്ള സംസാരത്തിന് ചെറിയ റീചാർജ് ചെയ്യൂ — ഇന്ത്യയിലെ ഏറ്റവും കുറഞ്ഞ വിലയിൽ, ഏറ്റവും നല്ല ഉത്തരം.",
    button: "₹11 റീചാർജ് ചെയ്ത് തുടരൂ",
    secure: "UPI / കാർഡ് • 100% സുരക്ഷിതം • നിങ്ങളുടെ വിവരങ്ങൾ 100% private",
    later: "ഇപ്പോൾ വേണ്ട — പിന്നീട്",
    processing: "പേയ്മെന്റ് തുറക്കുന്നു…",
    failed: "പേയ്മെന്റ് പൂർത്തിയായില്ല — സാരമില്ല, മനസ്സ് വരുമ്പോൾ ചെയ്യൂ.",
  },
};

export default function FreeLimitCard({
  lang,
  isDark,
  onSuccess,
  onDismiss,
}: {
  lang: string;
  isDark?: boolean;
  onSuccess: () => void;
  onDismiss: () => void;
}) {
  const t = TEXT[lang] || TEXT.en;
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    trackEvent("free_limit_card_shown");
    if (typeof window !== "undefined" && !window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const pay = async () => {
    trackEvent("free_limit_card_recharge_click");
    setFailed(false);
    if (typeof window === "undefined" || !window.Razorpay) {
      setFailed(true);
      return;
    }
    setBusy(true);
    try {
      // Sabse chhota existing pack — daam wahi, koi naya pack nahi.
      const amount = 11;
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, bonusAmount: 0, totalCredit: amount }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.orderId) throw new Error(orderData.error || "Order creation failed");

      const rzp = new window.Razorpay({
        key: orderData.key,
        amount: orderData.amount,
        currency: "INR",
        name: "Gita AI Astrologer",
        description: `Wallet Recharge - ₹${amount}`,
        order_id: orderData.orderId,
        image: "/icon-192.png",
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.success) {
              trackEvent("recharge_success_from_card");
              setBusy(false);
              onSuccess();
              return;
            }
            // Verify fail: wallet wala hi reconcile raasta.
            const rec = await fetch("/api/wallet/reconcile", { method: "POST" });
            const recData = await rec.json().catch(() => ({}));
            if (rec.ok && recData.success && (recData.recoveredCount ?? 0) > 0) {
              trackEvent("recharge_success_from_card");
              setBusy(false);
              onSuccess();
              return;
            }
            setBusy(false);
            setFailed(true);
          } catch {
            setBusy(false);
            setFailed(true);
          }
        },
        theme: { color: "#ff6b00" },
        modal: {
          ondismiss: function () {
            setBusy(false);
          },
        },
      });
      rzp.on("payment.failed", function () {
        setBusy(false);
        setFailed(true);
      });
      rzp.open();
    } catch {
      setBusy(false);
      setFailed(true);
    }
  };

  return (
    <div
      className={`shrink-0 border-b px-4 py-4 ${isDark ? "bg-[#151E2E] border-slate-800" : "bg-orange-50 border-orange-100"}`}
      role="region"
      aria-label={t.title}
    >
      <div className="mx-auto w-full max-w-xl text-center">
        <p className={`text-[15px] font-black ${isDark ? "text-white" : "text-gray-900"}`}>{t.title}</p>
        <p className={`mt-1 text-[13px] font-medium leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t.desc}</p>
        {failed && (
          <p className={`mt-2 text-[12.5px] font-bold ${isDark ? "text-orange-300" : "text-orange-700"}`}>{t.failed}</p>
        )}
        <button
          type="button"
          onClick={pay}
          disabled={busy}
          className="mt-3 min-h-[48px] w-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-6 py-3 text-[14.5px] font-extrabold text-white shadow-md transition active:scale-95 disabled:opacity-60"
        >
          {busy ? t.processing : t.button}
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
