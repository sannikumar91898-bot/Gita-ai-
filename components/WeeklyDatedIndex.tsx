// components/WeeklyDatedIndex.tsx — Dated Weekly Rashifal 2026 index page:
// 2026 ke 52 hafton ki list, har hafte me 12 rashiyon ke links.
// /{lang}/weekly-dated — metadata app/[lang]/weekly-dated/page.tsx se aati hai.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  ZODIAC_SIGNS,
  signNameFor,
} from "@/lib/seo-index-data";
import {
  WEEKS,
  WEEKLY_DATED_FREE_LINE,
  WEEKLY_DATED_NAME,
  moonPhaseForWeek,
  moonPhaseNameFor,
  weekRangeLabel,
  currentWeek,
  type WeeklyContentLang,
} from "@/lib/weekly-dated";
import { LOCAL, isLocalLang, type LocalLang } from "@/lib/weekly-monthly-local";

function localIndexUi(lang: LocalLang) {
  const u = LOCAL[lang].uiWeekly;
  return {
    chooseWeek: u.chooseWeek, weekWord: u.week, read: u.chooseWeek,
    moonPhase: u.moonPhase, otherRashifal: u.otherRashifal, daily: u.daily,
    weekly: u.currentWeekly, monthly: u.monthly, thisWeek: u.thisWeek,
    kundliCta: u.kundliCta, kundliSub: u.kundliSub, chatCta: u.chatCta,
    chatSub: u.chatSub, disclaimerTitle: u.disclaimerTitle, disclaimer: u.disclaimer,
  };
}

