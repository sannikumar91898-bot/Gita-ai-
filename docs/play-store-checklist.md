# GitaTalk — Play Store Submission Pack (Checklist)

> SANNI ke liye simple Hindi me. Jo ready hai us par ✅, jo sirf aap kar
> sakte hain us par 👉 likha hai. Kuch bhi publish nahi kiya gaya hai.

## App — kya ban raha hai

| Cheez | Value |
|---|---|
| App ka naam | GitaTalk |
| Package name | `in.gitatalk.app` |
| Version | 1.0 (versionCode 1) |
| Route | **Capacitor 8** — live website `https://www.gitatalk.in` ko Android app me chalata hai. Website dobara nahi banayi gayi; login, wallet, tools sab wahi website wale hain. |
| Min Android | Android 7.0 (API 24) |
| Target SDK | 36 (Android 16) — Google ki requirement (35+) se upar |
| Compile SDK | 36, Gradle 8.14.3, AGP 8.13.0, Java 17 |

## ✅ Already ready (is branch me)

- [x] Capacitor Android project — `android/`, appId `in.gitatalk.app`
- [x] App icon 512×512 — `public/icon-512.png` (aur `public/icon-192.png`)
- [x] Feature graphic 1024×500 — `docs/play-store-assets/feature-graphic-1024x500.png`
- [x] Splash screens (Capacitor generated) — `android/app/src/main/res/drawable-*/splash.png`
- [x] Deep links (App Links) — `AndroidManifest.xml` me `gitatalk.in` + `www.gitatalk.in`, `autoVerify=true`
- [x] `assetlinks.json` file — `public/.well-known/assetlinks.json` (⚠️ fingerprint abhi placeholder hai — keystore banne ke baad asli SHA-256 dalna hai)
- [x] PWA manifest icons fix — `public/icons/geeta_ai_icon_192.png` aur `geeta_ai_icon_512.png` (pehle manifest me the, file hi nahi thi)
- [x] Capacitor config — server URL ab canonical `https://www.gitatalk.in` (pehle bare domain tha, har baar 308 redirect hota tha)
- [x] Release signing config — `android/app/build.gradle` (keystore aane par hi use hota hai; debug build bina keystore ke chalta hai)
- [x] Keystore gitignore — `*.jks` / `*.keystore` kabhi git me nahi jayenge
- [x] Release AAB workflow — `.github/workflows/release-aab.yml` (signed AAB banata hai; secrets chahiye)
- [x] Debug APK workflow — `.github/workflows/build-apk.yml` (latest run 730eb5b8 par **success**)
- [x] Privacy Policy URL — https://www.gitatalk.in/privacy (live, 200)
- [x] Terms URL — https://www.gitatalk.in/terms (live, 200)

## 👉 Sirf SANNI kar sakte hain

### 1. Play Console account + $25 fee (one-time)
- https://play.google.com/console par Google account se sign up karein.
- **$25 (lagbhag ₹2,100) one-time fee** — card se pay karna hai. Ye fee aapko hi bharni hai, main aapke behalf par pay nahi kar sakta.
- Account banne ke baad identity verification (PAN / business details) Google mangta hai — wo bhi aapko khud karna hai.

### 2. Signing keystore (release key) — SABSE IMPORTANT
- AAB sign karne ke liye ek `release.keystore` chahiye. Ye ek baar banta hai.
- **Keystore + uska password kho gaya to usi package name se app kabhi update nahi hoga.** Isliye isko password manager / pen drive / safe jagah par backup rakhein. Git me kabhi mat dalna.
- Is branch me keystore generate karne ke exact commands `ANDROID-BUILD-SETUP.md` me likhe hain. Keystore banne ke baad:
  1. Uska SHA-256 fingerprint nikal kar `public/.well-known/assetlinks.json` me dalna hai.
  2. Wahi fingerprint Firebase console me Android app me bhi dalna hai (notifications ke liye, Phase 2).
  3. Keystore ka base64 GitHub Secrets me dalna hai (`ANDROID_KEYSTORE_BASE64` + 3 passwords) — tabhi release workflow AAB bana payega.

### 3. Phone screenshots (2–8, kam se kam 2)
- **Preview APK se test karke** apne phone par app khol kar screenshot lein (1080×1920 ya usse bada):
  1. Home, 2. Kundli, 3. Daily Rashifal, 4. Palmistry, 5. Chat, 6. Wallet
- Ye screenshots Play listing me dikhenge. Inme koi galat / adhoora screen mat dalna.

