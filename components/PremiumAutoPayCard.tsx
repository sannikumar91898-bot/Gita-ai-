// components/PremiumAutoPayCard.tsx — GitaTalk Premium ₹499/month
// AutoPay card (SANNI decision 2026-12-05: Premium MONTHLY hai —
// ₹499/month FINAL. ₹49/week AB NAHI.)
//
// Wallet page par ALAG section hai — recharge packs (₹11/21/51/101/
// 121/151), Auto Recharge aur Guru Dakshina ko chheda nahi gaya.
// Copy Part E ka final draft hai (E.5 Hindi + E.6 English):
// protsahan wala tone, himmat/ummeed wala — NO dar, NO forced
// payment, NO false accuracy claims, NO exact-date promises,
// NO scarcity/urgency, NO dark patterns.
// Cancel/fail/refund saaf likha hai — cancel batana bharosa hai,
// dabav nahi (RBI §4: user ko pehle se pata ho mandate kaise roka
// jayega).
//
// Collapsible design (E.8): closed by default, price ₹499/month
// bade aksharon me upar hamesha dikhta hai, ek tap me khulta hai,
// 6 sections E.4 ke order me (pehle darr door karo, phir fayda,
// phir bharosa). Har visit par closed hi khulta hai.
//
// Copy Hindi + English me hai (plan ka draft); baaki 7 locales ki
// translation abhi baki hai — bina translate kiye mix nahi dikhana,
// isliye un locales me English dikhta hai (wahi fallback jo wallet
// page bhi use karta hai). PR body me flag hai.
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Check,
  Star,
  Loader2,
  ShieldCheck,
  Crown,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type PremiumStatus = {
  planConfigured: boolean;
  priceRupees: number;
  hasSubscription: boolean;
  status: string | null;
  subscriptionId: string | null;
  shortUrl: string | null;
  currentPeriodEnd: string | null;
  cancelAtCycleEnd: boolean;
  premiumUntil: string | null;
  isPremiumActive: boolean;
};