const UI = {
  en: {
    chooseWeek: "Choose a week",
    weekWord: "Week",
    read: "Read",
    moonPhase: "Moon",
    otherRashifal: "Other rashifal",
    daily: "Daily Rashifal",
    weekly: "This week's Rashifal",
    monthly: "Monthly Rashifal",
    thisWeek: "This week's rashifal",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    chooseWeek: "हफ्ता चुनें",
    weekWord: "हफ्ता",
    read: "पढ़ें",
    moonPhase: "चंद्रमा",
    otherRashifal: "और राशिफल",
    daily: "दैनिक राशिफल",
    weekly: "इस हफ्ते का राशिफल",
    monthly: "मासिक राशिफल",
    thisWeek: "इस हफ्ते का राशिफल",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
  hinglish: {
    chooseWeek: "Hafta chunein", weekWord: "Hafta", read: "Padhein", moonPhase: "Chandra",
    otherRashifal: "Aur rashifal", daily: "Dainik Rashifal", weekly: "Is hafte ka Rashifal",
    monthly: "Masik Rashifal", thisWeek: "Is hafte ka rashifal",
    kundliCta: "Apni muft kundli banayein", kundliSub: "Lagna, grahon ki sthiti aur Vimshottari Dasha — muft.",
    chatCta: "Jyotishi se chat karein", chatSub: "Pehli chat FREE — koi per-minute charge nahi, 100% private.",
    disclaimerTitle: "Kripya dhyan dein",
    disclaimer: "Yeh aapki surya rashi par aadharit samanya margdarshan hai, aapke jeevan ki bhavishyavani nahi. Vyaktigat jaankari ke liye aapki poori kundli, surya rashi se zyada mayne rakhti hai.",
  },
  te: localIndexUi("te"), ta: localIndexUi("ta"), kn: localIndexUi("kn"),
  bn: localIndexUi("bn"), mr: localIndexUi("mr"), gu: localIndexUi("gu"),
  ml: localIndexUi("ml"),
} as const;

export default function WeeklyDatedIndex({ lang }: { lang: string }) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl: WeeklyContentLang = isLocalLang(lang) ? lang : lang === "hinglish" ? "hinglish" : lang === "hi" ? "hi" : "en";
  const nowWeek = currentWeek();
  const orderedWeeks = [...WEEKS].reverse();
  const t = UI[cl];
  const periodName = WEEKLY_DATED_NAME[cl];

  const card = isDark
    ? "border-slate-800 bg-[#151d2c]"
    : "border-orange-100 bg-white";
  const muted = isDark ? "text-slate-400" : "text-slate-500";
  const body = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <div className={`min-h-screen w-full pb-36 font-sans ${isDark ? "bg-[#070b14] text-slate-100" : "bg-[#FEF8EF] text-slate-900"}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pt-6">
        <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight">
          {periodName}
        </h1>
        <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
          {WEEKLY_DATED_FREE_LINE[cl]}
        </p>

        {nowWeek && (
          <section aria-label={t.thisWeek} className={`mt-6 rounded-2xl border-2 border-orange-300 p-4 ${card}`}>
            <h2 className="text-[18px] font-extrabold">{t.thisWeek} — {weekRangeLabel(nowWeek, lang)}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {ZODIAC_SIGNS.map((sign) => (
                <Link key={sign.slug} href={`/${lang}/weekly-dated/${nowWeek.slug}/${sign.slug}`} className="rounded-full border border-orange-200 px-3 py-1.5 text-[13px] font-bold text-[#ff6b00] hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]">{signNameFor(sign.slug, lang)}</Link>
              ))}
            </div>
          </section>
        )}
        <section aria-label={t.chooseWeek} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.chooseWeek}</h2>
          <div className="mt-3 grid gap-3">
            {orderedWeeks.map((week) => {
              const moon = moonPhaseForWeek(week);
              const moonName = moonPhaseNameFor(moon.key, lang);
              const label = weekRangeLabel(week, lang);
              return (
                <article key={week.slug} className={`rounded-2xl border p-4 ${card}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[16px] font-extrabold">
                      {t.weekWord} {week.weekNumber} — {label}
                    </h3>
                    <span className={`text-[13px] font-semibold ${muted}`}>
                      {t.moonPhase}: {moonName}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ZODIAC_SIGNS.map((sign) => (
                      <Link
                        key={sign.slug}
                        href={`/${lang}/weekly-dated/${week.slug}/${sign.slug}`}
                        className="rounded-full border border-orange-200 px-3 py-1.5 text-[13px] font-bold text-[#ff6b00] transition-colors hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]"
                      >
                        {signNameFor(sign.slug, lang)}
                      </Link>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-label={t.otherRashifal} className="mt-8">
          <h2 className="text-[20px] font-extrabold">{t.otherRashifal}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/${lang}/daily`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.daily}
            </Link>
            <Link href={`/${lang}/weekly`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.weekly}
            </Link>
            <Link href={`/${lang}/monthly`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.monthly}
            </Link>
          </div>
        </section>

        {/* Internal linking (daily sudhaar 2026-12-21): dated Rashifal
            index se core Kundli + Chat tak — period index (PR #166) par
            ye CTA tha, dated index pages par nahi tha. */}
        <section className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link href={`/${lang}/kundli`} className="rounded-2xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] p-5 text-white shadow-md transition-transform active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00]">
            <span className="block text-[16px] font-extrabold">{t.kundliCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.kundliSub}</span>
          </Link>
          <Link href={`/${lang}/chat`} className={`rounded-2xl border-2 border-[#ff6b00] p-5 text-[#ff6b00] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${isDark ? "bg-[#151d2c] hover:bg-[#1f2937]" : "bg-white hover:bg-orange-50"}`}>
            <span className="block text-[16px] font-extrabold">{t.chatCta}</span>
            <span className="mt-1 block text-[13px] opacity-90">{t.chatSub}</span>
          </Link>
        </section>

        <p className={`mt-8 rounded-xl px-4 py-3 text-[13px] leading-relaxed ${isDark ? "bg-slate-800/60 text-slate-300" : "bg-slate-100 text-slate-600"}`}>
          <strong>{t.disclaimerTitle}:</strong> {t.disclaimer}
        </p>
      </main>
      <SiteBottomNav active="daily" />
    </div>
  );
}
