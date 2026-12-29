// components/DailyReadingBox.tsx — aaj ki reading /api/daily se.
// Sign ka Roman API naam (Mesh, Vrishabh...) + locale bhejta hai; API usi bhasha
// me focus, lucky colour, lucky number aur affirmation deta hai (10 locales).
// Devanagari naam (मेष...) yahan kabhi nahi bhejna — /api/daily ki FALLBACK_DATA
// keys Roman hain, Devanagari sign par API 400 "Unknown sign." deta hai.
// Public GET hai — guest ke liye bhi chalta hai. Server initialReading
// pehle HTML me deta hai (Google asal text padhe, "load ho raha hai" nahi);
// client phir /api/daily se taaza reading laakar chup-chaap update karta hai.
"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/app/Providers";

type DailyReading = {
  signName: string;
  focus: string;
  luckyColour?: { name: string; hex: string };
  luckyNumber?: number;
  affirmation?: string;
  moonSign?: string;
  source?: string;
};

const LABELS: Record<string, { luckyColour: string; luckyNumber: string; affirmation: string; moon: string; loading: string; error: string; retry: string }> = {
  en: { luckyColour: "Lucky colour", luckyNumber: "Lucky number", affirmation: "Today's thought", moon: "Moon today", loading: "Loading today's reading…", error: "Today's reading is unavailable right now.", retry: "Try again" },
  hi: { luckyColour: "शुभ रंग", luckyNumber: "शुभ अंक", affirmation: "आज का सकारात्मक विचार", moon: "आज चंद्रमा", loading: "आज का राशिफल लोड हो रहा है…", error: "राशिफल अभी नहीं दिख पा रहा।", retry: "फिर कोशिश करें" },
  hinglish: { luckyColour: "Shubh rang", luckyNumber: "Shubh ank", affirmation: "Aaj ka vichaar", moon: "Aaj Chandra", loading: "Aaj ka rashifal load ho raha hai…", error: "Rashifal abhi nahi dikh pa raha.", retry: "Phir koshish karein" },
  te: { luckyColour: "అదృష్ట రంగు", luckyNumber: "అదృష్ట సంఖ్య", affirmation: "నేటి ఆలోచన", moon: "నేడు చంద్రుడు", loading: "నేటి రాశిఫలం లోడ్ అవుతోంది…", error: "నేటి రాశిఫలం ప్రస్తుతం అందుబాటులో లేదు.", retry: "మళ్లీ ప్రయత్నించండి" },
  ta: { luckyColour: "அதிர்ஷ்ட நிறம்", luckyNumber: "அதிர்ஷ்ட எண்", affirmation: "இன்றைய எண்ணம்", moon: "இன்று சந்திரன்", loading: "இன்றைய ராசிபலன் ஏற்றப்படுகிறது…", error: "இன்றைய ராசிபலன் தற்போது கிடைக்கவில்லை.", retry: "மீண்டும் முயற்சிக்கவும்" },
  kn: { luckyColour: "ಅದೃಷ್ಟ ಬಣ್ಣ", luckyNumber: "ಅದೃಷ್ಟ ಸಂಖ್ಯೆ", affirmation: "ಇಂದಿನ ಆಲೋಚನೆ", moon: "ಇಂದು ಚಂದ್ರ", loading: "ಇಂದಿನ ರಾಶಿಫಲ ಲೋಡ್ ಆಗುತ್ತಿದೆ…", error: "ಇಂದಿನ ರಾಶಿಫಲ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ.", retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ" },
  bn: { luckyColour: "শুভ রং", luckyNumber: "শুভ সংখ্যা", affirmation: "আজকের ভাবনা", moon: "আজ চাঁদ", loading: "আজকের রাশিফল লোড হচ্ছে…", error: "আজকের রাশিফল এখন পাওয়া যাচ্ছে না।", retry: "আবার চেষ্টা করুন" },
  mr: { luckyColour: "शुभ रंग", luckyNumber: "शुभ अंक", affirmation: "आजचा विचार", moon: "आज चंद्र", loading: "आजचे राशिभविष्य लोड होत आहे…", error: "आजचे राशिभविष्य सध्या उपलब्ध नाही.", retry: "पुन्हा प्रयत्न करा" },
  gu: { luckyColour: "શુભ રંગ", luckyNumber: "શુભ અંક", affirmation: "આજનો વિચાર", moon: "આજે ચંદ્ર", loading: "આજનું રાશિફળ લોડ થઈ રહ્યું છે…", error: "આજનું રાશિફળ અત્યારે ઉપલબ્ધ નથી.", retry: "ફરી પ્રયાસ કરો" },
  ml: { luckyColour: "ഭാഗ്യ നിറം", luckyNumber: "ഭാഗ്യ സംഖ്യ", affirmation: "ഇന്നത്തെ ചിന്ത", moon: "ഇന്ന് ചന്ദ്രൻ", loading: "ഇന്നത്തെ രാശിഫലം ലോഡ് ചെയ്യുന്നു…", error: "ഇന്നത്തെ രാശിഫലം ഇപ്പോൾ ലഭ്യമല്ല.", retry: "വീണ്ടും ശ്രമിക്കൂ" },
};

export default function DailyReadingBox({
  apiName,
  lang,
  initialReading,
}: {
  apiName: string;
  lang: string;
  initialReading?: DailyReading | null;
}) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const [reading, setReading] = useState<DailyReading | null>(initialReading ?? null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(!initialReading);
  const [attempt, setAttempt] = useState(0);
  const l = LABELS[lang] || LABELS.en;
  const chip = isDark
    ? "border-slate-700 bg-[#151d2c] text-slate-200"
    : "border-slate-200 bg-white text-slate-700";

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    async function load() {
      if (active && !initialReading) {
        // Server reading pehle se dikh rahi hai to loading flash nahi.
        setLoading(true);
        setError("");
      }
      try {
        const params = new URLSearchParams({ sign: apiName, lang });
        const response = await fetch(`/api/daily?${params.toString()}`, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) throw new Error(data?.error || "Horoscope unavailable.");
        if (!data || !data.reading || typeof data.reading.focus !== "string") {
          throw new Error("Invalid data.");
        }
        if (active) setReading(data.reading as DailyReading);
      } catch (e) {
        if (active && !initialReading && (e as Error).name !== "AbortError") {
          // Server reading hai to refresh fail hone par wahi dikhti rahe.
          setError((LABELS[lang] || LABELS.en).error);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [apiName, lang, attempt]);

  if (loading) {
    return <p className={`text-[15px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>{l.loading}</p>;
  }

  if (error || !reading) {
    return (
      <div>
        <p className={`text-[15px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>{error || l.error}</p>
        <button
          type="button"
          onClick={() => setAttempt((a) => a + 1)}
          className={`mt-3 rounded-full border px-4 py-2 text-[13px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${isDark ? "border-slate-700 bg-[#151d2c] text-orange-300 hover:bg-[#1f2937]" : "border-orange-200 bg-orange-50 text-[#ff6b00] hover:bg-orange-100"}`}
        >
          {l.retry}
        </button>
      </div>
    );
  }

  return (
    <div>
      <p className={`text-[16px] leading-relaxed ${isDark ? "text-slate-200" : "text-slate-700"}`}>{reading.focus}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {reading.luckyColour && (
          <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-semibold ${chip}`}>
            <span
              className="inline-block h-[14px] w-[14px] rounded-full border border-black/10"
              style={{ backgroundColor: reading.luckyColour.hex }}
            />
            {l.luckyColour}: {reading.luckyColour.name}
          </span>
        )}
        {typeof reading.luckyNumber === "number" && (
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[13px] font-semibold ${chip}`}>
            {l.luckyNumber}: {reading.luckyNumber}
          </span>
        )}
        {reading.moonSign && (
          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-[13px] font-semibold ${chip}`}>
            {l.moon}: {reading.moonSign}
          </span>
        )}
      </div>
      {reading.affirmation && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-[14px] italic leading-relaxed ${isDark ? "border-orange-900/40 bg-orange-950/30 text-slate-200" : "border-orange-100 bg-orange-50 text-slate-700"}`}>
          {l.affirmation}: {reading.affirmation}
        </p>
      )}
    </div>
  );
}
