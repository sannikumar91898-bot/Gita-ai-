"use client";

import React from 'react';
import Link from "next/link";
import { ArrowLeft, Briefcase, Home, MessageCircle, Sparkles, Sun } from "lucide-react";
import { useApp } from "../Providers";

const careerTips = [
  {
    title: "अपनी मज़बूती पहचानें",
    description: "आप किस काम में सबसे अच्छे हैं, यह लिखकर देखें। करियर की सही दिशा अक्सर अपनी असली ताकत से ही मिलती है।",
  },
  {
    title: "छोटे कदम, रोज़",
    description: "बड़ा बदलाव एक दिन में नहीं होता। रोज़ थोड़ा-थोड़ा सीखना और अभ्यास करना ही लंबे समय में बड़ा फर्क लाता है।",
  },
  {
    title: "धैर्य रखें",
    description: "नौकरी या व्यवसाय में रुकावट आना सामान्य है। जल्दबाज़ी में फैसला लेने से पहले शांति से सोचें और सलाह लें।",
  },
  {
    title: "सीखते रहें",
    description: "अपने क्षेत्र में नया सीखते रहना ही आगे बढ़ने का सबसे भरोसेमंद तरीका है — एक नई स्किल, एक नया कोर्स, एक नया अनुभव।",
  },
];

export default function CareerPage() {
  const { theme } = useApp();
  const isDark = theme === "dark";

  // Theme — same tokens as the rest of the site (dark #0A0F19 / #151d2c,
  // light #FEF8EF / white, orange #ff6b00). Before this the page was
  // hardcoded purple (#0f081d, purple/amber), so it looked like a
  // different app from the homepage.
  const pageClass = isDark ? "bg-[#0A0F19] text-white" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151d2c]" : "border-orange-100 bg-white shadow-sm";
  const tileClass = isDark ? "bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/25" : "bg-orange-100 text-orange-600 ring-1 ring-orange-200";
  const muted = isDark ? "text-slate-400" : "text-gray-500";
  const body = isDark ? "text-slate-300" : "text-gray-600";
  const backClass = isDark ? "text-orange-400 hover:bg-orange-500/10" : "text-orange-600 hover:bg-orange-100";
  const noteClass = isDark ? "border-slate-800 bg-orange-500/5" : "border-orange-200 bg-orange-50";
  const footerBorder = isDark ? "border-slate-800" : "border-orange-100";
  const footerLink = isDark ? "text-slate-300 hover:text-orange-400" : "text-gray-700 hover:text-orange-600";
  const navClass = isDark ? "border-slate-800 bg-[#0A0F19]/95" : "border-orange-100 bg-white/95";
  const navLink = isDark ? "text-slate-400 hover:text-orange-400" : "text-gray-500 hover:text-orange-600";

  return (
    <main className={`min-h-screen ${pageClass} p-6 pb-28 flex flex-col items-center`}>
      <div className="w-full max-w-xl space-y-6">
        <header className="flex items-center gap-3">
          <Link href="/" aria-label="होम पेज पर वापस जाएँ" className={`rounded-xl p-2.5 transition ${backClass}`}>
            <ArrowLeft size={20} />
          </Link>
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tileClass}`}>
            <Briefcase size={23} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">🔮 करियर मार्गदर्शन</h1>
            <p className={`text-sm ${muted}`}>Career Guidance</p>
          </div>
        </header>

        {/* Intro — honest general guidance, no fake "calculation in progress",
            no claim of exact predictions */}
        <section className={`rounded-2xl border ${cardClass} p-5 sm:p-7 space-y-4`}>
          <div className={`flex items-center gap-2 ${isDark ? "text-orange-400" : "text-orange-600"}`}>
            <Sparkles size={19} />
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Gita AI · Career Guidance</p>
          </div>
          <h2 className="text-2xl leading-snug font-bold">
            सही करियर मेहनत, सीख और सही समय से बनता है
          </h2>
          <p className={`text-sm leading-7 ${body}`}>
            ज्योतिष आपको दिशा और सही समय के बारे में मार्गदर्शन दे सकता है,
            पर करियर आपकी मेहनत, स्किल और फैसलों से बनता है। नीचे कुछ सरल
            सुझाव हैं — अपनी स्थिति के हिसाब से अपनाएँ।
          </p>
          <Link
            href="/chat/gita"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-5 py-3 text-sm font-bold text-white transition hover:brightness-105"
          >
            <MessageCircle size={17} />
            करियर के बारे में ज्योतिषी से बात करें
          </Link>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold">रोज़मर्रा के लिए सुझाव</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {careerTips.map((tip) => (
              <article
                key={tip.title}
                className={`rounded-2xl border ${cardClass} p-5`}
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tileClass}`}>
                  <Briefcase size={21} />
                </div>
                <h3 className="mt-3 text-lg font-semibold">{tip.title}</h3>
                <p className={`mt-2 text-sm leading-6 ${body}`}>{tip.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Gentle note */}
        <section className={`rounded-xl border ${noteClass} p-5`}>
          <h2 className="font-semibold">एक ज़रूरी बात</h2>
          <p className={`mt-2 text-sm leading-6 ${body}`}>
            यह पेज सामान्य करियर मार्गदर्शन देता है, आपकी कुंडली की सटीक
            भविष्यवाणी नहीं। नौकरी बदलने या व्यवसाय शुरू करने जैसे बड़े फैसले
            अपनी आर्थिक स्थिति और परिवार से सलाह करके ही लें — और चाहें तो
            अपनी कुंडली के साथ ज्योतिषी से बात करें।
          </p>
        </section>

        <footer className={`border-t ${footerBorder} pt-5`}>
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-sm font-semibold transition ${footerLink}`}
          >
            <ArrowLeft size={16} />
            Gita AI होम पेज पर वापस जाएँ
          </Link>
        </footer>
      </div>

      {/* Bottom Navigation (same as Daily / Remedies) */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t ${navClass} py-2.5 backdrop-blur`}>
        <Link href="/" className={`flex flex-col items-center gap-0.5 px-3 ${navLink}`}>
          <Home size={18} /><span className="text-[9.5px] font-bold">होम</span>
        </Link>
        <Link href="/chat" className={`flex flex-col items-center gap-0.5 px-3 ${navLink}`}>
          <MessageCircle size={18} /><span className="text-[9.5px] font-bold">चैट</span>
        </Link>
        <Link href="/daily" className={`flex flex-col items-center gap-0.5 px-3 ${navLink}`}>
          <Sun size={18} /><span className="text-[9.5px] font-bold">राशिफल</span>
        </Link>
      </nav>
    </main>
  );
}