### 3b. Preview APK — app dekhne ke liye (AAB install nahi hota)
- AAB file ko phone par seedha install **nahi** kiya ja sakta. Isliye saath me ek **preview APK** bhi diya gaya hai — usko phone par tap karke install karein aur app dekh lein (Home, Login, Kundli, Wallet).
- Preview APK test ke liye hai, Play Store par upload **mat** karna (debug build hai).

### 4. Store listing text (Play Console me bharna hai)
- **Short description (80 characters):** `Free Kundli, Daily Rashifal, Palmistry & AI Astrologer — first chat FREE.`
- **Full description:** neeche draft diya hai — aap apne hisaab se badal sakte hain.
- **Category:** Lifestyle
- **Contact email:** jo support email final hoga (abhi 3 alag emails hain — decision pending: gitaaisupport@gmail.com / support@gitatalk.in / micsal91898@gmail.com). Listing me wahi ek email dalna hai.
- **Privacy policy:** https://www.gitatalk.in/privacy

### 5. Content rating (IARC questionnaire, free)
- Play Console khud sawal poochhega (violence, sex, gambling, etc.). Astrology app ke liye: no real-money gambling, no explicit content. Aapko questionnaire bharna hai — 10 minute ka kaam.

### 6. Data safety form (Play Console me bharna hai)
App ye data leta hai — form me ye declare karna hai:
- Naam, email, phone (login — Firebase Auth)
- Janm details: date, time, place (kundli ke liye)
- Photo: palm / face (real-time process hoti hai, permanently store nahi hoti — Privacy Policy ke hisaab se)
- Payment: Razorpay se (card/UPI details hum store nahi karte)
- Location: sirf sheher ka naam (GPS location nahi lete)
- Permission: sirf INTERNET (camera/file permission abhi manifest me nahi hai; photo upload file-picker se hota hai)

## ⚠️ IMPORTANT — Play Store payment rule (DECIDED by SANNI)

Google Play ki policy: **app ke andar digital cheezein (jaise wallet recharge, paid chat) sirf Google Play Billing se bechni hain.** Website par Razorpay theek hai, par app ke andar Razorpay se wallet recharge karwana Play Store reject kar sakta hai.

**SANNI ka faisla (2026-12-03): Option 1 — Google Play Billing app me, Razorpay website par.**

Code is branch me ready hai:
- Plugin `@capgo/native-purchases` (free) — `lib/play-billing.ts`
- 6 products: `dakshina_11/21/51/101/121/151` (website wale amounts, ₹51+ par 10% bonus)
- Server verify: `app/api/wallet/play-verify/route.ts` (Google Play Developer API se check)
- Wallet page app me Play Billing dikhata hai, browser me Razorpay (dono alag, kuch toota nahi)

**SANNI ko karna hai (Play Console ke baad):** 6 products banana + service account + `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` Vercel env var. Full steps: `docs/play-billing-setup.md`.

## Full description draft (Play listing)

```
GitaTalk — Your Personal AI Astrologer

Free Kundli, Daily Rashifal, Palmistry, Face Reading, Panchang aur
Matching — sab kuch ek jagah, Hindi, Hinglish, English aur 7 aur
bhashaon me.

• Free Online Kundli — janm details se poori kundli
• Daily Rashifal — har subah apni rashi ka guidance
• Palmistry & Face Reading — photo se reading
• AI Astrologer se chat — pehli chat FREE
• Panchang, Matching, Remedies aur zyada

Aapki details 100% private aur secure hain. Koi data becha nahi jata.
```

## Notifications — Phase 2 (AAB ke baad)

SANNI ne kaha hai: Daily Rashifal ki subah wali notification chahiye —
10 bhashaon me, har user ki apni bhasha + rashi ke hisaab se, on/off
user ke control me. Design `docs/notifications-design.md` me likha hai.
Iske liye chahiye: Firebase Cloud Messaging (google-services.json),
DB tables, aur ek daily sender. **Abhi koi real notification nahi
bheji jayegi.** Pehle AAB live-level par ready karna hai.

## Upload karne ke steps (SANNI ke liye, jab sab ready ho)

1. Play Console → Create app → naam GitaTalk, default language English (India), category Lifestyle, Free app.
2. App bundle (.aab) upload karein — Release → Production → Create release.
3. Listing, screenshots, content rating, data safety, privacy policy bharein.
4. Review ke liye submit karein (Google review me 1–7 din lag sakte hain).
5. Pehle **Internal testing** track par upload karke apne phone par test karein, phir Production par jayein.
