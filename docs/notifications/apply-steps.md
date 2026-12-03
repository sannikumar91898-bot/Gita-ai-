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
1. `01-schema-additions.ts` → `schema.ts` me append karein.
2. `02-migration-0003.sql` → `drizzle/0003_notifications.sql` rakhein.
3. `03-lib-push-admin.ts` → `lib/push-admin.ts`
4. `04-lib-daily-notify.ts` → `lib/daily-notify.ts`
5. `05-api-subscribe-route.ts` → `app/api/notifications/subscribe/route.ts`
6. `06-api-preferences-route.ts` → `app/api/notifications/preferences/route.ts`
7. `07-api-send-daily-route.ts` → `app/api/notifications/send-daily/route.ts`
8. `08-api-test-route.ts` → `app/api/notifications/test/route.ts`
9. `09-lib-push-client.ts` → `lib/push-client.ts`
10. `10-NotificationSettings.tsx` → `components/NotificationSettings.tsx`
    + Settings page (`app/settings/page.tsx`) me import + render karein:
    ```tsx
    import NotificationSettings from "@/components/NotificationSettings";
    // ...settings ke "App Settings" section ke neeche:
    <NotificationSettings lang={lang} initialRashi={/* kundli se ya null */} />
    ```
    + Daily page kholne par `scheduleLocalDaily()` call karein (app open
    par local notification refresh — `app/Providers.tsx` ya Daily page
    `useEffect` me, jab `me` load ho jaye).
11. `11-firebase-messaging-sw.js` → `public/firebase-messaging-sw.js`
    (Firebase web config bharna hai — placeholders dekhein).
12. `13-vercel-json.json` → `vercel.json` (repo me pehle se nahi hai).
    ⚠️ Agar AAB/website worker bhi `vercel.json` banaye to merge karein —
    `crons` array me dono entries rakhni hain.
13. `14-android-changes.md` ke hisaab se AndroidManifest + google-services.json.
14. `npm install` (upar) + `npx drizzle-kit push` (test DB pehle).
15. Vercel env: `CRON_SECRET` (+ Phase 2 web ke liye
    `NEXT_PUBLIC_FIREBASE_VAPID_KEY`).

## Kya abhi NAHI karna
- Production DB migration SANNI ke approval ke bina nahi.
- Real users ko notification nahi bhejna (pehle §16 checklist).
- `google-services.json` GitHub par public nahi daalna.
