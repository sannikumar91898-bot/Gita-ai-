// lib/premium-subscription.ts — GitaTalk Premium ₹499/month + AutoPay
// (SANNI decision 2026-12-05: Premium MONTHLY hai — ₹499/month FINAL.
// ₹49/week wala option AB NAHI.)
//
// DESIGN (poora design doc: PREMIUM_499_AUTOPAY.md, repo root):
// - Ye file SIRF pure helpers rakhti hai — koi DB import nahi, koi
//   Razorpay import nahi — taaki isko `node --test` se seedha test
//   kiya ja sake (wahi pattern jo entitlement.ts / tool-pricing.ts
//   use karte hain). DB likhne ka kaam webhook + reconcile routes
//   me hai, jo inhi helpers ko call karte hain.
// - Premium ka asal switch `users.premiumUntil` hi hai (wahi jo
//   ₹49/week wale flow ke liye bana tha). Webhook / reconcile usi
//   ko aage-peeche karte hain — koi naya premium flag nahi banaya,
//   taaki paywall bypass (lib/tool-pricing.ts, lib/wallet-gate.ts)
//   bina badle kaam kare.
// - `entitlement.ts` me ₹49 / 7 din wala code CHHEDA NAHI gaya hai
//   (SANNI ka alag decision baki hai) — is file ke constants usse
//   bilkul alag hain, naam bhi alag, taaki dono mix na hon.
// - TEST MODE ONLY: keys/env se aata hai; is code me koi live charge,
//   koi mandate activate, koi link share nahi hota.

// ── Price / plan ──────────────────────────────────────────────────
// ₹499/month, paise me. Wallet packs (₹11/21/51/101/121/151) se
// bilkul alag product hai — inka aapas me koi lena-dena nahi.
export const PREMIUM_MONTHLY_PRICE_PAISE = 49900;
export const PREMIUM_MONTHLY_PRICE_RUPEES = 499;

// Razorpay subscription kitne billing cycles tak chalegi.
// Suggestion: 12 (12 mahine = 1 saal), phir dobara subscribe karna
// padega. SANNI ko confirm karna hai — PR body me flag hai.
export const PREMIUM_SUBSCRIPTION_TOTAL_COUNT = 12;

// Agar Razorpay entity me current_end na ho (jaise `authenticated`
// event me), to premium kitne din ke liye badhayein — 1 mahina.
export const PREMIUM_PERIOD_DAYS_FALLBACK = 30;

// Razorpay dashboard wale ₹499 plan ka plan_id — env var se aata
// hai, code me KABHI hardcode nahi. SANNI ne plan_id abhi nahi diya;
// jab tak env var set nahi hota, create API 503 deta hai.
export const PREMIUM_PLAN_ENV_VAR = "RAZORPAY_PREMIUM_PLAN_ID";

// Auth link (short_url) kitne din tak valid rahega — uske baad user
// ko naya subscription banana padega. Razorpay `expire_by`.
export const PREMIUM_AUTH_LINK_VALID_DAYS = 7;

// ── Statuses ──────────────────────────────────────────────────────
// Razorpay subscription ke status, waisa hi jaisa Razorpay bhejta
// hai. DB (`subscriptions.status`) me wahi strings store hoti hain.
export const PREMIUM_SUBSCRIPTION_STATUSES = [
  "created",
  "authenticated",
  "active",
  "pending",
  "halted",
  "cancelled",
  "completed",
  "expired",
] as const;

export type PremiumSubscriptionStatus =
  (typeof PREMIUM_SUBSCRIPTION_STATUSES)[number];

export function isSubscriptionStatus(
  value: string
): value is PremiumSubscriptionStatus {
  return (
    PREMIUM_SUBSCRIPTION_STATUSES as readonly string[]
  ).includes(value);
}

// In statuses me user ke paas subscription "hai" mana jata hai —
// naya subscription banane se pehle inhe check karke duplicate
// mandate rokta hai (ek user, ek active mandate).
export const DUPLICATE_BLOCKING_STATUSES: PremiumSubscriptionStatus[] = [
  "created",
  "authenticated",
  "active",
  "pending",
  "halted",
];

// Daily reconcile sirf in statuses wali rows ko Razorpay se sync
// karta hai — terminal statuses (cancelled/completed/expired) ka
// kaam khatm ho chuka hai, unhe roz check karne ki zaroorat nahi.
export const RECONCILE_STATUSES: PremiumSubscriptionStatus[] = [
  "created",
  "authenticated",
  "active",
  "pending",
  "halted",
];

// ── Razorpay helpers ──────────────────────────────────────────────

// Razorpay Unix timestamp (seconds) → Date. null/undefined → null.
export function unixSecondsToDate(
  ts: number | null | undefined
): Date | null {
  if (typeof ts !== "number" || !Number.isFinite(ts) || ts <= 0) {
    return null;
  }
  return new Date(ts * 1000);
}

