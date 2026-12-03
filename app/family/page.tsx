import React from 'react';
import Link from "next/link";
import { ArrowLeft, Heart, Home, MessageCircle, Sun, Users, Sparkles } from "lucide-react";

const familyTips = [
  {
    title: "रोज़ बातचीत",
    description: "दिन में कुछ मिनट परिवार के साथ बैठकर हाल-चाल पूछें। छोटी-छोटी बातें ही रिश्तों को मज़बूत बनाती हैं।",
  },
  {
    title: "एक-दूसरे का सम्मान",
    description: "घर के हर सदस्य की राय को सुनें, चाहे वह छोटा हो या बड़ा। सम्मान से ही घर में शांति रहती है।",
  },
  {
    title: "साथ बिताया समय",
    description: "खाना साथ खाना, त्योहार साथ मनाना, या शाम को साथ टहलना — साथ बिताया समय ही परिवार की असली पूंजी है।",
  },
  {
    title: "धैर्य और माफ़ी",
    description: "घर में मतभेद होना सामान्य है। गुस्से में बोली बात से ज़्यादा मायने रखता है — धैर्य से सुनना और माफ़ करना।",
  },
];

export default function FamilyPage() {
  return (
    <main className="min-h-screen bg-[#0f081d] text-white p-6 pb-28 flex flex-col items-center">
      <div className="w-full max-w-xl space-y-6">
        <header className="flex items-center gap-3">
          <Link href="/" aria-label="होम पेज पर वापस जाएँ" className="rounded-xl p-2.5 text-purple-300 transition hover:bg-purple-500/10">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-amber-300 ring-1 ring-amber-400/25">
            <Users size={23} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">🏠 परिवार और घर</h1>
            <p className="text-sm text-purple-300/80">Family &amp; Home</p>
          </div>
        </header>

        {/* Intro — honest: general guidance, no fake "analysis in progress" */}
        <section className="rounded-2xl border border-amber-400/15 bg-purple-900/20 p-5 sm:p-7 space-y-4">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles size={19} />
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Gita AI · Family Harmony</p>
          </div>
          <h2 className="text-2xl leading-snug font-bold">
            घर की सुख-शांति छोटी आदतों से बनती है
          </h2>
          <p className="text-sm leading-7 text-purple-200/85">
            पारिवारिक जीवन में ग्रहों की स्थिति को अक्सर कारण माना जाता है,
            पर असली फर्क रोज़ की बातचीत, सम्मान और साथ बिताए समय से पड़ता है।
            नीचे कुछ सरल सुझाव हैं — अपनी ज़रूरत के हिसाब से अपनाएँ।
          </p>
          <Link
            href="/chat/gita"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-purple-950 transition hover:brightness-105"
          >
            <MessageCircle size={17} />
            परिवार के बारे में ज्योतिषी से बात करें
          </Link>
        </section>

        {/* Tips */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold">रोज़मर्रा के लिए सुझाव</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {familyTips.map((tip) => (
              <article
                key={tip.title}
                className="rounded-2xl border border-amber-400/10 bg-purple-900/20 p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15 text-amber-300 ring-1 ring-amber-400/20">
                  <Heart size={21} />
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
            यह पेज सामान्य पारिवारिक मार्गदर्शन देता है, किसी की कुंडली का
            विश्लेषण नहीं। अगर घर में कोई गंभीर मतभेद या परेशानी लंबे समय से
            चल रही है, तो परिवार के बड़ों या किसी योग्य सलाहकार से बात करना
            सबसे अच्छा रहता है।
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
