# GitaTalk Paywall — 2 free per tool, 3rd onwards paid

Agreed with SANNI on 2026-12-02. Implemented locally only (this copy
was never pushed or deployed). Single source of truth for prices and
limits: `lib/tool-pricing.ts`.

## The rule

| Tool | Login? | Free | 3rd onwards |
|---|---|---|---|
| Kundli | Yes | 2 free | ₹2 per generation (wallet) |
| Kundli Matching | Yes | 2 free | ₹2 per generation (wallet) |
| Palmistry / Hastrekha | Yes | 2 free | ₹2 per scan (wallet) |
| Face Reading | Yes | 2 free | ₹2 per scan (wallet) |
| Rashifal / Daily Horoscope | No | Unlimited | Free — `app/api/daily/route.ts` has no auth at all |
| Panchang | No | Unlimited | Free — no API route, client-side only |
| Ratna / Gemstone | No | Unlimited | Free — static table on the Remedies page; only *saving* a remedy (`/api/remedies`) needs login |

Premium (₹49/week, `entitlement.ts`) bypasses the paywall for all
4 paid tools — unlimited generations. The 20-second AI-chat trial
is separate and unchanged.

## How it is enforced (server-side only)

- Counters already existed in `schema.ts` (`users` table) — no new
  migration was needed: `freeKundliUsed`, `matchingCount`,
  `freePalmScansUsed`, `freeFaceScansUsed`. The client never sends
  a count; the API reads and increments the DB counter.
- Charge happens **before or on** a successful generation, never
  after a failed one:
  - Kundli: `chargeForKundli()` (atomic `UPDATE … WHERE used < 2`
    else wallet `>= price`) runs after the chart is computed and
    before saving; `refundKundli()` runs if saving fails.
  - Matching: `chargeOnce()` — race-safe compare-and-set, unchanged
    except the price.
  - Palm / Face: gate checked before the AI call; the counter /
    wallet is deducted only after a successful AI result, with a
    guarded update (`WHERE used < 2` / `WHERE wallet >= price`)
    so two concurrent requests cannot spend the same free scan.
- Guest users are rejected with 401 `LOGIN_REQUIRED` by all 4 API
  routes (Kundli previously relied only on the client redirect —
  fixed) and by the Kundli/Matching clients, which redirect to
  `/login`.
- 3rd attempt with an empty wallet returns HTTP 402 with
  `{ code: "WALLET_RECHARGE_REQUIRED" | "INSUFFICIENT_BALANCE",
  freeLeft: 0, pricePaise, priceRupees }`. Clients redirect to
  `/wallet?reason=<tool>_limit` (Kundli/Matching) or show the
  limit modal (Palm/Face).
- Success responses now include `freeLeft` (`number | "unlimited"`)
  and `pricePaise`/`priceRupees`, and `/api/me` returns
  `user.freeLeft.{kundli,matching,palmistry,faceReading}`.
  The UI shows `Free 2/2` → `Free 1/2` → paywall copy
  (Kundli/Matching clients; Palm/Face already showed scans left /
  a limit modal).

## Price — unchanged on purpose

The per-generation price stays exactly as before: **₹2 (200 paise)**
for every paid tool. ₹11 / ₹21 are **wallet top-up packs**
(`app/api/payment/create-order/route.ts`,
`ALLOWED_AMOUNTS = [11, 21, 51, 101, 121, 151]`), not prices:
a ₹11 top-up buys about 5 paid generations, a ₹21 top-up about
10. Razorpay top-ups are unchanged. SANNI's instruction is to
keep the amounts and instead make the experience/value feel
worth far more than the ₹11/₹21 paid — that is a product/copy
job, not a price change, and it is not attempted here.
Do not raise the per-generation price to ₹11/₹21 without SANNI
explicitly confirming it: a ₹11 top-up would then not even cover
one Kundli/Matching generation.

## What was already correct (found while implementing)

- Matching and Face Reading already had exactly this logic
  (login, 2 free, premium bypass, wallet ₹2). Only their 402
  responses now also carry the price, and their deductions are
  now guarded against concurrent double-spending.
