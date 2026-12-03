# GitaTalk Android App — Build & Play Store Guide

> Current state (branch `app/play-store-prep`, Dec 2026). Old notes about
> `com.micsal.gitaai` / onrender / TWA are **outdated — ignore them**.

## App Details
- App Name: **GitaTalk**
- Package ID: **`in.gitatalk.app`**
- Website (live): https://www.gitatalk.in
- Route: **Capacitor 8** — the live Next.js website runs inside a native
  Android shell. No separate app code to maintain; login, wallet, tools
  are the website itself.
- Version: 1.0 (versionCode 1) | Min SDK 24 (Android 7.0) | Target SDK 36
- Repo: `sannikumar91898-bot/Gita-ai-`, branch `app/play-store-prep`
  (main is untouched; merge after testing)

## 1. Test APK (debug, no key needed) — GitHub Actions
1. GitHub repo → Actions → **Build GitaTalk APK** → Run workflow.
2. Download the `GitaTalk-APK` artifact, install on your phone.
3. Latest run on commit 730eb5b8: **success**.
4. This APK is for testing only — Play Store will not accept a debug APK.

## 2. Release AAB (Play Store) — needs a keystore, once
### A. Create the release key (ONCE, on your own computer — Java needed)
```bash
keytool -genkeypair -v -keystore release.keystore -alias gitalk \
  -keyalg RSA -keysize 2048 -validity 10000
```
- It will ask for a keystore password, key password, name, city, etc.
  Note all passwords down **safely** (password manager / paper).
- **Backup `release.keystore` in 2 safe places. Never commit it to git**
  (`android/.gitignore` blocks `*.jks` / `*.keystore`). Losing it means
  the app can never be updated under `in.gitatalk.app` again.

### B. Get the SHA-256 fingerprint (for App Links + Firebase)
```bash
keytool -list -v -keystore release.keystore -alias gitalk | grep SHA256
```
1. Put it in `public/.well-known/assetlinks.json` (replace
   `REPLACE_WITH_RELEASE_KEYSTORE_SHA256_FINGERPRINT`), commit + push —
   Vercel will deploy it, then deep links work.
2. Same fingerprint goes into Firebase console → Android app (for push,
   Phase 2).

### C. Add 4 GitHub Secrets (repo → Settings → Secrets → Actions)
| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | `base64 -w0 release.keystore` (Linux) / `base64 -i release.keystore` (Mac) |
| `ANDROID_KEYSTORE_PASSWORD` | keystore password |
| `ANDROID_KEY_ALIAS` | `gitalk` |
| `ANDROID_KEY_PASSWORD` | key password |

> **PKCS12 note:** JDK 17+ keystores are PKCS12 — the key password
> MUST be the same as the keystore password (keytool ignores a
> different `-keypass`). Put the same password in both secrets.

### D. Build the signed AAB
1. GitHub repo → Actions → **Build GitaTalk Release AAB (Play Store)**
   → Run workflow.
2. Download the `GitaTalk-Release-AAB` artifact (`app-release.aab`).
3. Verify it (optional, needs Android SDK):
   ```bash
   apksigner verify --print-certs app-release.aab
   ```

## 3. Local build (developers only)
```bash
npm ci --legacy-peer-deps
npx cap sync android     # copies web assets + capacitor.config into android/
cd android && ./gradlew assembleDebug        # test APK
# signed AAB (needs gradle.properties with release.keystore.* — see
# .github/workflows/release-aab.yml for the exact properties)
./gradlew bundleRelease
```
Java 21, Android SDK 36, build-tools 36.0.0 required.

## 4. Upload to Play Store (SANNI)
Full checklist: `docs/play-store-checklist.md`
1. Play Console account ($25 one-time, SANNI pays) → Create app.
2. Upload AAB to **Internal testing** first → install on your phone →
   check Home, Login, Kundli, Daily, Wallet.
3. Fill listing, screenshots, content rating, data safety, privacy
   policy (https://www.gitatalk.in/privacy).
4. Submit for review → then Production.

## Known points to test on a real phone (before Production)
- **Login:** Google sign-in popup + phone OTP (reCAPTCHA) inside the
  app WebView — test on a real device. If Google popup fails, the fix
  is the Capacitor Firebase Authentication plugin (do NOT change login
  methods — SANNI's decision: methods stay exactly as they are).
- **Razorpay UPI:** wallet recharge inside the app — if UPI apps don't
  open from the WebView, open checkout in the system browser instead.
- **Photo tools:** Palmistry / Face Reading photo picker in the WebView.
- **Design:** same orange theme / fonts / header on every page — the app
  shows the live website, so website design fixes apply automatically.

## ⚠️ Play Store payment rule — decision pending
Wallet recharge (digital purchase) inside the app should use **Google
Play Billing** per Play policy; Razorpay inside the app may get the app
rejected. See `docs/play-store-checklist.md` for the 3 options. The AAB
builds fine either way — this is a listing/approval decision, not a
build blocker.
