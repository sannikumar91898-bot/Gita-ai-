# GitaTalk — Daily Rashifal Notifications (implementation pack)

**Branch:** `notifications/daily-rashifal` (separate branch — main ko chhooaa nahi gaya)
**Date:** 2026-12-03 | **Base commit:** `730eb5b8` (main)

## 1. Aaj ki haalat (inspection — repo se verified)

| Cheez | Haalat |
|---|---|
| Push / notification system | **Bilkul nahi hai.** `notification` sirf support-ticket email me milta hai. |
| Firebase | Sirf **Auth** ke liye hai (`lib/firebase.ts`, `lib/firebase-admin.ts` — Auth only). `firebase/messaging`, FCM token, VAPID — kahin nahi. |
| Service worker | `sw.js` / `public/sw.js` — **offline shell only**, `push` / `notificationclick` handler nahi hai. |
| PWA manifest | Hai (`manifest.webmanifest`), display standalone, theme `#ea580c`. |
| Capacitor app | Hai — `capacitor.config.ts`, appId `in.gitatalk.app`, server `https://gitatalk.in`. AndroidManifest me sirf `INTERNET` permission hai; `POST_NOTIFICATIONS` nahi, `google-services.json` nahi. |
| Daily Rashifal content | `/api/daily?sign=<Mesh..Meen>&lang=<10 langs>` — **static table, 12 rashi × 10 bhasha** poori tarah translated (`focus`, lucky colour, affirmation). Lucky number date+sign se seeded, moon sign real transit se (`vedic.ts`). **Koi AI call nahi** — notification bhejne ka extra cost ₹0. |
| User profile | `users.language` (default `en`), `birth_details` (dob, birthTime, birthPlace, timeZone default `Asia/Kolkata`), `charts.data` (kundli JSON — moon sign isi me). **Koi `rashi` column nahi** — rashi chart se nikaalni hai ya user ko chunwaani hai. |
| Settings page | Language + theme hai, **notification section nahi hai** (sirf metadata description me "notifications" likha hai). |
| Cron / scheduler | Koi `vercel.json`, koi cron nahi hai. |
| Bhasha | 10 bhasha: hi, hinglish, en, te, ta, kn, bn, mr, gu, ml. Rashi ke naam sabhi 10 me `lib/kundli-i18n.ts` (`RASHI_NAMES`) me hain. |

## 2. Design — user ko subah kya milega

**User ka flow (step-by-step):**
1. User login karta hai (notification ke liye login zaroori hai — token ko user se jodna padta hai; guest ko sirf app kholne par in-app yaad dilaaya jaata hai).
2. Pehli baar Daily page / Settings kholne par ek chhota, saaf prompt: *"Subah 7 baje aapka Rashifal — aapki rashi, aapki bhasha me. Sirf 1 notification, roz."* — [Chalu karein] / [Abhi nahi].
3. User apni rashi confirm karta hai (kundli se auto-bhari, ya khud chunta hai), samay chunta hai (default **subah 7:00**), aur ON karta hai.
4. Roz subah 7 baje **sirf 1 notification**: title me uski rashi + bhasha, body me aaj ka focus (chhota), shubh rang + shubh ank.
5. Notification par tap → Daily Rashifal page khulta hai (uski rashi pehle se chuni hui).
6. Settings me kabhi bhi **band** kar sakta hai, samay badal sakta hai, rashi badal sakta hai. Band karte hi usi second se ruk jaata hai.

**Anti-spam rules (expert standard):**
- Din me **max 1** notification per user (server par `notification_log` + `last_sent_date` se dedupe).
- Sirf Daily Rashifal — v1 me **koi marketing / offer notification nahi**.
- Token invalid ho (app uninstall) to subscription apne aap delete.
- Quiet hours: raat 9 baje – subah 6 baje kabhi nahi.

## 3. Do phase — kyun

| Phase | Kya | SANNI ko kya chahiye | Kab |
|---|---|---|---|
| **Phase 1 — Local (app me)** | `@capacitor/local-notifications`: phone khud subah 7 baje notification dikhata hai. Content `/api/daily` se liya jaata hai. | **Kuch nahi** — koi key, koi account, koi paisa nahi. AAB ke saath hi ship ho sakta hai. | Pehle |
| **Phase 2 — Remote push (FCM)** | Firebase Cloud Messaging: app band/killed ho tab bhi server se notification aata hai. Web (browser) users ko bhi. | Firebase console se 2 cheezein (neeche §5), Vercel me `CRON_SECRET` | Phase 1 ke baad |

Phase 1 isliye pehle: Daily Rashifal ka text **static** hai (sirf lucky number date se badalta hai — wahi chhota seed formula client me bhi hai), isliye phone khud sahi notification bana sakta hai, server ki zaroorat nahi.

## 4. Files — kahan kya jaayega (is pack me sab taiyaar hai)