const COPY: Record<string, {
  title: string;
  perMonth: string;
  tagline: string;
  intro: string;
  openLabel: string;
  closeLabel: string;
  s1Title: string;
  s1Lines: string[];
  s2Title: string;
  s2HighlightsTitle: string;
  s2Highlights: string[];
  s2FreeTitle: string;
  s2Free: string[];
  s2Etc: string;
  s3Title: string;
  s3Rows: { who: string; what: string; why: string }[];
  s4Title: string;
  s4Lines: string[];
  s5Title: string;
  s5Lines: string[];
  s6Title: string;
  s6Lines: string[];
  freeLine: string;
  mathLine: string;
  cta: string;
  ctaStarting: string;
  loginToStart: string;
  login: string;
  comingSoon: string;
  activeTitle: string;
  activeTill: string;
  cancelWillEnd: string;
  cancelBtn: string;
  cancelConfirmTitle: string;
  cancelConfirmYes: string;
  cancelKeep: string;
  cancelling: string;
  cancelDone: string;
  cancelFail: string;
  startFail: string;
  bankCancelNote: string;
  cancelSmallLine: string;
}> = {
  hi: {
    title: "GitaTalk Premium",
    perMonth: "₹499/month (AutoPay)",
    tagline: "Ek baar lagao, poora mahina aaram se — rukna nahi padega.",
    intro:
      "Aapke sawal kabhi bhi aa sakte hain — raat ko, subah ko, kisi bhi waqt. Premium me aapko beech me rukna nahi padega. Balance khatm hone par chat ya Kundli atakegi nahi — aapka kaam chalta rahega.",
    openLabel: "Premium AutoPay — ek baar lagao, poora mahina aaram se",
    closeLabel: "Band karein",
    s1Title: "Rukna nahi padega",
    s1Lines: [
      "Beech me rukna nahi padega — balance khatm hone par chat ya Kundli beech me nahi rukegi.",
      "Har baar recharge ki tension nahi — ek baar OTP se approve karo, uske baad har mahina ₹499 apne aap kat jata hai.",
    ],
    s2Title: "1 month me kya milega",
    s2HighlightsTitle: "★ HIGHLIGHT — Premium me UNLIMITED:",
    s2Highlights: [
      "Kundli — unlimited, poora 1 mahina",
      "Kundli Matching — unlimited, poora 1 mahina",
      "Palmistry (Hastrekha) — unlimited scans, poora 1 mahina",
      "Face Reading — unlimited scans, poora 1 mahina",
      "AI Astrologer Chat — unlimited messages, wallet se ₹2 nahi katega, poora 1 mahina",
    ],
    s2FreeTitle: "✓ Sabke liye FREE — Premium ke bina bhi milta hai:",
    s2Free: [
      "Daily Rashifal — roz ka rashifal, bina login, free",
      "Panchang — roz ka panchang, free",
      "Remedies / Gemstone (Ratna) — upay aur ratna ki jaankari, free",
    ],
    s2Etc: "ETC — GitaTalk ke baaki tools aur pages bhi aapko milte rahenge.",
    s3Title: "Aapke liye kya sahi hai?",
    s3Rows: [
      {
        who: "Roz aate ho — roz chat, roz Kundli / Matching / Palmistry / Face Reading",
        what: "₹499/month Premium",
        why: "Ek mahine me 250 se zyada paid uses ho jate hain to ₹499 sasta padta hai. Aur sabse bada fayda: beech me rukna nahi.",
      },
      {
        who: "Kabhi-kabhi aate ho — hafte me 1–2 baar, ya mahine me kuch baar",
        what: "Wallet packs (₹11 se shuru)",
        why: "Aapke uses kam hain, ₹2 per use hi sasta padega. Premium lena aapke liye fayda nahi dega — isliye hum aapko Premium lene ko nahi kahenge.",
      },
      {
        who: "Pehli baar aaye ho",
        what: "Pehle FREE try karo",
        why: "Pehli Chat FREE, har tool ke pehle 2 uses FREE. Aaram se dekh lo, phir apne man se faisla karo.",
      },
    ],
    s4Title: "Kitna aur kab katega?",
    s4Lines: [
      "Pehli baar ₹499 tab katega jab aap mandate ko OTP se approve karenge.",
      "Uske baad har mahina same date par ₹499 katega. ₹499 fixed hai.",
      "Har debit se kam se kam 24 ghante pehle aapko SMS/email/UPI app par notification milegi — kitna katega, kab katega, kis liye katega.",
      "Debit ke baad bhi notification milegi.",
    ],
    s5Title: "Cancel / fail / refund",
    s5Lines: [
      "Aap jab chahein, apne GitaTalk account se 1 tap me cancel kar sakte hain, ya apne bank/UPI app se mandate band kar sakte hain.",
      "Cancel karne par Premium us mahine ke end tak chalega, uske baad band ho jayega. Cancel ki hui subscription dobara start nahi hoti — dobara chahiye to naya subscription lena hoga.",
      "Mandate me koi badlav karna ho to dobara OTP lagega.",
      "Agar payment fail ho jaye to Razorpay dobara try karta hai. Agar phir bhi fail ho, to subscription ruk (hold) jati hai aur Premium band ho jata hai. Payment successful hote hi dobara chalu ho sakta hai.",
      "Refund automatic nahi hota — refund ke liye humein Support par likhna hoga, refund Razorpay se manual kiya jata hai.",
    ],
    s6Title: "Wallet se farak",
    s6Lines: [
      "Ye AutoPay sirf aapke liye hai — har customer ka apna alag mandate aur apna alag ₹499 plan hota hai.",
      "Wallet recharge (₹11/21/51/101/121/151) isse alag hai — wallet AutoPay aur Premium AutoPay ke paise alag-alag hain. Jo aapko suit kare, wahi chuniye.",
      "Gurudakshina isme kabhi nahi kat-ti — woh hamesha aap khud, apne haath se, ek baar dete hain.",
    ],
    freeLine: "Pehli Chat FREE — aur har tool ke pehle 2 uses FREE.",
    mathLine:
      "Ek chhota hisaab (example, wada nahi): Bina Premium, har paid use ₹2 hai. ₹499 / ₹2 = lagbhag 249 paid uses. Jo user 1 month me 250 se zyada paid uses karta hai, uske liye Premium sasta padta hai; kam use karne wale ko wallet packs (₹11 se shuru) saste padenge.",
    cta: "Premium Shuru Karo — ₹499/mahina (UPI AutoPay)",
    ctaStarting: "Shuru ho raha hai...",
    loginToStart: "Premium shuru karne ke liye login karein.",
    login: "Login karein",
    comingSoon: "Premium jald aa raha hai — plan abhi set ho raha hai.",
    activeTitle: "Premium chalu hai",
    activeTill: "Premium {date} tak chalega.",
    cancelWillEnd: "Cancel ho gaya hai — Premium {date} tak chalega, uske baad band ho jayega.",
    cancelBtn: "Premium band karo",
    cancelConfirmTitle: "Premium cancel karein?",
    cancelConfirmYes: "Haan, cancel karein",
    cancelKeep: "Rehne dein",
    cancelling: "Cancel ho raha hai...",
    cancelDone: "Cancel ho gaya — Premium paid period ke end tak chalega.",
    cancelFail: "Cancel nahi ho paya — thodi der baad try karein.",
    startFail: "Shuru nahi ho paya — thodi der baad try karein.",
    bankCancelNote: "Band karna ho to yahi se, ya jis UPI app se payment kiya tha wahan se bhi band kar sakte ho.",
    cancelSmallLine: "Kabhi bhi band kar sakte ho — yahi se ya apne UPI app se, ek tap me.",
  },
  en: {
    title: "GitaTalk Premium",
    perMonth: "₹499/month (AutoPay)",
    tagline: "Set it once, use it all month — without stopping in the middle.",
    intro:
      "Your questions can come anytime — at night, in the morning, whenever. With Premium, you never have to stop in the middle. If your balance runs out, your chat or Kundli will not get stuck — your work keeps going.",
    openLabel: "Premium AutoPay — set it once, use it all month",
    closeLabel: "Close",
    s1Title: "No stopping in the middle",
    s1Lines: [
      "No stopping in the middle — your chat or Kundli will not stop because your balance ran out.",
      "No recharge tension every time — approve once with OTP, and ₹499 is debited automatically every month.",
    ],
    s2Title: "What you get in 1 month",
    s2HighlightsTitle: "★ HIGHLIGHTS — UNLIMITED with Premium:",
    s2Highlights: [
      "Kundli — unlimited, for the full 1 month",
      "Kundli Matching — unlimited, for the full 1 month",
      "Palmistry — unlimited scans, for the full 1 month",
      "Face Reading — unlimited scans, for the full 1 month",
      "AI Astrologer Chat — unlimited messages, no ₹2 per message from your wallet, for the full 1 month",
    ],
    s2FreeTitle: "✓ FREE for everyone — you get these even without Premium:",
    s2Free: [
      "Daily Rashifal — daily horoscope, no login, free",
      "Panchang — daily panchang, free",
      "Remedies / Gemstones — remedies and gemstone information, free",
    ],
    s2Etc: "ETC — you will keep getting GitaTalk's other tools and pages as well.",
    s3Title: "What suits you?",
    s3Rows: [
      {
        who: "You come every day — daily chat, Kundli / Matching / Palmistry / Face Reading",
        what: "₹499/month Premium",
        why: "If you cross 250 paid uses in a month, ₹499 works out cheaper. And the biggest benefit: no stopping in the middle.",
      },
      {
        who: "You come sometimes — once or twice a week, or a few times a month",
        what: "Wallet packs (starting at ₹11)",
        why: "You use less, so ₹2 per use works out cheaper for you. Premium would not benefit you — so we will not push you to take Premium.",
      },
      {
        who: "You are here for the first time",
        what: "Try FREE first",
        why: "First Chat FREE, and the first 2 uses of every tool FREE. Try it calmly first, then decide on your own.",
      },
    ],
    s4Title: "How much, and when?",
    s4Lines: [
      "The first ₹499 is charged when you approve the mandate with OTP.",
      "After that, ₹499 is charged every month on the same date. ₹499 is fixed.",
      "At least 24 hours before every debit, you will get a notification (SMS/email/UPI app) — how much, when, and why.",
      "You will also get a notification after every debit.",
    ],
    s5Title: "Cancel / failed payment / refund",
    s5Lines: [
      "You can cancel anytime in 1 tap from your GitaTalk account, or stop the mandate from your bank/UPI app.",
      "After cancelling, Premium works till the end of the paid month, then stops. A cancelled subscription cannot be restarted — to start again, take a new subscription.",
      "Any change to the mandate needs OTP again.",
      "If a payment fails, Razorpay retries the payment. If it still fails, the subscription is put on hold and Premium stops. It can resume once a payment succeeds.",
      "Refunds are not automatic — write to Support; refunds are processed manually through Razorpay.",
    ],
    s6Title: "How it differs from wallet",
    s6Lines: [
      "This AutoPay is only for you — every customer has their own separate mandate and their own ₹499 plan.",
      "Wallet recharge (₹11/21/51/101/121/151) is separate — wallet AutoPay and Premium AutoPay are charged separately. Choose whichever suits you.",
      "Gurudakshina is never auto-debited — you always give it yourself, manually, once.",
    ],
    freeLine: "First Chat FREE — and the first 2 uses of every tool FREE.",
    mathLine:
      "A small calculation (example, not a promise): Without Premium, every paid use is ₹2. ₹499 ÷ ₹2 = about 249 paid uses. If you use more than 250 paid uses in a month, Premium works out cheaper for you; if you use less, wallet packs (starting at ₹11) work out cheaper.",
    cta: "Start Premium — ₹499/month (UPI AutoPay)",
    ctaStarting: "Starting...",
    loginToStart: "Login to start Premium.",
    login: "Login",
    comingSoon: "Premium is coming soon — the plan is being set up.",
    activeTitle: "Premium is on",
    activeTill: "Premium works till {date}.",
    cancelWillEnd: "Cancelled — Premium works till {date}, then stops.",
    cancelBtn: "Stop Premium",
    cancelConfirmTitle: "Cancel Premium?",
    cancelConfirmYes: "Yes, cancel it",
    cancelKeep: "Keep Premium",
    cancelling: "Cancelling...",
    cancelDone: "Cancelled — Premium works till the end of the paid period.",
    cancelFail: "Could not cancel — please try again later.",
    startFail: "Could not start — please try again later.",
    bankCancelNote: "To stop, use this page or the UPI app you paid with.",
    cancelSmallLine: "Stop anytime — from here or your UPI app, in one tap.",
  },
};

