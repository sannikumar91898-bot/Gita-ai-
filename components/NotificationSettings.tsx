// components/NotificationSettings.tsx
// Settings page me "Notifications" section.
// User: ON/OFF toggle, samay (06:00 / 07:00 / 08:00), apni rashi, Test button.
// Sab labels 10 bhasha me — user ki bhasha me dikhta hai.
// Props: lang (user ki bhasha), initialRashi (kundli se ya null).
"use client";

import { useEffect, useState } from "react";
import { Bell, BellOff, Sparkles } from "lucide-react";
import { RASHI_NAMES, type KundliLang } from "@/lib/kundli-i18n";
import { DAILY_SIGN_KEYS, type DailySignKey } from "@/lib/daily-notify";

const T: Record<string, Record<string, string>> = {
  hi: { title: "नोटिफिकेशन", sub: "सुबह आपका राशिफल — आपकी राशि, आपकी भाषा में। सिर्फ 1, रोज़।", on: "चालू है", off: "बंद है", time: "समय", rashi: "आपकी राशि", test: "टेस्ट करके देखें", testing: "भेजा जा रहा है...", testOk: "टेस्ट भेज दिया — अपने फोन पर देखें।", testFail: "टेस्ट नहीं भेजा जा सका। पहले नोटिफिकेशन चालू करें।", needLogin: "नोटिफिकेशन के लिए पहले लॉगिन करें।", chooseRashi: "राशि चुनें" },
  hinglish: { title: "Notifications", sub: "Subah aapka Rashifal — aapki rashi, aapki bhasha mein. Sirf 1, roz.", on: "ON hai", off: "OFF hai", time: "Time", rashi: "Aapki Rashi", test: "Test karke dekhein", testing: "Bheja ja raha hai...", testOk: "Test bhej diya — apne phone par dekhein.", testFail: "Test nahi bheja ja saka. Pehle notifications ON karein.", needLogin: "Notifications ke liye pehle login karein.", chooseRashi: "Rashi chunein" },
  en: { title: "Notifications", sub: "Your horoscope every morning — your sign, your language. Just 1 a day.", on: "On", off: "Off", time: "Time", rashi: "Your sign", test: "Send a test", testing: "Sending...", testOk: "Test sent — check your phone.", testFail: "Could not send the test. Turn notifications on first.", needLogin: "Please log in first to use notifications.", chooseRashi: "Choose sign" },
  te: { title: "నోటిఫికేషన్లు", sub: "ప్రతిరోజూ ఉదయం మీ జాతకం — మీ రాశి, మీ భాషలో. రోజుకు 1 మాత్రమే.", on: "ఆన్‌లో ఉంది", off: "ఆఫ్‌లో ఉంది", time: "సమయం", rashi: "మీ రాశి", test: "పరీక్షించండి", testing: "పంపుతోంది...", testOk: "పరీక్ష పంపబడింది — మీ ఫోన్ చూడండి.", testFail: "పరీక్ష పంపలేకపోయింది. ముందు నోటిఫికేషన్లు ఆన్ చేయండి.", needLogin: "నోటిఫికేషన్ల కోసం ముందు లాగిన్ చేయండి.", chooseRashi: "రాశి ఎంచుకోండి" },
  ta: { title: "அறிவிப்புகள்", sub: "ஒவ்வொரு காலையும் உங்கள் ராசிபலன் — உங்கள் ராசி, உங்கள் மொழியில். நாள் ஒன்றுக்கு 1 மட்டும்.", on: "இயக்கத்தில்", off: "நிறுத்தப்பட்டது", time: "நேரம்", rashi: "உங்கள் ராசி", test: "சோதித்துப் பாருங்கள்", testing: "அனுப்புகிறது...", testOk: "சோதனை அனுப்பப்பட்டது — உங்கள் தொலைபேசியைப் பாருங்கள்.", testFail: "சோதனை அனுப்ப முடியவில்லை. முதலில் அறிவிப்புகளை இயக்குங்கள்.", needLogin: "அறிவிப்புகளுக்கு முதலில் உள்நுழைக.", chooseRashi: "ராசியைத் தேர்ந்தெடுக்கவும்" },
  kn: { title: "ಅಧಿಸೂಚನೆಗಳು", sub: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ನಿಮ್ಮ ರಾಶಿಫಲ — ನಿಮ್ಮ ರಾಶಿ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ. ದಿನಕ್ಕೆ 1 ಮಾತ್ರ.", on: "ಆನ್ ಆಗಿದೆ", off: "ಆಫ್ ಆಗಿದೆ", time: "ಸಮಯ", rashi: "ನಿಮ್ಮ ರಾಶಿ", test: "ಪರೀಕ್ಷಿಸಿ ನೋಡಿ", testing: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", testOk: "ಪರೀಕ್ಷೆ ಕಳುಹಿಸಲಾಗಿದೆ — ನಿಮ್ಮ ಫೋನ್ ನೋಡಿ.", testFail: "ಪರೀಕ್ಷೆ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮೊದಲು ಅಧಿಸೂಚನೆಗಳನ್ನು ಆನ್ ಮಾಡಿ.", needLogin: "ಅಧಿಸೂಚನೆಗಳಿಗಾಗಿ ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.", chooseRashi: "ರಾಶಿ ಆಯ್ಕೆಮಾಡಿ" },
  bn: { title: "নোটিফিকেশন", sub: "প্রতিদিন সকালে আপনার রাশিফল — আপনার রাশি, আপনার ভাষায়। দিনে মাত্র ১টি।", on: "চালু আছে", off: "বন্ধ আছে", time: "সময়", rashi: "আপনার রাশি", test: "টেস্ট করে দেখুন", testing: "পাঠানো হচ্ছে...", testOk: "টেস্ট পাঠানো হয়েছে — আপনার ফোন দেখুন।", testFail: "টেস্ট পাঠানো যায়নি। প্রথমে নোটিফিকেশন চালু করুন।", needLogin: "নোটিফিকেশনের জন্য প্রথমে লগইন করুন।", chooseRashi: "রাশি বেছে নিন" },
  mr: { title: "सूचना", sub: "दररोज सकाळी तुमचे राशीभविष्य — तुमची राशी, तुमच्या भाषेत. दिवसातून फक्त 1.", on: "चालू आहे", off: "बंद आहे", time: "वेळ", rashi: "तुमची राशी", test: "चाचणी करून पहा", testing: "पाठवत आहे...", testOk: "चाचणी पाठवली — तुमचा फोन पहा.", testFail: "चाचणी पाठवता आली नाही. आधी सूचना चालू करा.", needLogin: "सूचनांसाठी आधी लॉगिन करा.", chooseRashi: "राशी निवडा" },
  gu: { title: "નોટિફિકેશન", sub: "દરરોજ સવારે તમારું રાશિફળ — તમારી રાશિ, તમારી ભાષામાં. દિવસમાં ફક્ત 1.", on: "ચાલુ છે", off: "બંધ છે", time: "સમય", rashi: "તમારી રાશિ", test: "ટેસ્ટ કરી જુઓ", testing: "મોકલી રહ્યું છે...", testOk: "ટેસ્ટ મોકલ્યો — તમારો ફોન જુઓ.", testFail: "ટેસ્ટ મોકલી શકાયો નહીં. પહેલા નોટિફિકેશન ચાલુ કરો.", needLogin: "નોટિફિકેશન માટે પહેલા લોગિન કરો.", chooseRashi: "રાશિ પસંદ કરો" },
  ml: { title: "അറിയിപ്പുകൾ", sub: "എല്ലാ ദിവസവും രാവിലെ നിങ്ങളുടെ രാശിഫലം — നിങ്ങളുടെ രാശി, നിങ്ങളുടെ ഭാഷയിൽ. ദിവസം 1 മാത്രം.", on: "ഓണാണ്", off: "ഓഫാണ്", time: "സമയം", rashi: "നിങ്ങളുടെ രാശി", test: "ടെസ്റ്റ് ചെയ്ത് നോക്കൂ", testing: "അയക്കുന്നു...", testOk: "ടെസ്റ്റ് അയച്ചു — നിങ്ങളുടെ ഫോൺ നോക്കൂ.", testFail: "ടെസ്റ്റ് അയക്കാനായില്ല. ആദ്യം അറിയിപ്പുകൾ ഓണാക്കൂ.", needLogin: "അറിയിപ്പുകൾക്കായി ആദ്യം ലോഗിൻ ചെയ്യൂ.", chooseRashi: "രാശി തിരഞ്ഞെടുക്കൂ" },
};

