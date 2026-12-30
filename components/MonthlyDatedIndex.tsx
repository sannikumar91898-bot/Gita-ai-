// components/MonthlyDatedIndex.tsx — Dated Monthly Rashifal index page:
// /{lang}/monthly-dated — 24 mahinon (Jan 2026 – Dec 2027) ki list,
// har mahine me 12 rashiyon ke chips + transit backdrop line.
"use client";

import Link from "next/link";
import { useApp } from "@/app/Providers";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";
import {
  ZODIAC_SIGNS,
  signNameFor,
  PLANET_NAMES,
} from "@/lib/seo-index-data";
import {
  MONTHS,
  MONTHLY_DATED_FREE_LINE,
  monthLabelFor,
  type MonthlyContentLang,
} from "@/lib/monthly-dated";
import { BACKDROP_SHORT_LOCAL, LOCAL, MONTHLY_INDEX_TITLE_LOCAL, isLocalLang, type LocalLang } from "@/lib/weekly-monthly-local";

function localIndexUi(lang: LocalLang) {
  const u = LOCAL[lang].uiMonthly;
  return {
    chooseMonth: u.chooseMonth, read: u.chooseMonth, otherRashifal: u.otherRashifal,
    daily: u.daily, weekly: u.weekly, monthly: u.monthly, love: u.love,
    finance: u.finance, kundliCta: u.kundliCta, kundliSub: u.kundliSub,
    chatCta: u.chatCta, chatSub: u.chatSub,
    disclaimerTitle: u.disclaimerTitle, disclaimer: u.disclaimer,
  };
}

const UI = {
  en: {
    chooseMonth: "Choose a month",
    read: "Read",
    otherRashifal: "Other rashifal",
    daily: "Daily Rashifal",
    weekly: "Weekly Rashifal",
    monthly: "Monthly Rashifal",
    love: "Love Rashifal",
    finance: "Finance Rashifal",
    kundliCta: "Make your free kundli",
    kundliSub: "Lagna, planet positions and Vimshottari Dasha — free.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    disclaimerTitle: "Please note",
    disclaimer:
      "This is general guidance based on your sun sign, not a prediction about your life. For a personal reading, your full kundli matters more than your sun sign.",
  },
  hi: {
    chooseMonth: "महीना चुनें",
    read: "पढ़ें",
    otherRashifal: "और राशिफल",
    daily: "दैनिक राशिफल",
    weekly: "साप्ताहिक राशिफल",
    monthly: "मासिक राशिफल",
    love: "प्रेम राशिफल",
    finance: "आर्थिक राशिफल",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    kundliSub: "लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — मुफ्त।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    disclaimerTitle: "कृपया ध्यान दें",
    disclaimer:
      "यह आपकी सूर्य राशि पर आधारित सामान्य मार्गदर्शन है, आपके जीवन की भविष्यवाणी नहीं। व्यक्तिगत जानकारी के लिए आपकी पूरी कुंडली, सूर्य राशि से ज़्यादा मायने रखती है।",
  },
  hinglish: {
    chooseMonth: "Mahina chunein", read: "Padhein", otherRashifal: "Aur rashifal",
    daily: "Roz ka Rashifal", weekly: "Hafte ka Rashifal", monthly: "Mahine ka Rashifal",
    love: "Prem Rashifal", finance: "Paisa Rashifal",
    kundliCta: "Apni FREE Kundli banayein",
    kundliSub: "Lagna, grahon ki sthiti aur Vimshottari Dasha — FREE.",
    chatCta: "Jyotishi se chat karein",
    chatSub: "Pehli chat FREE — koi per-minute charge nahi, 100% private.",
    disclaimerTitle: "Dhyaan dein",
    disclaimer: "Ye aapki surya rashi par aadharit aam margdarshan hai, aapke jeevan ki bhavishyavani nahi. Vyaktigat jaankari ke liye aapki poori kundli, surya rashi se zyada mayne rakhti hai.",
  },
  te: localIndexUi("te"), ta: localIndexUi("ta"), kn: localIndexUi("kn"),
  bn: localIndexUi("bn"), mr: localIndexUi("mr"), gu: localIndexUi("gu"),
  ml: localIndexUi("ml"),
} as const;

export default function MonthlyDatedIndex({ lang }: { lang: string }) {
  const { theme } = useApp();
  const isDark = theme === "dark";
  const cl: MonthlyContentLang | "hinglish" = isLocalLang(lang) ? lang : lang === "hinglish" ? "hinglish" : lang === "hi" ? "hi" : "en";
  const t = UI[cl];
  const jupiterName = PLANET_NAMES.Jupiter?.[lang] || "Jupiter";
  const saturnName = PLANET_NAMES.Saturn?.[lang] || "Saturn";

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
          {isLocalLang(lang) ? MONTHLY_INDEX_TITLE_LOCAL[lang] : cl === "hi" ? "महीने के अनुसार मासिक राशिफल" : cl === "hinglish" ? "Mahine ke hisab se Masik Rashifal" : "Monthly Horoscope by Month"}
        </h1>
        <p className={`mt-2 text-[16px] leading-relaxed ${body}`}>
          {MONTHLY_DATED_FREE_LINE[cl]}
        </p>

        <section aria-label={t.chooseMonth} className="mt-6">
          <h2 className="text-[20px] font-extrabold">{t.chooseMonth}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {MONTHS.map((month) => {
              const fmName = signNameFor(month.fullMoonSign, lang);
              const jupName = signNameFor(month.jupiterSign, lang);
              const satName = signNameFor(month.saturnSign, lang);
              const backdrop = isLocalLang(lang)
                ? BACKDROP_SHORT_LOCAL[lang]
                    .replaceAll("{fm}", fmName)
                    .replaceAll("{jupiter}", jupiterName)
                    .replaceAll("{jup}", jupName)
                    .replaceAll("{saturn}", saturnName)
                    .replaceAll("{sat}", satName)
                : cl === "hi"
                  ? `पूर्णिमा ${fmName} में · ${jupiterName} ${jupName} में · ${saturnName} ${satName} में`
                  : cl === "hinglish"
                    ? `Purnima ${fmName} me · ${jupiterName} ${jupName} me · ${saturnName} ${satName} me`
                    : `Full Moon in ${fmName} · ${jupiterName} in ${jupName} · ${saturnName} in ${satName}`;
              return (
                <div key={month.slug} className={`rounded-2xl border p-4 ${card}`}>
                  <Link
                    href={`/${lang}/monthly-dated/${month.slug}/aries`}
                    className="block text-[16px] font-extrabold hover:text-[#ff6b00] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]"
                  >
                    {monthLabelFor(month, lang)}
                  </Link>
                  <p className={`mt-0.5 text-[13px] ${muted}`}>{backdrop}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ZODIAC_SIGNS.map((sign) => (
                      <Link
                        key={sign.slug}
                        href={`/${lang}/monthly-dated/${month.slug}/${sign.slug}`}
                        className="rounded-full border border-orange-200 px-3 py-1 text-[13px] font-bold text-[#ff6b00] transition-colors hover:bg-orange-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00]"
                      >
                        {signNameFor(sign.slug, lang)}
                      </Link>
                    ))}
                  </div>
                </div>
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
            <Link href={`/${lang}/love`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.love}
            </Link>
            <Link href={`/${lang}/finance`} className={`rounded-full border px-4 py-2 text-[14px] font-bold transition-colors hover:border-orange-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${card}`}>
              {t.finance}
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