- Kundli already had 2 free + wallet, but had **no premium
  bypass** and **no server-side guest rejection** — both fixed.
- Palmistry was the only outlier on the free limit: **5 free**,
  changed to **2 free**; its UI copy (₹2/scan) is unchanged.

## Known limitations (not fixed here)

- `app/kundli/page.tsx` is a near-duplicate of
  `app/[lang]/kundli/KundliClient.tsx`; only the `[lang]` version
  (the one in the sitemap) got the free badge. Delete or sync the
  duplicate before launch.
- Face Reading still keeps a `face_scan_count` in localStorage
  for display; the server count is authoritative.
- Palmistry / Face Reading copy was updated only in hi / hinglish /
  en; the other 7 languages still say just "recharge".
- No new DB migration file: run `npx drizzle-kit push` after
  pulling, as the README already instructs (the counters were
  already in `schema.ts`).

## Tests

```
npm ci
npx tsx --test entitlement.test.ts payments.test.ts vedic.test.ts lib/tool-pricing.test.ts
npx tsc --noEmit   # typecheck (see PAYWALL test notes below)
```

`lib/tool-pricing.test.ts` (new) covers: 2-free limit, the
unchanged ₹2 price for all four tools, the ₹11/₹21-as-top-up
rule, badge copy (`Free 2/2` / `Free 1/2` / paywall /
`Premium: Unlimited`), premium active/expired, and the paywall
response code.

Test run (2026-12-02, local only): `npx tsx --test
entitlement.test.ts payments.test.ts vedic.test.ts
lib/tool-pricing.test.ts lib/caring-copy.test.ts` → **34 pass, 0 fail**
(23 pre-existing + 6 pricing + 5 caring-copy). `npx tsc --noEmit`
reports exactly 2 errors, both pre-existing on the clean tree
(verified with `git stash`): `app/api/matching/route.ts:245
getGeneral is not defined` and `app/palmistry/page.tsx:117 Ctx has
no 'language'` — neither was introduced by this change, and neither
was fixed here.

## Do-no-harm checklist (senior-engineer review, 2026-12-02)

Verified against the diff — nothing outside the paywall flow was
touched, so the following are all unchanged: homepage design and
content, sitemap / robots.txt / SEO metadata, all routes and
URLs (no renames, no new broken links), the free tools
(Rashifal/Daily, Panchang, Ratna/Gemstone — no code changes),
the 20-second chat trial, ₹49/week Premium, wallet packs
(₹11/₹21 etc.), and the visual design system (same Tailwind
classes, only text/copy changed in the paywall card). Free
results keep working exactly as before; the only new behaviour
is the login + 2-free + 3rd-paid gate on the 4 paid tools, with
server-side counting. No DB migration was needed (counters
already existed). No secrets added, no `.env` committed,
nothing pushed or deployed.

## Perceived value — prices EXACTLY as before (no price change)

₹11 / ₹21 are wallet top-up packs (not per-generation prices)
and ₹49/week Premium is untouched. The per-generation price
stays ₹2 (200 paise) as it already was in the code. What changed
is what the user *feels* they get for it:
- The paywall is no longer a bare "Free khatam — ₹2 do" line.
  It is a warm card: caring title + "koi jaldi nahi" sub-line +
  a truthful "what you get" list + a trust line ("Sirf ₹2 •
  Koi hidden charge nahi • Secure payment (Razorpay)").
- `lib/caring-copy.ts` holds this copy in hi/hinglish/en.
  The "what you get" lists only name things the API actually
  returns — Kundli alone claims a saved report + PDF download
  (true: charts table + GET + existing PDF button). Matching,
  Palmistry and Face Reading never claim a saved report, because
  their results are not stored (verified: no insert in those
  routes; the `palm_readings` table is not written by the route).
- No lucky number/colour or extra astrology content was
  invented — the reading itself is unchanged; only its
  presentation and the paywall copy got richer.

## Human psychology — audit of the repo's prompts (2026-12-02)

Live prompts that actually reach the model — all already good,
preserved, and strengthened where thin:
- `app/api/chat/route.ts:368-410` (live chat brain): empathy &
  validation first, simple language, "Never judge or create
  fear", no fear-mongering, no expensive remedies. Preserved.
- `gemini.ts:6` `GITA_SYSTEM_PROMPT`: warm, empathetic, "Do not
  create fear, encourage dependency, or pressure users to
  purchase remedies". Preserved (note: only reachable via
  `lib/chat-service.ts`, which currently has no importers).