| Pack file | Repo me destination | Kya karta hai |
|---|---|---|
| `01-schema-additions.ts` | `schema.ts` me append | `push_subscriptions` + `notification_log` tables |
| `02-migration-0003.sql` | `drizzle/0003_notifications.sql` | Wahi tables, SQL migration |
| `03-lib-push-admin.ts` | `lib/push-admin.ts` | FCM send (firebase-admin messaging), batch, invalid token cleanup |
| `04-lib-daily-notify.ts` | `lib/daily-notify.ts` | Rashi map (chart → `Mesh..Meen`), `/api/daily` se reading, 10-bhasha title/body builder |
| `05-api-subscribe-route.ts` | `app/api/notifications/subscribe/route.ts` | FCM token + prefs save (login zaroori) |
| `06-api-preferences-route.ts` | `app/api/notifications/preferences/route.ts` | GET/POST: on/off, samay, rashi |
| `07-api-send-daily-route.ts` | `app/api/notifications/send-daily/route.ts` | Cron endpoint: subah 7 baje sabko 1-1 bhejta hai; `?dryRun=1` bina bheje list karta hai |
| `08-api-test-route.ts` | `app/api/notifications/test/route.ts` | Sirf apne device par 1 test notification |
| `09-lib-push-client.ts` | `lib/push-client.ts` | App me permission + token register + Phase 1 local daily schedule |
| `10-NotificationSettings.tsx` | `components/NotificationSettings.tsx` | Settings me Notifications section (10 bhasha) |
| `11-firebase-messaging-sw.js` | `public/firebase-messaging-sw.js` | Web push (FCM) service worker — Phase 2 |
| `13-vercel-json.json` | `vercel.json` | Cron: roz 07:00 IST (`30 1 * * *` UTC) |
| `14-android-changes.md` | (guide) | AndroidManifest permissions + `google-services.json` steps |
| `15-notification-texts.md` | (guide) | 10 bhasha ke title / body / prompt / settings labels |
| `16-test-checklist.md` | (guide) | Bina real users ko spam kiye test karne ke steps |
| `package-changes.md` | (guide) | 2 naye packages: `@capacitor/push-notifications`, `@capacitor/local-notifications` |

**Kya NAHI badla gaya:** 404 / login / wallet ka code, `sw.js` (offline shell), `/api/daily` ka content table, `lib/firebase.ts` (Auth) — sab waisa ka waisa.

## 5. SANNI ko kya karna hai (sirf ye, baaki sab taiyaar hai)

1. **Firebase console** (free, koi paisa nahi) — usi Firebase project me jahan Auth hai:
   - Cloud Messaging **on** karein (pehle se on hota hai).
   - **Android:** Project Settings → Android app `in.gitatalk.app` → `google-services.json` download karke `android/app/google-services.json` me rakhein.
   - **Web (Phase 2):** Cloud Messaging → Web Push certificates → key pair banayein → woh **VAPID key** Vercel env `NEXT_PUBLIC_FIREBASE_VAPID_KEY` me daalein.
2. **Vercel → Environment Variables:** `CRON_SECRET` = koi lamba random password (cron endpoint isi se surakshit hai).
3. **Database migration:** `npx drizzle-kit push` (jaise README me pehle se likha hai) — production DB par `push_subscriptions` + `notification_log` tables banenge. **Main production DB par abhi kuch nahi chalaaya.**
4. **Packages:** `npm install @capacitor/push-notifications @capacitor/local-notifications` phir `npx cap sync android`.

**Cost:** FCM free, Vercel cron (roz 1 baar) Hobby plan me free, AI call zero (static table) — **₹0 mahina**.

## 6. Kya ready hai, kya baaki hai

- ✅ Design, saara code, 10-bhasha texts, DB schema + migration, API routes, Settings UI, test checklist — is pack me taiyaar.
- ✅ **Wiring ho gayi (2026-12-03, SANNI ki haan ke baad):** `schema.ts` me dono tables append, Settings page me `<NotificationSettings>` render, `app/layout.tsx` me `<NotificationBootstrap>` (app kholne par local notification refresh), `package.json` me `@capacitor/push-notifications` + `@capacitor/local-notifications` add (+ `package-lock.json` update). Branch me commit hone wala hai.
- ✅ Logic check: rashi map, dedupe, on/off, deep link — code padhkar verify kiya.
- ✅ **Verification ho gaya (2026-12-03, `~/workspace/gita-notif` me):**
  - `npx tsc --noEmit` → **PASS, zero errors** (ek doc snippet me `@ts-nocheck` lagana pada — woh copy-paste snippet hai, code nahi).
  - `npm run build` → **PASS (exit 0)** — saare routes bane, `/api/notifications/*` ke 4 routes + `/settings` (159 kB) build output me hain. Pehle build `DATABASE_URL is required` se fail hua tha — ye pehle se maujood env kami thi (koi real DB nahi), notification code ki galti nahi; dummy `DATABASE_URL` se module import karke build pass hua (koi real DB touch nahi hua).
  - **Smoke test (local production server):** `/api/daily?sign=Mesh&lang=hi` → 200 sahi Hindi reading; `Kanya` + Tamil → 200; `/api/notifications/preferences` bina login → 401; `/api/notifications/send-daily` bina secret → 401; `/api/notifications/test` bina login → 401; `/settings` → 307 (locale redirect, normal hai).
  - `/tmp` (512 MB tmpfs) full hone se pehla install corrupt hua tha (typescript package.json toota) — kaam `~/workspace/gita-notif` me shift karke dobara install kiya, wahan sab clean hai.
  - **Ek chhoota note:** `package-lock.json` ka update branch me **nahi** push ho paaya — file 253 KB hai aur push tool ek baar me ~128 KB se zyada argument nahi le sakta. `package.json` me dono naye packages likhe hain, isliye merge ke baad `npm install` karte hi lockfile apne aap sahi ban jayega (locally verify kar liya — install + build pass). Isse kaam par koi asar nahi.
- ⏳ **Live test:** koi real user ko notification **nahi bheja gaya**. Test sirf SANNI ke apne device par `/api/notifications/test` se hoga (checklist §16).
- ⚠️ **Note:** `charts.data` ka exact JSON shape code me defensive likha hai (kai shapes try karta hai); agar kundli ka moon-sign field alag naam se ho to Settings me user ki chuni hui rashi hi primary source hai — notification galat rashi ko kabhi nahi jayega, worst case user ko ek baar rashi chunni padegi.
