# GitaTalk Android Build

## App Details
- App Name: GitaTalk
- Package ID: in.gitatalk.app
- Website: https://www.gitatalk.in
- Build Type: Capacitor (website ko Android app me lapeta gaya hai)
- Target SDK: 36 (android/variables.gradle)

## Debug APK (test ke liye)
1. GitHub repository kholo.
2. Actions tab me jao.
3. "Build GitaTalk Android App (Debug APK)" chuno.
4. Run workflow dabao.
5. Build khatam hone par `gitatalk-android-debug` artifact download karo.
6. ZIP khol kar APK Android phone me install karo.

Ye sirf test APK hai, Play Store par ye nahi jayega.

## Signed Release AAB (Play Store ke liye)
Play Store sirf signed `.aab` (Android App Bundle) leta hai.

### Ek baar ka setup (SANNI khud karega)
1. Apne computer par ek release keystore banao aur uska password yaad rakho.
   **Keystore file aur password ka backup apne paas surakshit rakho** —
   ye kho gaya to aage app update nahi ho payega.
2. GitHub repo me Settings > Secrets and variables > Actions me ye 4 secrets bharo:
   - `ANDROID_KEYSTORE_BASE64` — keystore file ka base64 text
   - `ANDROID_KEYSTORE_PASSWORD` — keystore ka password
   - `ANDROID_KEY_ALIAS` — key ka alias naam
   - `ANDROID_KEY_PASSWORD` — key ka password
3. Keystore ya password kabhi code, chat ya repo me mat daalo.
   `.gitignore` me `*.jks` / `*.keystore` band kiya gaya hai.

### AAB banana
Pehle ek baar: repo root me rakhi `android-release-workflow.yml` file ka
content GitHub website se `.github/workflows/android-release.yml` naam ki
nayi file me rakho (App ko workflow badalne ki permission nahi hai).
Saath me purane debug workflow me Render wala manifest URL badal kar
`https://www.gitatalk.in/manifest.webmanifest` kar do.
1. Actions tab me "Build GitaTalk Android Release (Signed AAB)" chuno.
2. Run workflow dabao. Secrets na ho to workflow saaf error dekar ruk jayega.
3. `gitatalk-android-release-aab` artifact download karo.
4. Play Console me upload SANNI khud karega (Developer account aur fees uske).

## Dhyaan do
- Har naye release se pehle `android/app/build.gradle` me `versionCode` badhana hoga.
- Play Store par daalne se pehle asli phone par login, Kundli, Chat, Wallet
  aur payment test karna zaroori hai.
- App ke andar digital payment par Google Play Billing ke niyam lag sakte hain;
  upload se pehle ye jaanch alag se hogi.
