"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Heart,
  Home,
  MessageCircle,
  Sun,
  User,
} from "lucide-react";
import { useApp } from "../Providers";

type RashiKey =
  | "aries" | "taurus" | "gemini" | "cancer"
  | "leo" | "virgo" | "libra" | "scorpio"
  | "sagittarius" | "capricorn" | "aquarius" | "pisces";

const RASHI_LIST: { key: RashiKey; label: string; emoji: string }[] = [
  { key: "aries", label: "मेष", emoji: "♈" },
  { key: "taurus", label: "वृषभ", emoji: "♉" },
  { key: "gemini", label: "मिथुन", emoji: "♊" },
  { key: "cancer", label: "कर्क", emoji: "♋" },
  { key: "leo", label: "सिंह", emoji: "♌" },
  { key: "virgo", label: "कन्या", emoji: "♍" },
  { key: "libra", label: "तुला", emoji: "♎" },
  { key: "scorpio", label: "वृश्चिक", emoji: "♏" },
  { key: "sagittarius", label: "धनु", emoji: "♐" },
  { key: "capricorn", label: "मकर", emoji: "♑" },
  { key: "aquarius", label: "कुंभ", emoji: "♒" },
  { key: "pisces", label: "मीन", emoji: "♓" },
];

// राशि तत्व (Tattva) — वैदिक ज्योतिष की मानक वर्गीकरण:
// अग्नि: मेष, सिंह, धनु · पृथ्वी: वृषभ, कन्या, मकर
// वायु: मिथुन, तुला, कुंभ · जल: कर्क, वृश्चिक, मीन
type Element = "fire" | "earth" | "air" | "water";

const RASHI_ELEMENT: Record<RashiKey, Element> = {
  aries: "fire", leo: "fire", sagittarius: "fire",
  taurus: "earth", virgo: "earth", capricorn: "earth",
  gemini: "air", libra: "air", aquarius: "air",
  cancer: "water", scorpio: "water", pisces: "water",
};

const ELEMENT_HI: Record<Element, string> = {
  fire: "अग्नि तत्व",
  earth: "पृथ्वी तत्व",
  air: "वायु तत्व",
  water: "जल तत्व",
};

type Band = "best" | "good" | "ok" | "effort";

// तत्वों के मेल से सामान्य संकेत — यह कोई प्रतिशत स्कोर नहीं है और
// अष्टकूट (36 गुण) मिलान भी नहीं है। एक ही जोड़ी हमेशा एक ही परिणाम
// देती है; कुछ भी random नहीं है।
function compatibilityBand(e1: Element, e2: Element): { band: Band; title: string; text: string } {
  if (e1 === e2) {
    return {
      band: "best",
      title: "बहुत अच्छा ताल-मेल",
      text: "दोनों का तत्व एक ही है, इसलिए सोचने और महसूस करने का तरीका काफी मिलता-जुलता है। एक-दूसरे को समझना आसान रहता है।",
    };
  }
  const friendly =
    (e1 === "fire" && e2 === "air") || (e1 === "air" && e2 === "fire") ||
    (e1 === "earth" && e2 === "water") || (e1 === "water" && e2 === "earth");
  if (friendly) {
    return {
      band: "good",
      title: "अच्छा ताल-मेल",
      text: "दोनों तत्व एक-दूसरे के पूरक हैं — एक की ऊर्जा दूसरे को सहारा देती है। बातचीत से रिश्ता और मज़बूत होता है।",
    };
  }
  const neutral =
    (e1 === "fire" && e2 === "earth") || (e1 === "earth" && e2 === "fire") ||
    (e1 === "air" && e2 === "water") || (e1 === "water" && e2 === "air");
  if (neutral) {
    return {
      band: "ok",
      title: "ठीक-ठाक ताल-मेल",
      text: "दोनों का स्वभाव थोड़ा अलग है, पर समझदारी और धैर्य से सब ठीक रहता है। एक-दूसरे की बात सुनना ही सबसे बड़ा उपाय है।",
    };
  }
  return {
    band: "effort",
    title: "अलग स्वभाव — थोड़ी मेहनत से अच्छा रिश्ता",
    text: "दोनों का स्वभाव काफी अलग है, इसलिए कभी-कभी मतभेद हो सकते हैं। इसका मतलब यह नहीं कि रिश्ता ठीक नहीं है — खुलकर बातचीत और एक-दूसरे का सम्मान ही इसे मज़बूत बनाता है।",
  };
}

