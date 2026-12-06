# GitaTalk Premium ₹499/month + AutoPay — Design Doc

**Date:** 2026-12-05 | **Status:** PR-only, NO merge, NO live activation, TEST MODE ONLY
**Decision (SANNI 2026-12-05):** Premium MONTHLY hai — **₹499/month FINAL**. ₹49/week AB NAHI.
**Source plan:** `~/workspace/gitatalk-499-autopay-plan-2026-12-05.md` (Parts A–E: audit, RBI/Razorpay rules R-1–R-13, final draft Part E, collapsible UI E.8).

## 1. Flow

```
User (logged in, /wallet → Premium card)
  → POST /api/premium/subscription
    → Razorpay POST /v1/subscriptions (plan_id = env RAZORPAY_PREMIUM_PLAN_ID,
       total_count = 12, quantity = 1, customer_notify = 1,
       expire_by = now + 7 din, notes.userId = GitaTalk user id)
    → DB `subscriptions` row status 'created' + short_url save
  → user ko short_url (auth link) wapas
  → user Razorpay page par OTP se mandate authorize karta hai
    → pehla ₹499 tabhi katega (RBI §5: first transaction OTP ke saath)
  → Razorpay webhook → app/api/payment/webhook/route.ts
    → subscription.authenticated / activated → Premium shuru
    → subscription.charged (har renewal) → premiumUntil aage
    → subscription.halted → Premium ruk jayega
    → subscription.cancelled / completed / expired → Premium paid
      period ke end tak, uske baad band
  → Daily reconcile (Vercel cron 03:00 IST → POST
    /api/premium/subscription/reconcile, Bearer CRON_SECRET)
    → Razorpay status vs DB status match
  → Cancel: user 1 tap → POST /api/premium/subscription/cancel
    → Razorpay cancel (cancel_at_cycle_end = true) → Premium period
      end tak chalega, no future debit, SANNI ko manually kuch nahi
```

## 2. Premium ka switch — `users.premiumUntil` hi hai

Koi naya premium flag nahi banaya. Webhook / reconcile `premiumUntil` ko
set karte hain; paywall bypass (`lib/tool-pricing.ts`, `lib/wallet-gate.ts`,
kundli/matching/palm/face/chat routes) bina badle kaam karta hai.
Premium = 4 paid tools + AI Chat unlimited, 1 month tak. Daily Rashifal,
Panchang, Remedies sabke liye free hain — Premium ka benefit nahi.

## 3. Files

