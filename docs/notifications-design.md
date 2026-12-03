# GitaTalk Notifications — Design (Phase 2, AAB ke baad)

> Status: DESIGN ONLY. Koi code abhi notification ka live nahi hai, koi real
> notification kisi user ko nahi bheji jayegi jab tak SANNI test karke haan
> na kahe. App ke liye `@capacitor/push-notifications` dependency install
> ho gayi hai (`package.json` me `^8.1.3`), baaki wiring Phase 2 me hogi.

## SANNI ne kya manga hai

- Daily Rashifal ki notification **subah** aaye.
- **10 bhashaon** me — har user ki apni language setting ke hisaab se
  (hi, hinglish, en, te, ta, kn, bn, mr, gu, ml — `i18n.ts` me hain).
- **Personalised** — har user ki apni rashi ke hisaab se, sabko ek jaisa
  message nahi.
- **User ke control me** — on/off kar sake, time chun sake. Spam nahi
  hona chahiye: din me max 1, sirf subah.

### Notifications — ALL features (SANNI, 2026-12-03 10:39 IST)

Rashifal ke baad baaki features ke liye bhi notifications — par **no
spam**: Settings me **har type ka alag on/off toggle** hoga, aur
default sirf **Daily Rashifal ON** rahega, baaki sab OFF.

| Type | Kya aayega | Kab |
|---|---|---|
| Daily Rashifal | Apni rashi + bhasha, shubh rang + shubh ank | Subah 7:00 (default; 06:00 / 08:00 options) |
| Panchang daily | Tithi, shubh muhurat, Rahu Kaal | Subah (Rashifal ke saath ya alag time) |
| Festival / Vrat reminder | Aane wala tyohar / vrat, 1 din pehle | Subah, sirf jab koi tyohar ho |
| Kundli / Matching / Remedies / Chat / Wallet | Sirf update — "aapki kundli taiyaar hai" jaisi | Jab kaam poora ho, tabhi |
| Offer / marketing | **KABHI NAHI** | — |

Rules (sab types par): kabhi raat me nahi, ek type ki din me max 1,
har notification tap karne par uska page khulta hai (Rashifal tap →
Daily Rashifal page). Har type ka toggle Settings → Notifications me.

## Kaise kaam karega (expert design)

### 1. Text pehle se ready hai — koi AI kharcha nahi
Daily Rashifal ka content `app/api/daily/route.ts` me pehle se ek database
hai: **12 rashi × 10 bhasha**, har ek me focus text + lucky colour +
lucky number + affirmation. Date ke hisaab se lucky number badalta hai
(date+sign se seeded). Matlab notification ka text banane ke liye har
user ke liye AI call nahi karna — sirf uski rashi + bhasha ka text uthana
hai. 12 × 10 = 120 texts, roz ke liye kaafi.

### 2. Rashi aur bhasha kahan se aayegi
- **Bhasha:** `users.language` (DB me pehle se hai, default `en`).
- **Rashi:** user ki Chandra rashi — `charts.data` (JSONB) me kundli se
  milti hai; agar kundli nahi bani to user Daily page par khud rashi
  chunta hai. Notification settings me rashi dikhegi aur badli ja
  sakegi (agar kundli se nahi mili to).

### 3. Push ka rasta — Firebase Cloud Messaging (FCM)
- Firebase project **pehle se hai** (login usi par chalta hai) — naya
  project nahi chahiye. Sirf Cloud Messaging enable karna hai aur
  `google-services.json` download karke `android/app/` me rakhna hai
  (ye file git me nahi jayegi).
- App side: `@capacitor/push-notifications` plugin. Login ke baad app
  FCM token leta hai aur server ko bhejta hai.
- Server side: `firebase-admin` (pehle se hai) se `messaging.sendEach()`
  — ek baar me 500 tak bhej sakta hai.
- Notification tap karne par app `/{lang}/daily` kholega (deep link).

### 4. Kaun bhejega, kab — GitHub Actions cron (free)
- Roz **01:30 UTC = 07:00 IST** par GitHub Actions workflow chalega aur
  server ke `/api/cron/daily-rashifal` route ko call karega
  (secret `CRON_SECRET` se protected).
- Server: jin users ne notification ON ki hai, unke liye unki rashi +
  bhasha ka text banakar FCM se bhejega.
- **Safety:** ek user ko ek din me ek hi notification; agar cron do
  baar chal jaye to bhi dobara nahi bhejega (last-sent date check);
  jisne OFF kiya usko kabhi nahi; koi marketing notification is
  channel se nahi jayegi.

### 5. DB me kya add hoga (Phase 2 me)
- `push_devices` — user_id, FCM token, platform, last seen.
- `notification_preferences` — user_id, daily_rashifal on/off,
  time (default 07:00), rashi (optional override), last_daily_sent_at.
- Migration file: `drizzle/0003_push_notifications.sql` + `schema.ts`.

### 6. Settings UI me kya dikhega
Settings → App Settings ke neeche ek "Daily Rashifal Notifications"
section:
- Toggle: ON / OFF
- Time: subah ka time chunna (default 7:00 AM)
- Rashi: apni rashi dikhegi / badli ja sakegi
- Language: profile wali bhasha use hogi (likha hoga)
- Note: Android 13+ par pehli baar system permission bhi mangega.

### 7. Kya pending hai (SANNI / Phase 2)
1. Firebase console me Cloud Messaging enable + `google-services.json`
   download (SANNI ya worker, Firebase access chahiye).
2. DB migration lagana (production DB par — SANNI ki haan ke baad).
3. `CRON_SECRET` GitHub secret me set karna.
4. Real device par test: notification aati hai? Tap karne par Daily
   page khulta hai? OFF karne par band hoti hai?
5. Play Store Data Safety form me FCM device token declare karna
   (device identifier mana jata hai).

### 8. Galat tareeka (kyun nahi)
- **Local notification only:** app band ho to bhi time par bajti, par
  text pehle se set karna padta — roz ka naya rashifal bina server ke
  nahi aa sakta. Isliye FCM sahi hai.
- **Har user ke liye AI call:** 1000 users = 1000 AI calls roz — kharcha
  aur slow. Curated 12×10 database se text uthana free aur instant hai.
