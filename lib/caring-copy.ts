/**
 * Caring copy for the login → 2-free → paywall flow.
 *
 * House rule (from the live prompts — gemini.ts GITA_SYSTEM_PROMPT,
 * app/api/chat/route.ts, app/api/kundli/helpers.ts, palm prompt):
 * warm, empathetic, calm, listen first, simple language, no fear,
 * no pressure or guilt to buy. The paywall must feel like a
 * caring offer, never a threat or a countdown.
 *
 * Only hi / hinglish / en are written here — the clients already
 * fall back to English for the other 7 languages, so this matches
 * the existing behaviour. Do not invent copy in languages we
 * cannot verify.
 *
 * "What you get" lists are deliberately truthful — they only name
 * things the API actually returns (checked against the routes):
 *  - Kundli: chart is SAVED (charts table, GET returns it) and
 *    the client offers a PDF download. Interpretation + upay included.
 *  - Matching: score, doshas, strengths, practical advice,
 *    next muhurat/dasha. The result is NOT saved — never claim it is.
 *  - Palmistry: line readings, scores, mounts, free upay, mantra.
 *    NOT saved (the palm_readings table is not written by the route).
 *  - Face Reading: title, insight, hook + a chat prompt. NOT saved.
 */

import type { PaidToolId } from "./tool-pricing";

export type CaringLang = "hi" | "hinglish" | "en";

export function toCaringLang(lang: string | undefined | null): CaringLang {
  if (lang === "hi" || lang === "hinglish" || lang === "en") return lang;
  return "en";
}

/** Words/phrases that must NEVER appear in login/paywall copy. */
export const FORBIDDEN_PRESSURE_PHRASES = [
  "hurry",
  "last chance",
  "don't miss",
  "miss mat",
  "abhi nahi to",
  "der mat",
  "deri mat",
  "nuksaan",
  "nuksan",
  "damage",
  "scare",
  "dara",
  "darr",
  "fear",
  "shame",
  "sharm",
  "guilt",
] as const;

export interface PaywallCopy {
  /** Warm title shown when the 2 free generations are used up. */
  title: string;
  /** Caring sub-line. Never pressures, never guilts, no countdown. */
  sub: string;
  /** What the paid generation actually includes (truthful only). */
  whatYouGet: string[];
  /** Trust line: exact price, no hidden charges, secure payment. */
  trust: string;
}