// ── Premium (users.premiumUntil) ka hisaab ───────────────────────
// Teen cases, teeno idempotent hain (dobara chalane par wahi result):
// grant — naya period end purane se aage ho to wahi, nahi to fallback;
// clamp — cancel ke baad Premium paid period ke end tak hi chalega;
// revoke — halt hone par Premium abhi ruk jayega.
//
// Har function `Date | null` deta hai: null = "premiumUntil mat
// chhedo" (jaankari adhoori hai — galat likhne se behtar hai ki
// reconcile usko baad me theek kare).

// Grant: subscription active/charged hua → premiumUntil = period end.
// periodEnd na mile to aaj se 30 din (fallback). Kabhi peeche nahi
// jata — renewal hamesha max(now, current) se aage badhta hai.
export function premiumUntilAfterGrant(
  currentPremiumUntil: Date | null,
  periodEnd: Date | null,
  now: Date = new Date()
): Date {
  const base =
    currentPremiumUntil && currentPremiumUntil.getTime() > now.getTime()
      ? currentPremiumUntil
      : now;
  // `>=` jaan-boojhkar hai, `>` nahi: webhook dobara aaye to periodEnd
  // premiumUntil ke barabar hota hai — us haal me bhi wahi date
  // wapas do, 30 din aur mat jodo (nahi to har retry premium badha
  // deta — idempotency toot jati).
  if (periodEnd && periodEnd.getTime() >= base.getTime()) {
    return periodEnd;
  }
  return new Date(
    base.getTime() + PREMIUM_PERIOD_DAYS_FALLBACK * 24 * 60 * 60 * 1000
  );
}

// Clamp: subscription cancel/complete/expire hua → Premium paid
// period ke end tak chalega, uske baad band. current premiumUntil
// agar period end se pehle ka hai to use chhota hi rehne do — kisi
// aur source se mila premium badhaya nahi jata.
export function premiumUntilAfterCancel(
  currentPremiumUntil: Date | null,
  periodEnd: Date | null
): Date | null {
  if (!periodEnd) return null;
  if (
    currentPremiumUntil &&
    currentPremiumUntil.getTime() < periodEnd.getTime()
  ) {
    return currentPremiumUntil;
  }
  return periodEnd;
}

// Revoke: subscription halt (payment fail / hold) hua → Premium abhi
// ruk jayega. Payment successful hote hi `charged` event dobara
// grant kar dega. Pehle se khatm premium ko chheda nahi jata.
export function premiumUntilAfterHalt(
  currentPremiumUntil: Date | null,
  now: Date = new Date()
): Date | null {
  if (currentPremiumUntil && currentPremiumUntil.getTime() > now.getTime()) {
    return now;
  }
  return null;
}

// ── Webhook event → DB status + premium action ────────────────────
// Razorpay webhook events (docs: razorpay.com/docs/api/payments/
// subscriptions). `payment.failed` yahan nahi hai — subscription
// charge fail hone par Razorpay `subscription.halted` bhejta hai,
// wahi handle hota hai; `payment.failed` ka alag se kuch karna
// guesswork hoga, isliye use ignore kiya jata hai.

export function subscriptionEventToDbStatus(
  event: string
): PremiumSubscriptionStatus | null {
  switch (event) {
    case "subscription.authenticated":
      return "authenticated";
    case "subscription.activated":
    case "subscription.charged":
      return "active";
    case "subscription.pending":
      return "pending";
    case "subscription.halted":
      return "halted";
    case "subscription.cancelled":
      return "cancelled";
    case "subscription.completed":
      return "completed";
    case "subscription.expired":
      return "expired";
    default:
      return null;
  }
}

export type PremiumAction = "grant" | "clamp" | "revoke" | "none";

export function premiumActionForEvent(event: string): PremiumAction {
  switch (event) {
    case "subscription.authenticated":
    case "subscription.activated":
    case "subscription.charged":
      return "grant";
    case "subscription.cancelled":
    case "subscription.completed":
    case "subscription.expired":
      return "clamp";
    case "subscription.halted":
      return "revoke";
    case "subscription.pending":
      return "none";
    default:
      return "none";
  }
}

// Reconcile me Razorpay se fetch ki hui status par wahi premium
// action lagta hai jo webhook event par lagta — ek hi sach.
export function premiumActionForStatus(
  status: PremiumSubscriptionStatus
): PremiumAction {
  switch (status) {
    case "authenticated":
    case "active":
      return "grant";
    case "cancelled":
    case "completed":
    case "expired":
      return "clamp";
    case "halted":
      return "revoke";
    default:
      return "none";
  }
}

// Premium abhi active hai ya nahi — wahi check jo paywall karta
// hai (lib/tool-pricing.ts `isPremiumActive` jaisa).
export function isPremiumActive(
  premiumUntil: Date | null,
  now: Date = new Date()
): boolean {
  return !!premiumUntil && premiumUntil.getTime() > now.getTime();
}