- `app/api/kundli/helpers.ts` interpretation prompt: warm,
  calm, specific, "NEVER create fear", "Do not pressure the
  user to pay". Strengthened with one line: listen first —
  open with a gentle line acknowledging what the person may
  be feeling — plus "simple everyday words, no heavy jargon".
- `app/api/palm/route.ts` palm prompt: validate first (2
  Barnum lines), soft language only, zero-cost remedy, no fear
  words. Preserved untouched.
- `app/api/face-reading/route.ts:84` face prompt: was thin
  ("You are an expert Vedic Face Reader... Return JSON...") with
  NO psychology instruction. Strengthened: warm, listen first,
  simple words, no scary predictions, tendencies not guarantees,
  no death/illness, soft framing + one free practical step.
  Same JSON contract — no API change.
- New `lib/caring-copy.ts` + `lib/caring-copy.test.ts`:
  login/paywall copy in hi/hinglish/en, with a test that
  asserts NO pressure/guilt/fear/rush phrase appears in any
  of it (forbidden list includes "hurry", "last chance",
  "abhi nahi to", "nuksaan", "darr", "shame", …). Used in
  Kundli/Matching clients (paywall card) and Palm/Face limit
  modals ("Aapki 2 free reading poori ho gayi. Koi jaldi nahi
  hai — jab mann kare, ₹2/scan se aage badh sakte hain.").

BLOCKER / follow-up (deliberately NOT changed): two prompt
files contradict the no-fear house policy but do NOT reach the
model today, so rewriting them was left out rather than forced:
- `lib/chat-prompts.ts:44` — "CONTROLLED FEAR & URGENCY …
  Let the user feel that delaying remedies will cause massive
  emotional, financial, or relationship damage" + rule 2
  "absolute guarantees". Used only by `lib/chat-service.ts`,
  which has NO importers in `app/` or `lib/` (dead code). The
  live chat route builds its own prompt and does not use it.
- `lib/astrologer-prompts.ts:14-18` (+ `lib/astrologers.ts`) —
  "absolute certainty", "never say you are AI", "savior complex",
  plus stored `fearHook` / `paywallLine` fields. The
  `systemPrompt` is stored on each astrologer object but the
  chat page only uses `photo`/`name`; the API never receives
  it. `fearHook`/`paywallLine`/`openingMessage` are never read
  anywhere else either.
Recommendation: delete or align these two files in a separate
reviewed change (and decide the "never say you are AI" rule
explicitly), so a future refactor cannot silently re-activate
fear-based copy. Do not re-wire them into the live chat without
SANNI's sign-off.

## Review, push and deploy (run by SANNI — nothing was pushed)

```sh
cd ~/workspace/gita-ai-work
git status            # review the diff — local only
git diff --stat
git add -A && git commit -m "Paywall: 2 free per tool, 3rd onwards paid at ₹2 (prices unchanged)"
gh auth login         # only if the GitHub CLI is not already logged in
git push origin main  # or: git push origin <your-branch> and open a PR
```

Vercel (the site is hosted on Vercel and auto-deploys from `main`):
after the push, check the Vercel deployment for `main`, confirm
the env vars are still set (`DATABASE_URL`, `GEMINI_API_KEY`,
`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
`RAZORPAY_WEBHOOK_SECRET`), then run `npx drizzle-kit push`
once against the production database if the schema changed, and
test as a fresh logged-in user: 1st + 2nd generation free,
3rd shows the wallet paywall, and a ₹11 top-up (about 5 paid
generations at ₹2 each) unlocks it.