| File | Kya hai |
|---|---|
| `drizzle/0006_premium_subscriptions.sql` | `subscriptions` table (0004 = reviews PR #93, 0005 = dakshina PR #94 — takraav nahi) |
| `schema.ts` | `premiumSubscriptions` pgTable |
| `lib/premium-subscription.ts` | Pure helpers (price, total_count, status mapping, grant/clamp/revoke hisaab) — no DB import, unit-tested |
| `lib/premium-subscription.test.ts` | 13 tests, `node --test` |
| `lib/premium-sync.ts` | `syncSubscriptionFromRazorpay()` — webhook + reconcile DONO yahi use karte hain; `ensurePremiumSubscriptionsTable()` bootstrap (dakshina pattern) |
| `app/api/premium/subscription/route.ts` | POST create (auth URL wapas) + GET status |
| `app/api/premium/subscription/cancel/route.ts` | POST 1-tap cancel (cancel_at_cycle_end) |
| `app/api/premium/subscription/reconcile/route.ts` | POST daily reconcile (Bearer CRON_SECRET) |
| `app/api/payment/webhook/route.ts` | `subscription.*` branch (payment.captured flow chheda nahi) |
| `components/PremiumAutoPayCard.tsx` | ₹499 card + collapsible (Part E draft, Hindi + English) |
| `app/wallet/page.tsx` | Card insert (recharge/Dakshina/Auto Recharge chhede nahi) |
| `vercel.json` | Daily cron 03:00 IST (`30 21 * * *` UTC) |
| `package.json` | `test:premium-subscription` script |

## 4. Idempotency

- Grant/clamp/revoke same-value operations hain — webhook dobara aaye to
  `premiumUntil` wahi rehta hai (wahi pattern jo `payment.captured` me
  status-guard se hai).
- Razorpay webhook payload me **koi unique event id nahi hoti**, isliye
  `webhook_events` table se dedupe possible nahi hai — ye jaan-boojhkar
  nahi use kiya gaya.
- Subscription charge ka koi order `payments` table me nahi hota —
  webhook order nahi dhoondhta, `razorpay_subscription_id` se row
  dhoondhta hai.
- Duplicate mandate: create API pehle se active/pending/halted
  subscription ho to naya nahi banata — purane ka auth URL wapas deta hai.
- Create me DB row Razorpay create ke BAAD save hoti hai, lekin user ko
  short_url tabhi milta hai jab row save ho jaye — isliye webhook row se
  pehle kabhi nahi aa sakta. (Plan me "pehle DB, phir URL" ka matlab yahi hai.)
- Cancel: `cancel_at_cycle_end = true` — Premium period end tak chalega.
  Cancelled subscription dobara start nahi hoti (Razorpay rule) — dobara
  chahiye to naya subscription (create API cancelled ko duplicate nahi manti).

## 5. Decisions (SANNI confirm karenge — PR body me flag hain)

- **`total_count = 12`** (12 mahine = 1 saal) — plan ka suggestion, abhi confirm nahi.
- **`entitlement.ts` ka ₹49/week code CHHEDA NAHI** — jaise hai waise hai; alag decision baki hai.
- **plan_id env var se** (`RAZORPAY_PREMIUM_PLAN_ID`) — SANNI ne abhi nahi diya; jab tak set nahi hota, create API 503 deta hai aur UI "Premium jald aa raha hai" dikhata hai. Koi hardcode nahi.
- **7-locale translation baki** — card Hindi + English me hai (plan ka draft); baaki locales me English fallback (wallet page wala pattern). Bina translate kiye mix nahi dikhana — isliye fallback English hai, adhoori Hindi nahi.
- **Dashboard link se bana subscription Premium NAHI dega** — uska DB me row/notes nahi hota, webhook use 200-ignored dega. User ko site se subscribe karna hoga. SANNI ko woh link users ko nahi bhejna hai (plan Part A).

## 6. Env vars (Vercel me set karne hain — code me koi secret nahi)

| Var | Kya hai |
|---|---|
| `RAZORPAY_PREMIUM_PLAN_ID` | Dashboard wale ₹499 plan ka `plan_...` id — **SANNI se chahiye** |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Pehle se hain (wallet recharge wale) — **pehle TEST MODE keys, live baad me** |
| `RAZORPAY_WEBHOOK_SECRET` | Pehle se hai — webhook me subscription events ke liye Razorpay dashboard me events tick karne honge |
| `CRON_SECRET` | Daily reconcile ke liye naya — Vercel cron `Bearer $CRON_SECRET` bhejta hai |

## 7. Baki hai (is PR me NAHI — SANNI ki approval ke baad, alag steps)

1. **SANNI se `RAZORPAY_PREMIUM_PLAN_ID`** (dashboard wale ₹499 plan ka id).
2. **Test Mode end-to-end test:** subscribe → OTP mandate authorize (test UPI/card) → webhook → Premium active → renewal simulate → cancel → failed payment. Har step ka screenshot/log.
3. **Live Mode test** — sirf SANNI ke apne card se ek real ₹499 test, turant cancel + refund check (SANNI ki haan ke baad hi).
4. **Go-live checklist:** Vercel env vars (live keys, webhook secret, plan id), webhook URL Razorpay dashboard me set + subscription events tick, Terms/Privacy me subscription wali lines (cancel, refund, 24h notice).
5. **`app/layout.tsx` ki "No subscription, no auto-debit" wali JSON-LD line** — abhi TRUE hai (kuch live nahi), isliye is PR me chhedi nahi. Go-live par badalni hogi.
6. **7-locale translation** (te/ta/kn/bn/mr/gu/ml) — card ki copy ka.
7. **₹49/week code (`entitlement.ts`) ka faisla** — hatana hai ya chhodna hai.
8. **DB migration apply** — `drizzle/0006` production DB par (API bootstrap bhi hai, lekin migration apply karna sahi tareeka hai).
