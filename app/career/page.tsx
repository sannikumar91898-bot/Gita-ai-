import React from 'react';
import Link from "next/link";
import { ArrowLeft, Briefcase, Home, MessageCircle, Sparkles, Sun } from "lucide-react";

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
  return (
    <main className="min-h-screen bg-[#0f081d] text-white p-6 pb-28 flex flex-col items-center">
      <div className="w-full max-w-xl space-y-6">
        <header className="flex items-center gap-3">
          <Link href="/" aria-label="होम पेज पर वापस जाएँ" className="rounded-xl p-2.5 text-purple-300 transition hover:bg-purple-500/10">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-amber-300 ring-1 ring-amber-400/25">
            <Briefcase size={23} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">🔮 करियर मार्गदर्शन</h1>
            <p className="text-sm text-purple-300/80">Career Guidance</p>
          </div>
        </header>

        {/* Intro — honest general guidance, no fake "calculation in progress",
            no claim of exact predictions */}
        <section className="rounded-2xl border border-amber-400/15 bg-purple-900/20 p-5 sm:p-7 space-y-4">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles size={19} />
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Gita AI · Career Guidance</p>
          </div>
          <h2 className="text-2xl leading-snug font-bold">
            सही करियर मेहनत, सीख और सही समय से बनता है
          </h2>
          <p className="text-sm leading-7 text-purple-200/85">
            ज्योतिष आपको दिशा और सही समय के बारे में मार्गदर्शन दे सकता है,
            पर करियर आपकी मेहनत, स्किल और फैसलों से बनता है। नीचे कुछ सरल
            सुझाव हैं — अपनी स्थिति के हिसाब से अपनाएँ।
          </p>
          <Link
            href="/chat/gita"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-purple-950 transition hover:brightness-105"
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
                className="rounded-2xl border border-amber-400/10 bg-purple-900/20 p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-amber-300 ring-1 ring-amber-400/20">
                  <Briefcase size={21} />
                </div>
                <h3 className="mt-3 text-lg font-semibold">{tip.title}</h3>
                <p className="mt-2 text-sm leading-6 text-purple-200/80">{tip.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Gentle note */}
        <section className="rounded-xl border border-purple-400/20 bg-purple-500/5 p-5">
          <h2 className="font-semibold">एक ज़रूरी बात</h2>
          <p className="mt-2 text-sm leading-6 text-purple-200/80">
            यह पेज सामान्य करियर मार्गदर्शन देता है, आपकी कुंडली की सटीक
            भविष्यवाणी नहीं। नौकरी बदलने या व्यवसाय शुरू करने जैसे बड़े फैसले
            अपनी आर्थिक स्थिति और परिवार से सलाह करके ही लें — और चाहें तो
            अपनी कुंडली के साथ ज्योतिषी से बात करें।
          </p>
        </section>

        <footer className="border-t border-amber-400/10 pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 transition hover:text-amber-300"
          >
            <ArrowLeft size={16} />
            Gita AI होम पेज पर वापस जाएँ
          </Link>
        </footer>
      </div>

      {/* Bottom Navigation (same as Daily / Remedies) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-purple-500/20 bg-[#0f081d]/95 py-2.5 backdrop-blur">
        <Link href="/" className="flex flex-col items-center gap-0.5 px-3 text-purple-300 hover:text-amber-300">
          <Home size={18} /><span className="text-[9.5px] font-bold">होम</span>
        </Link>
        <Link href="/chat" className="flex flex-col items-center gap-0.5 px-3 text-purple-300 hover:text-amber-300">
          <MessageCircle size={18} /><span className="text-[9.5px] font-bold">चैट</span>
        </Link>
        <Link href="/daily" className="flex flex-col items-center gap-0.5 px-3 text-purple-300 hover:text-amber-300">
          <Sun size={18} /><span className="text-[9.5px] font-bold">राशिफल</span>
        </Link>
      </nav>
    </main>
  );
}