export default function CompatibilityPage() {
  const { theme } = useApp();
  const isDark = theme === "dark";

  const [partner1, setPartner1] = useState<RashiKey | "">("");
  const [partner2, setPartner2] = useState<RashiKey | "">("");
  const [showResult, setShowResult] = useState(false);

  const pageClass = isDark
    ? "bg-slate-950 text-white"
    : "bg-gradient-to-b from-orange-50 to-white text-slate-900";

  const panelClass = isDark
    ? "border-white/10 bg-slate-900"
    : "border-orange-100 bg-white shadow-lg";

  const selectClass = isDark
    ? "bg-slate-800 border-white/10 text-white"
    : "bg-orange-50/50 border-orange-200 text-slate-900";

  function calculateMatch() {
    if (!partner1 || !partner2) return;
    setShowResult(true);
  }

  const rashi1 = RASHI_LIST.find((r) => r.key === partner1);
  const rashi2 = RASHI_LIST.find((r) => r.key === partner2);
  const result =
    showResult && partner1 && partner2
      ? compatibilityBand(RASHI_ELEMENT[partner1], RASHI_ELEMENT[partner2])
      : null;

  return (
    <main className={`min-h-screen w-full px-4 pb-28 pt-6 ${pageClass}`}>
      <div className="mx-auto max-w-xl space-y-6">
        {/* Header */}
        <header className="flex items-center gap-4">
          <Link
            href="/"
            className={`rounded-xl border p-2.5 ${
              isDark ? "border-white/10 bg-slate-900" : "border-orange-200 bg-white shadow-sm"
            }`}
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-xl font-bold">❤️ राशि अनुकूलता</h1>
            <p className="mt-1 text-xs font-bold text-orange-500">
              Rashi Tattva se samanya sanket
            </p>
          </div>
        </header>

        {/* Input Selector Block */}
        <section className={`rounded-2xl border p-5 ${panelClass} space-y-4`}>
          <div className="text-center bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl">
            <p className="text-xs font-bold text-orange-600">
              राशि के तत्व (अग्नि · पृथ्वी · वायु · जल) के मेल पर आधारित सामान्य संकेत
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Partner 1 */}
            <div className="space-y-2">
              <label className="text-xs font-bold block text-orange-500">आपकी राशि</label>
              <select
                value={partner1}
                onChange={(e) => { setPartner1(e.target.value as RashiKey); setShowResult(false); }}
                className={`w-full rounded-xl border p-3 text-sm font-bold ${selectClass}`}
              >
                <option value="">चुनें...</option>
                {RASHI_LIST.map((rashi) => (
                  <option key={rashi.key} value={rashi.key}>
                    {rashi.emoji} {rashi.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Partner 2 */}
            <div className="space-y-2">
              <label className="text-xs font-bold block text-rose-500">पार्टनर की राशि</label>
              <select
                value={partner2}
                onChange={(e) => { setPartner2(e.target.value as RashiKey); setShowResult(false); }}
                className={`w-full rounded-xl border p-3 text-sm font-bold ${selectClass}`}
              >
                <option value="">चुनें...</option>
                {RASHI_LIST.map((rashi) => (
                  <option key={rashi.key} value={rashi.key}>
                    {rashi.emoji} {rashi.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={calculateMatch}
            disabled={!partner1 || !partner2}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-rose-600 px-4 py-3.5 text-sm font-black text-white transition hover:opacity-90 disabled:opacity-50"
          >
            <Sparkles size={18} />
            अनुकूलता देखें
          </button>
        </section>

        {/* Result */}
        {showResult && result && rashi1 && rashi2 && (
          <div className="space-y-5 animate-fadeIn">
            <section className={`rounded-2xl border p-6 text-center ${panelClass} space-y-4`}>
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/10 text-rose-500 ring-4 ring-rose-500/5">
                <Heart size={36} className="animate-pulse" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">{result.title}</h2>
                <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">
                  {rashi1.emoji} {rashi1.label} ({ELEMENT_HI[RASHI_ELEMENT[partner1 as RashiKey]]})
                  {"  ·  "}
                  {rashi2.emoji} {rashi2.label} ({ELEMENT_HI[RASHI_ELEMENT[partner2 as RashiKey]]})
                </p>
              </div>
              <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                {result.text}
              </p>
              <p className="text-xs leading-6 text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-white/10 pt-4">
                यह सिर्फ राशि के आधार पर एक सामान्य संकेत है, अष्टकूट (36 गुण) मिलान नहीं।
                असली मिलान के लिए दोनों की पूरी जन्मकुंडली देखी जाती है — और कोई भी
                मिलान शादी का फैसला नहीं होता, सिर्फ एक मार्गदर्शन है।
              </p>
            </section>

            {/* Next step — real Matching tool + chat, no fear, no WhatsApp link */}
            <section className="rounded-2xl border-2 border-orange-500 bg-gradient-to-r from-orange-600 to-amber-600 p-6 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 opacity-10">
                <Sparkles size={160} />
              </div>

              <h3 className="text-xl font-black leading-tight">
                पूरी कुंडली से असली मिलान जानना है?
              </h3>

              <p className="mt-2 text-xs text-orange-100 leading-5">
                राशि का मेल सिर्फ पहला कदम है। दोनों की जन्मकुंडली से गुण-मिलान,
                नाड़ी और मांगलिक योग की सही जानकारी मिलती है — और उसके बाद
                ज्योतिषी से दिल से बात करके ही सही फैसला लें।
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/matching"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-center text-sm font-black text-orange-700 shadow-md transition hover:bg-orange-50"
                >
                  💛 पूरी कुंडली से मिलान करें
                </Link>
                <Link
                  href="/chat/gita"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/70 px-4 py-3.5 text-center text-sm font-black text-white transition hover:bg-white/10"
                >
                  💬 ज्योतिषी से बात करें — पहली चैट FREE
                </Link>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Bottom Navigation (same as Daily / Remedies) */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t py-2.5 backdrop-blur ${isDark ? "border-slate-800 bg-[#0A0F19]/95 text-slate-400" : "border-amber-100 bg-white/95 text-gray-500"}`}>
        <Link href="/" className="flex flex-col items-center gap-0.5 px-3 hover:text-[#ff6b00]">
          <Home size={18} /><span className="text-[9.5px] font-bold">होम</span>
        </Link>
        <Link href="/chat" className="flex flex-col items-center gap-0.5 px-3 hover:text-[#ff6b00]">
          <MessageCircle size={18} /><span className="text-[9.5px] font-bold">चैट</span>
        </Link>
        <Link href="/daily" className="flex flex-col items-center gap-0.5 px-3 hover:text-[#ff6b00]">
          <Sun size={18} /><span className="text-[9.5px] font-bold">राशिफल</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center gap-0.5 px-3 hover:text-[#ff6b00]">
          <User size={18} /><span className="text-[9.5px] font-bold">प्रोफाइल</span>
        </Link>
      </nav>
    </main>
  );
}
