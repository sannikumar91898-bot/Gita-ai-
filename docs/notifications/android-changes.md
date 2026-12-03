# Android changes (AAB worker se coordinate karein — ye uske kaam se takraata nahi)

## 1. Packages (package.json)
```bash
npm install @capacitor/push-notifications @capacitor/local-notifications
npx cap sync android
```
Version: Capacitor 8.x line (`^8.0.0`) — repo me `@capacitor/core ^8.6.3` hai.

## 2. AndroidManifest.xml — permissions add karein
`android/app/src/main/AndroidManifest.xml` me `<application>` ke **baahar**,
dusri permissions ke saath:
```xml
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />
<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />
```
`<application>` ke **andar**:
```xml
<meta-data
  android:name="com.google.firebase.messaging.default_notification_channel_id"
  android:value="daily-rashifal" />
<meta-data
  android:name="com.google.firebase.messaging.default_notification_icon"
  android:resource="@mipmap/ic_launcher" />
```
`POST_NOTIFICATIONS` Android 13+ par runtime permission hai — app pehli baar
prompt dikhata hai (lib/push-client.ts wahi handle karta hai).

## 3. google-services.json — SANNI ko Firebase console se laana hai (Phase 2)
Firebase console → Project Settings → Android app `in.gitatalk.app` →
`google-services.json` download → `android/app/google-services.json` me rakhein.
**Ye file kabhi GitHub par public nahi daalni** — `.gitignore` me hai ya nahi,
check karein; nahi hai to add karein. AAB build ke liye ye file zaroori hai
(FCM ke liye; Local Notifications Phase 1 iske bina bhi chalta hai).

## 4. Notification channel (code se, pehli baar app kholne par)
`@capacitor/local-notifications` / push plugin channel khud banata hai;
server `channelId: "daily-rashifal"` bhejta hai (lib/push-admin.ts).
Channel ka naam user ko dikhta hai: **"Daily Rashifal"**,
description: **"Subah 7 baje aapka rashifal — sirf 1, roz."**

## 5. MainActivity — kuch nahi
Push tap par deep link `data.url` se khulta hai (lib/push-client.ts me
`pushNotificationActionPerformed` listener). `singleTask` launchMode pehle
se hai — theek hai.