const PAYWALL_COPY: Record<PaidToolId, Record<CaringLang, PaywallCopy>> = {
  kundli: {
    hi: {
      title: "Aapki 2 free Kundli poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — aapki pehle wali Kundli save hai, woh kahin nahi jayegi.",
      whatYouGet: [
        "Poori Kundli — Lagna, Chandra Rashi, Nakshatra aur Dasha",
        "Aapke liye likhi hui warm vyakhya, saral bhasha mein",
        "Ek simple, free upay — koi mehenga ratna ya puja nahi",
        "Kundli save rehti hai, PDF download kar sakte hain",
      ],
      trust: "Sirf ₹2 per Kundli • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    hinglish: {
      title: "Aapki 2 free Kundli poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — aapki pehle wali Kundli save hai, woh kahin nahi jayegi.",
      whatYouGet: [
        "Poori Kundli — Lagna, Moon Sign, Nakshatra aur Dasha",
        "Aapke liye likhi hui warm vyakhya, simple language mein",
        "Ek simple, free upay — koi mehenga ratna ya puja nahi",
        "Kundli save rehti hai, PDF download kar sakte hain",
      ],
      trust: "Sirf ₹2 per Kundli • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    en: {
      title: "Your 2 free Kundlis are complete",
      sub: "There is no rush at all. Whenever you feel like it, you can continue calmly — your earlier Kundli is saved and is not going anywhere.",
      whatYouGet: [
        "Full Kundli — Lagna, Moon Sign, Nakshatra and Dasha",
        "A warm interpretation written for you, in simple words",
        "One simple, free remedy — no expensive gem or puja",
        "Your Kundli stays saved, and you can download the PDF",
      ],
      trust: "Only ₹2 per Kundli • No hidden charges • Secure payment (Razorpay)",
    },
  },
  matching: {
    hi: {
      title: "Aapke 2 free milan poore ho gaye",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Poora milan score aur Guna Milan detail",
        "Manglik / Nadi / Bhakoot dosh ki saaf samajh",
        "Rishte ki taakat aur dhyan dene wali baatein",
        "Agla shubh muhurat aur dasha ki jankari",
      ],
      trust: "Sirf ₹2 per milan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    hinglish: {
      title: "Aapke 2 free milan poore ho gaye",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Poora milan score aur Guna Milan detail",
        "Manglik / Nadi / Bhakoot dosh ki saaf samajh",
        "Rishte ki taakat aur dhyan dene wali baatein",
        "Agla shubh muhurat aur dasha ki jankari",
      ],
      trust: "Sirf ₹2 per milan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    en: {
      title: "Your 2 free matchings are complete",
      sub: "There is no rush at all. Whenever you feel like it, you can continue calmly — we are right here, with you.",
      whatYouGet: [
        "Full matching score and Guna Milan detail",
        "A clear understanding of Manglik / Nadi / Bhakoot doshas",
        "Relationship strengths and things to gently watch",
        "Next auspicious muhurat and dasha information",
      ],
      trust: "Only ₹2 per matching • No hidden charges • Secure payment (Razorpay)",
    },
  },
  palmistry: {
    hi: {
      title: "Aapki 2 free hastrekha reading poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Jeevan, Mastishk, Hriday aur Bhagya rekha ki reading",
        "Career, pyaar, sehat aur bhagya ke score",
        "Guru aur Shukra parvat ki samajh",
        "Ek muft upay aur ek shubh mantra",
      ],
      trust: "Sirf ₹2 per scan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    hinglish: {
      title: "Aapki 2 free palm reading poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Life, Head, Heart aur Fate line ki reading",
        "Career, pyaar, sehat aur luck ke score",
        "Guru aur Shukra parvat ki samajh",
        "Ek muft upay aur ek shubh mantra",
      ],
      trust: "Sirf ₹2 per scan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    en: {
      title: "Your 2 free palm readings are complete",
      sub: "There is no rush at all. Whenever you feel like it, you can continue calmly — we are right here, with you.",
      whatYouGet: [
        "Life, Head, Heart and Fate line readings",
        "Career, love, health and luck scores",
        "Jupiter and Venus mount insights",
        "One free remedy and one auspicious mantra",
      ],
      trust: "Only ₹2 per scan • No hidden charges • Secure payment (Razorpay)",
    },
  },
  "face-reading": {
    hi: {
      title: "Aapki 2 free face reading poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Aapke chehre ke lakshanon ki saaf, warm vyakhya",
        "Aapke swabhav aur disha ki samajh",
        "Jyotishi se baat karne ke liye ek sawal",
      ],
      trust: "Sirf ₹2 per scan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    hinglish: {
      title: "Aapki 2 free face reading poori ho gayi",
      sub: "Koi jaldi nahi hai. Jab mann kare, aaram se aage badh sakte hain — hum yahin hain, aapke saath.",
      whatYouGet: [
        "Aapke chehre ke lakshanon ki saaf, warm vyakhya",
        "Aapke swabhav aur disha ki samajh",
        "Jyotishi se baat karne ke liye ek sawal",
      ],
      trust: "Sirf ₹2 per scan • Koi hidden charge nahi • Secure payment (Razorpay)",
    },
    en: {
      title: "Your 2 free face readings are complete",
      sub: "There is no rush at all. Whenever you feel like it, you can continue calmly — we are right here, with you.",
      whatYouGet: [
        "A clear, warm reading of your facial features",
        "An understanding of your nature and direction",
        "A question to discuss with the astrologer",
      ],
      trust: "Only ₹2 per scan • No hidden charges • Secure payment (Razorpay)",
    },
  },
};

export function paywallCopy(tool: PaidToolId, lang: string | undefined | null): PaywallCopy {
  return PAYWALL_COPY[tool][toCaringLang(lang)];
}

/**
 * Warm login line shown before a paid tool. Honest reason for
 * logging in: the 2 free generations are tied to the account, so
 * they are not lost. No fear, no pressure, no countdown.
 */
export function loginCopy(lang: string | undefined | null): string {
  const l = toCaringLang(lang);
  if (l === "hi" || l === "hinglish") {
    return "2 free reading paane ke liye login karein — aapki free limit aapke account se judi rahegi, kahin nahi jayegi.";
  }
  return "Please login to get your 2 free readings — your free limit stays tied to your account, so you will not lose it.";
}