export default function NotificationSettings({
  lang, initialRashi,
}: { lang: string; initialRashi?: string | null }) {
  const t = (k: string) => T[lang]?.[k] ?? T.en[k] ?? k;
  const [enabled, setEnabled] = useState(false);
  const [notifyTime, setNotifyTime] = useState("07:00");
  const [rashi, setRashi] = useState<string>(initialRashi ?? "");
  const [msg, setMsg] = useState("");
  const [testing, setTesting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/notifications/preferences")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j) return;
        setEnabled(!!j.enabled);
        if (j.notifyTime) setNotifyTime(j.notifyTime);
        if (j.rashi) setRashi(j.rashi);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  async function save(patch: Record<string, unknown>) {
    setMsg("");
    await fetch("/api/notifications/preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    // Local (Phase 1) schedule bhi sync karein — patch ki nayi values use karein
    // (React state abhi purani ho sakti hai).
    try {
      const { saveLocalPrefs, scheduleLocalDaily, cancelLocalDaily, registerRemotePush } =
        await import("@/lib/push-client");
      const prefs = {
        enabled: typeof patch.enabled === "boolean" ? patch.enabled : enabled,
        rashi: (typeof patch.rashi === "string" ? patch.rashi : rashi) || null,
        language: lang,
        notifyTime: typeof patch.notifyTime === "string" ? patch.notifyTime : notifyTime,
      };
      saveLocalPrefs(prefs);
      if (prefs.enabled === false) await cancelLocalDaily();
      else {
        if (prefs.rashi) await scheduleLocalDaily(prefs);
        // Phase 2: user ne abhi ON kiya ho to FCM token server par save karein
        // (app band ho tab bhi notification aayega). Permission yahin maanga jaata hai.
        if (patch.enabled === true) await registerRemotePush(prefs);
      }
    } catch { /* web par local schedule nahi — server push hi kaafi */ }
  }

  async function sendTest() {
    setTesting(true);
    setMsg("");
    const res = await fetch("/api/notifications/test", { method: "POST" });
    setMsg(res.ok ? t("testOk") : t("testFail"));
    setTesting(false);
  }

  if (!loaded) return null;
  const rashiNames = RASHI_NAMES[(lang as KundliLang) ?? "en"] ?? RASHI_NAMES.en;

  return (
    <section style={{ border: "1px solid #ea580c33", borderRadius: 16, padding: 16, marginTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {enabled ? <Bell size={20} /> : <BellOff size={20} />}
        <h3 style={{ margin: 0 }}>{t("title")}</h3>
      </div>
      <p style={{ opacity: 0.85 }}>{t("sub")}</p>

      <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => { setEnabled(e.target.checked); save({ enabled: e.target.checked }); }}
        />
        {enabled ? t("on") : t("off")}
      </label>

      {enabled && (
        <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
          <label>{t("time")}{" "}
            <select value={notifyTime} onChange={(e) => { setNotifyTime(e.target.value); save({ notifyTime: e.target.value }); }}>
              <option value="06:00">06:00</option>
              <option value="07:00">07:00</option>
              <option value="08:00">08:00</option>
            </select>
          </label>
          <label>{t("rashi")}{" "}
            <select value={rashi} onChange={(e) => { setRashi(e.target.value); save({ rashi: e.target.value }); }}>
              <option value="">{t("chooseRashi")}</option>
              {DAILY_SIGN_KEYS.map((key, i) => (
                <option key={key} value={key}>{rashiNames[i]}</option>
              ))}
            </select>
          </label>
          <button onClick={sendTest} disabled={testing}>
            <Sparkles size={16} /> {testing ? t("testing") : t("test")}
          </button>
        </div>
      )}
      {msg && <p>{msg}</p>}
    </section>
  );
}
