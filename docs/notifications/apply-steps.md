# Package + apply steps

## Naye packages (2 — dono free, Capacitor 8.x)
```bash
npm install @capacitor/push-notifications @capacitor/local-notifications
npx cap sync android
```
- `@capacitor/push-notifications` — Phase 2 FCM token + remote push.
- `@capacitor/local-notifications` — Phase 1 daily local notification.
- `firebase` / `firebase-admin` pehle se hain — **koi naya Firebase package nahi**.
- Web push (Phase 2) ke liye `firebase/messaging` — `firebase@^10.11.0` me
  pehle se included hai.

## Apply order (branch `notifications/daily-rashifal`)
**Status 2026-12-03 (SANNI ki haan ke baad): wiring branch me ho gayi hai — neeche ✅ wale steps
commit `ab6fd7b6` ke baad branch me jud gaye hain. Baaki steps SANNI ke hain.**
1. ✅ `01-schema-additions.ts` → `schema.ts` me append ho gaya (branch me, `uniqueIndex` import ke saath).
2. ✅ `02-migration-0003.sql` → `drizzle/0003_notifications.sql` branch me hai.
3. ✅ `03-lib-push-admin.ts` → `lib/push-admin.ts`
4. ✅ `04-lib-daily-notify.ts` → `lib/daily-notify.ts`
5. ✅ `05-api-subscribe-route.ts` → `app/api/notifications/subscribe/route.ts`
6. ✅ `06-api-preferences-route.ts` → `app/api/notifications/preferences/route.ts`
7. ✅ `07-api-send-daily-route.ts` → `app/api/notifications/send-daily/route.ts`
8. ✅ `08-api-test-route.ts` → `app/api/notifications/test/route.ts`
9. ✅ `09-lib-push-client.ts` → `lib/push-client.ts`
10. ✅ `10-NotificationSettings.tsx` → `components/NotificationSettings.tsx`
    + ✅ Settings page (`app/settings/page.tsx`) me import + APP SETTINGS card me render ho gaya.
    + ✅ `18-NotificationBootstrap.tsx` → `components/NotificationBootstrap.tsx`,
    `app/layout.tsx` me `AppProvider` ke andar render ho gaya (app kholne par local
    notification refresh; permission yahan nahi maanga jaata).
11. ✅ `11-firebase-messaging-sw.js` → `public/firebase-messaging-sw.js`
    (Firebase web config bharna hai — placeholders dekhein).
12. ✅ `13-vercel-json.json` → `vercel.json` (repo me pehle se nahi hai).
    ⚠️ Agar AAB/website worker bhi `vercel.json` banaye to merge karein —
    `crons` array me dono entries rakhni hain.
13. `14-android-changes.md` ke hisaab se AndroidManifest + google-services.json.
14. `npm install` (upar) + `npx drizzle-kit push` (test DB pehle).
15. Vercel env: `CRON_SECRET` (+ Phase 2 web ke liye
    `NEXT_PUBLIC_FIREBASE_VAPID_KEY`).
16. ✅ **Verification ho gaya (2026-12-03):** `npx tsc --noEmit` PASS (zero errors),
`npm run build` PASS (exit 0), local production server smoke test PASS
(`/api/daily` hi + ta 200; notification endpoints bina login/secret 401).
Details `docs/notifications/README.md` §6 me hain.

## Kya abhi NAHI karna
- Production DB migration SANNI ke approval ke bina nahi.
- Real users ko notification nahi bhejna (pehle §16 checklist).
- `google-services.json` GitHub par public nahi daalna.