function formatDate(iso: string | null): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export default function PremiumAutoPayCard({
  lang,
  isDark,
  isLoggedIn,
}: {
  lang: string;
  isDark: boolean;
  isLoggedIn: boolean;
}) {
  // Hindi + English draft taiyaar hai; baaki locales me English
  // fallback (wallet page wala pattern).
  const t = COPY[lang] || (lang === "hinglish" ? COPY.hi : COPY.en);

  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<PremiumStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [starting, setStarting] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch("/api/premium/subscription", {
        cache: "no-store",
      });
      if (res.ok) setStatus(await res.json());
    } catch {
      // Status na mile to card phir bhi dikhega — CTA kaam karega.
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) void fetchStatus();
  }, [isLoggedIn, fetchStatus]);

  const startPremium = async () => {
    trackEvent("premium_click");
    setMsg("");
    setStarting(true);
    try {
      const res = await fetch("/api/premium/subscription", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        // Plan configure nahi hua (503) — user ko saaf batao, aur
        // kuch mat karo. Koi mandate nahi bana, koi paisa nahi kata.
        setMsg(t.comingSoon);
        return;
      }
      // Razorpay auth URL — user wahan OTP se mandate authorize
      // karta hai, tabhi pehla ₹499 katega. Bina OTP ke kuch nahi.
      if (data.shortUrl) {
        window.location.href = data.shortUrl as string;
        return;
      }
      setMsg(t.startFail);
    } catch {
      setMsg(t.startFail);
    } finally {
      setStarting(false);
    }
  };

  const cancelPremium = async () => {
    setMsg("");
    setCancelling(true);
    try {
      const res = await fetch("/api/premium/subscription/cancel", {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(t.cancelFail);
        return;
      }
      setShowCancelConfirm(false);
      setMsg(t.cancelDone);
      // Status refresh — UI me "cancel ho gaya, period end tak
      // chalega" dikhe.
      setStatus((prev) =>
        prev
          ? {
              ...prev,
              cancelAtCycleEnd: true,
              currentPeriodEnd:
                (data.currentPeriodEnd as string | null) ??
                prev.currentPeriodEnd,
            }
          : prev
      );
    } catch {
      setMsg(t.cancelFail);
    } finally {
      setCancelling(false);
    }
  };

  // Asal Premium switch users.premiumUntil hai (API isPremiumActive).
  // Sirf subscription row ban jana (created/pending/halted, bina
  // payment) Premium ON nahi hai — pehle UI wahi galti se
  // "Premium is on" dikha raha tha jabki paisa kata hi nahi tha.
  const hasActiveSub = status?.isPremiumActive === true;
  const periodEnd = status?.currentPeriodEnd ?? status?.premiumUntil;

  return (
    <section
      id="premium-autopay"
      className={`rounded-2xl border-2 p-5 space-y-3 ${
        isDark
          ? "border-[#ff6b00]/50 bg-[#151E2E]"
          : "border-orange-200 bg-white shadow-lg"
      }`}
    >
      {/* Price hamesha bada dikhe — collapsible ke andar chhupa nahi. */}
      <div className="flex items-start gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isDark ? "bg-[#ff6b00]/20 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]"
          }`}
        >
          <Crown size={20} />
        </span>
        <div className="min-w-0">
          <h2
            className={`text-base font-black ${
              isDark ? "text-slate-100" : "text-gray-900"
            }`}
          >
            {t.title}
          </h2>
          <p className="mt-0.5 text-3xl font-black leading-none text-[#ff6b00]">
            ₹499
            <span className="ml-1 text-sm font-bold text-[#ff8a00]">
              /month
            </span>
          </p>
          <p
            className={`mt-1.5 text-xs font-semibold leading-relaxed ${
              isDark ? "text-slate-400" : "text-gray-500"
            }`}
          >
            {t.tagline}
          </p>
        </div>
      </div>

      <p
        className={`text-[13px] leading-relaxed ${
          isDark ? "text-slate-300" : "text-gray-700"
        }`}
      >
        {t.intro}
      </p>

      {/* CTA / status — payment option sabse pehle, bada aur saaf. */}
      {!isLoggedIn ? (
        <div className="space-y-2 pt-1">
          <p
            className={`text-xs font-semibold ${
              isDark ? "text-slate-400" : "text-gray-500"
            }`}
          >
            {t.loginToStart}
          </p>
          <Link
            href={`/${lang}/login`}
            className="block w-full rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-3.5 text-center text-sm font-black text-white shadow-md transition-all active:scale-95"
          >
            {t.login}
          </Link>
        </div>
      ) : statusLoading ? (
        <p
          className={`flex items-center justify-center gap-2 py-2 text-sm ${
            isDark ? "text-slate-400" : "text-gray-500"
          }`}
        >
          <Loader2 size={16} className="animate-spin" /> Loading...
        </p>
      ) : hasActiveSub && status ? (
        <div className="space-y-2 pt-1">
          <p
            className={`rounded-xl border px-3 py-2.5 text-[13px] font-bold leading-relaxed ${
              isDark
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-emerald-300 bg-emerald-50 text-emerald-700"
            }`}
          >
            {t.activeTitle}
            {periodEnd ? ` — ${t.activeTill.replace("{date}", formatDate(periodEnd))}` : ""}
          </p>
          {status.cancelAtCycleEnd ? (
            <p
              className={`text-xs font-semibold leading-relaxed ${
                isDark ? "text-slate-400" : "text-gray-500"
              }`}
            >
              {periodEnd
                ? t.cancelWillEnd.replace("{date}", formatDate(periodEnd))
                : t.cancelDone}
            </p>
          ) : showCancelConfirm ? (
            <div
              className={`rounded-xl border-2 p-3.5 space-y-2.5 ${
                isDark ? "border-rose-500/50 bg-rose-500/10" : "border-rose-300 bg-rose-50"
              }`}
            >
              <p
                className={`text-sm font-black ${
                  isDark ? "text-rose-200" : "text-rose-700"
                }`}
              >
                {t.cancelConfirmTitle}
              </p>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? "text-slate-300" : "text-gray-600"
                }`}
              >
                {t.bankCancelNote}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={cancelPremium}
                  disabled={cancelling}
                  className="flex-1 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-black text-white transition-all active:scale-95 disabled:opacity-60"
                >
                  {cancelling ? t.cancelling : t.cancelConfirmYes}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCancelConfirm(false)}
                  disabled={cancelling}
                  className={`rounded-xl border-2 px-4 py-2.5 text-sm font-black transition-all disabled:opacity-60 ${
                    isDark
                      ? "border-slate-600 text-slate-200"
                      : "border-gray-300 text-gray-700"
                  }`}
                >
                  {t.cancelKeep}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 text-center">
              <button
                type="button"
                onClick={() => setShowCancelConfirm(true)}
                className={`text-[11px] underline underline-offset-2 transition-all ${
                  isDark
                    ? "border-slate-600 text-slate-300 hover:border-slate-500"
                    : "border-gray-300 text-gray-500 hover:border-gray-400"
                }`}
              >
                {t.cancelBtn}
              </button>
              <p
                className={`text-[11px] leading-relaxed ${
                  isDark ? "text-slate-400" : "text-gray-500"
                }`}
              >
                {t.bankCancelNote}
              </p>
            </div>
          )}
          {msg && (
            <p
              className={`text-xs font-semibold ${
                isDark ? "text-slate-300" : "text-gray-600"
              }`}
            >
              {msg}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-2 pt-1">
          {status && !status.planConfigured && (
            <p
              className={`rounded-xl border px-3 py-2 text-[12px] font-bold leading-relaxed ${
                isDark
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {t.comingSoon}
            </p>
          )}
          <button
            type="button"
            onClick={startPremium}
            disabled={starting || (status !== null && !status.planConfigured)}
            className="w-full rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-4 text-base font-black text-white shadow-md transition-all active:scale-95 disabled:opacity-60"
          >
            {starting ? (
              <span className="inline-flex items-center justify-center gap-2">
                <Loader2 size={18} className="animate-spin" />
                {t.ctaStarting}
              </span>
            ) : (
              t.cta
            )}
          </button>
          <p
            className={`text-center text-[11px] leading-relaxed ${
              isDark ? "text-slate-400" : "text-gray-500"
            }`}
          >
            {t.cancelSmallLine}
          </p>
          {msg && (
            <p
              className={`text-xs font-semibold ${
                isDark ? "text-slate-300" : "text-gray-600"
              }`}
            >
              {msg}
            </p>
          )}
        </div>
      )}
      {/* Collapsible — closed by default (jagah bachegi). */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="premium-autopay-details"
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-[13px] font-bold transition-colors ${
          isDark
            ? "border-slate-700 bg-[#0B0F19] text-slate-200 hover:border-slate-600"
            : "border-orange-200 bg-orange-50 text-gray-800 hover:border-orange-300"
        }`}
      >
        <span>{open ? t.closeLabel : t.openLabel}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#ff6b00] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div id="premium-autopay-details" className="space-y-4 pt-1">
          {/* 1 — Rukna nahi padega (darr door, sabse pehle) */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s1Title}
            </h3>
            <ul className="mt-1.5 space-y-1">
              {t.s1Lines.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2 — 1 month me kya milega (A to Z list) */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s2Title}
            </h3>
            <p
              className={`mt-1.5 text-[13px] font-bold ${
                isDark ? "text-slate-200" : "text-gray-800"
              }`}
            >
              {t.s2HighlightsTitle}
            </p>
            <ul className="mt-1 space-y-1">
              {t.s2Highlights.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  <Star size={14} className="mt-0.5 shrink-0 fill-[#ff8a00] text-[#ff8a00]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p
              className={`mt-2.5 text-[13px] font-bold ${
                isDark ? "text-slate-200" : "text-gray-800"
              }`}
            >
              {t.s2FreeTitle}
            </p>
            <ul className="mt-1 space-y-1">
              {t.s2Free.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-400" : "text-gray-600"
                  }`}
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                isDark ? "text-slate-400" : "text-gray-500"
              }`}
            >
              {t.s2Etc}
            </p>
          </div>

          {/* 3 — Aapke liye kya sahi hai? */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s3Title}
            </h3>
            <div className="mt-1.5 space-y-2">
              {t.s3Rows.map((row) => (
                <div
                  key={row.what}
                  className={`rounded-xl border px-3 py-2.5 ${
                    isDark ? "border-slate-700" : "border-orange-100"
                  }`}
                >
                  <p
                    className={`text-[13px] font-bold ${
                      isDark ? "text-slate-200" : "text-gray-800"
                    }`}
                  >
                    {row.who} → {row.what}
                  </p>
                  <p
                    className={`mt-0.5 text-xs leading-relaxed ${
                      isDark ? "text-slate-400" : "text-gray-500"
                    }`}
                  >
                    {row.why}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 — Kitna aur kab katega */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s4Title}
            </h3>
            <ul className="mt-1.5 space-y-1">
              {t.s4Lines.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#ff6b00]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 5 — Cancel / fail / refund */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s5Title}
            </h3>
            <ul className="mt-1.5 space-y-1">
              {t.s5Lines.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 6 — Wallet se farak */}
          <div>
            <h3
              className={`text-sm font-black ${
                isDark ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {t.s6Title}
            </h3>
            <ul className="mt-1.5 space-y-1">
              {t.s6Lines.map((line) => (
                <li
                  key={line}
                  className={`flex gap-2 text-[13px] leading-relaxed ${
                    isDark ? "text-slate-300" : "text-gray-700"
                  }`}
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <p
            className={`text-[13px] font-bold ${
              isDark ? "text-slate-200" : "text-gray-800"
            }`}
          >
            {t.freeLine}
          </p>
          <p
            className={`text-xs leading-relaxed ${
              isDark ? "text-slate-400" : "text-gray-500"
            }`}
          >
            {t.mathLine}
          </p>
        </div>
      )}

    </section>
  );
}
