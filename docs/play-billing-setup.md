# GitaTalk — Google Play Billing Setup (Wallet Recharge in the App)

> SANNI ka faisla (2026-12-03): **app ke andar wallet recharge Google
> Play Billing se hoga.** Website par Razorpay waise hi chalega.
> Code is branch me ready hai. Neeche ke steps Play Console account
> banne ke BAAD karne hain (account + $25 fee SANNI khud karenge).

## Kya ready hai (code me)

- **Plugin:** `@capgo/native-purchases` v8 (free, Capacitor 8, Google
  Play Billing Library 7.x). No third-party account, no monthly fee.
- **Products (6 packs — website wale hi amounts):**

  | Play product ID | Price (INR) | Wallet credit |
  |---|---|---|
  | `dakshina_11` | ₹11 | ₹11 |
  | `dakshina_21` | ₹21 | ₹21 |
  | `dakshina_51` | ₹51 | ₹56 (₹5 bonus) |
  | `dakshina_101` | ₹101 | ₹111 (₹10 bonus) |
  | `dakshina_121` | ₹121 | ₹133 (₹12 bonus) |
  | `dakshina_151` | ₹151 | ₹166 (₹15 bonus) |

  Bonus rule website jaisa hi hai: ₹51+ par 10% extra (floored).

### Guru Dakshina products (custom gratitude amounts)

| Play product ID | Price (INR) | Wallet credit |
|---|---|---|
| `dakshina_501` | ₹501 | ₹551 (₹50 bonus) |
| `dakshina_1001` | ₹1001 | ₹1101 (₹100 bonus) |
| `dakshina_1100` | ₹1100 | ₹1210 (₹110 bonus) |

(`dakshina_101` pehle se packs me hai.) Ye tab kaam aayenge jab Wallet
page par "Guru Dakshina" ka option banega (website worker bana raha
hai — custom amount, quick buttons ₹101 / ₹501 / ₹1001 / ₹1100).
App-side allowlist (`lib/play-products.ts`) me ye amounts pehle se
hain; Play Console me in products ko bhi Step 2 ki tarah banana hai.
- **App flow:** `lib/play-billing.ts` — products load karna, khareedna,
  server verify ke baad hi consume karna (dobara khareed sake), aur
  adhoori purchase ko agle wallet open par recover karna.
- **Wallet page:** `app/wallet/page.tsx` — app ke andar ho to Play
  Billing, browser me ho to Razorpay. Dono ka code alag hai; website
  ka Razorpay flow bilkul nahi chheda gaya.
- **Server verify:** `app/api/wallet/play-verify/route.ts` — har
  purchase ko Google Play Developer API se check karke hi wallet
  credit karta hai (fake purchase se bachav). Idempotent hai: ek
  purchase ek hi baar credit hota hai.
- **Permission:** `com.android.vending.BILLING` manifest me hai.

## 👉 SANNI ko karna hai (Play Console account ke baad)

### Step 1 — AAB upload karo (pehle)
In-app products tabhi bante hain jab ek signed AAB kisi bhi track
(internal testing hi kaafi hai) par upload ho chuka ho. AAB is branch
se banta hai — `ANDROID-BUILD-SETUP.md` dekho.

### Step 2 — 6 products banao (10 minute)
Play Console → Monetize with Play → Products → **Create product**
(one-time product / consumable), har pack ke liye:
- Product ID: upar wali table wala (bilkul same spelling)
- Name: `Dakshina ₹11` (aur aise hi baaki)
- Description: `Wallet recharge — ₹11 credit`
- Price: INR me pack ka amount (₹11, ₹21, ₹51, ₹101, ₹121, ₹151)
- Status: **Active**

⚠️ Product ID galat hua to app me wo pack nahi dikhega — app
"Google Play payment setup ho raha hai" dikhayega, silently fail
nahi hoga.

### Step 3 — Service account banao (server verify ke liye)
Ye zaroori hai — iske bina server purchase verify nahi kar payega
aur wallet credit nahi hoga:
1. Play Console → Setup → **API access** → Google Cloud project link
   karo (naya project bana lo).
2. Google Cloud Console me us project par **Google Play Android
   Developer API** enable karo.
3. Play Console → Setup → API access → **Service accounts** → Create
   new service account → Google Cloud me usko role do:
   `Service Account User` + Play Console me permission
   **"View financial data, manage orders and subscriptions"**.
4. Service account ki **JSON key download** karo.
5. Vercel → Project Settings → Environment Variables me add karo:
   - Name: `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`
   - Value: poori JSON file ka content (ek line me)
   - Redeploy karo (env var ke baad redeploy zaroori hai).

Jab tak ye env var nahi hai, `/api/wallet/play-verify` 503 dega aur
app user ko saaf message dikhayega. **Koi paise ka risk nahi:**
purchase tabhi consume hota hai jab server verify karke credit kar
de — verify fail hua to paise Play par hi rehte hain aur purchase
recover ho jati hai.

### Step 4 — License testers add karo (test karne ke liye)
Play Console → Setup → **License testing** → apna aur tester ka
Gmail add karo. Testers real paise diye bina test purchase kar
sakte hain (test card se).

### Step 5 — Internal testing track par test karo
1. Signed AAB internal testing track par upload karo.
2. Tester ke phone par Play Store se app install karo (internal
   testing link se).
3. Wallet kholo → pack chuno → Google Play payment sheet khulni
   chahiye (UPI / card).
4. Test purchase karo → balance badhna chahiye (+ bonus ₹51+ par).
5. App band karke dobara wallet kholo — balance wahi rehna chahiye
   (double credit nahi hona chahiye).
6. Ek purchase ke beech me app band karke test karo — dobara wallet
   kholne par pending purchase recover honi chahiye.

## Paise ka hisaab (Google ki fee)

- Google Play **30%** leta hai (pehle $1M/year par 15% agar aap
  enroll karte hain — Play Console → Monetize → reduced fee).
- Example: user ₹51 deta hai → Google ~₹7.65 (15%) ya ~₹15.30 (30%)
  rakhta hai → GitaTalk ko ~₹43.35 / ~₹35.70 milta hai → wallet me
  user ko ₹56 credit milta hai (bonus humari taraf se hai).
- Website par Razorpay ki fee alag hai (~2% + GST) — isliye website
  par Razorpay hi rehne diya gaya hai.

## Galat tareeka (kyun nahi)

- **Razorpay app ke andar:** Play Store policy ke khilaf hai —
  digital purchase par app reject ho sakta hai.
- **Server verify ke bina credit:** koi bhi fake purchase bhejkar
  free balance le sakta hai. Isliye har purchase Google API se
  verify hoti hai.
- **Verify se pehle consume:** agar consume pehle kar diya aur
  server fail ho gaya, to paise kaat liye aur balance nahi mila —
  isliye order ulta hai: pehle verify + credit, phir consume.
