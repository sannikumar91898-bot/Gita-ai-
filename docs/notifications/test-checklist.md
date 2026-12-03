# Test checklist — bina real users ko spam kiye

**Rule: pehle kabhi production users ko notification mat bhejo.**

## 1. Code check (bina run kiye — padhkar)
- [ ] `lib/daily-notify.ts`: 12 sign keys = `/api/daily` ke keys (Mesh..Meen) — match.
- [ ] `RASHI_NAMES` order = `DAILY_SIGN_KEYS` order (Aries..Pisces) — match.
- [ ] Title/body har bhasha me `{rashi}` / `{colour}` / `{number}` replace hota hai.
- [ ] `send-daily`: `CRON_SECRET` ke bina 401; `notification_log` dedupe hai.
- [ ] `test` route: din me max 3, sirf apne device par.

## 2. Local (Phase 1) — SANNI ke apne phone par
1. App install (preview APK — AAB worker se).
2. Login karein → Daily page kholein → rashi confirm karein.
3. Settings → Notifications ON, samay 07:00 (ya test ke liye aane wale 5 minute ka samay — sirf test build me).
4. App band karein. Subah 7 baje notification aana chahiye; tap karne par Daily page khulna chahiye.
5. Settings se OFF karein → agle din notification **nahi** aana chahiye.

## 3. Server (Phase 2) — dry run pehle
1. Migration lagayein (test DB par pehle, phir production).
2. `CRON_SECRET` Vercel me set karein.
3. `POST /api/notifications/send-daily?dryRun=1` (Bearer CRON_SECRET) —
   bina bheje batayega: kitne users, sample title/body (3), kiski rashi missing hai.
4. `POST /api/notifications/test` — sirf SANNI ke device par 1 notification.
5. Tab jaakar real cron on karein. Pehle din Vercel logs + `notification_log` check karein.

## 4. 10 bhasha × 12 rashi check
- Dry-run sample har bhasha me ek baar dekhein (bhasha badal kar test karein).
- Galat rashi ko notification **kabhi nahi** — jinki rashi missing hai woh
  `skipped` me aayenge; unhe Settings me rashi chunni padegi (prompt dikhega).

## 5. Kya test NAHI karna
- Real users ko test notification mat bhejo.
- Bina `CRON_SECRET` ke cron endpoint ko khula mat chhodo.
- FCM token ko log/share mat karo.
