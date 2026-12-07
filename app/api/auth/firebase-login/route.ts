// app/api/auth/firebase-login/route.ts
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { db } from "@/index";
import { users, birthDetails } from "@/schema";
import { eq } from "drizzle-orm";
import {
  createSession,
  setSessionCookie,
  destroyOtherSessions,
  getUser,
} from "@/auth";
// #4 Guest -> login carry (Option A): faisla + pending cookie — lib/guest-carry.ts
import {
  decideGuestCarry,
  GUEST_CARRY_COOKIE,
  GUEST_CARRY_COOKIE_MAX_AGE_SECONDS,
} from "@/lib/guest-carry";
// FIX: Admin SDK import kiya gaya hai secure verification ke liye
import { adminAuth } from "@/lib/firebase-admin";
import {
  rateLimit,
  isRateLimited,
  resetRateLimit,
  getClientIp,
} from "@/rate-limit";

// SECURITY: Login brute-force protection — 5 failed login attempts per
// 15 minutes per IP+email, then 429 lockout. A successful login resets
// the counter. (rate-limit.ts is the same in-memory limiter the chat
// fair-use check already uses.)
const LOGIN_MAX_FAILED_ATTEMPTS = 5;
const LOGIN_LOCKOUT_WINDOW_MS = 15 * 60 * 1000;

// Rate-limit key for failed logins. Email is included when known so
// one attacker cannot lock out every user behind a shared IP, and one
// user cannot be locked out by someone else's failures.
function loginFailKey(ip: string, email?: string): string {
  return email
    ? `firebase-login:failed:${ip}:${email.toLowerCase()}`
    : `firebase-login:failed:${ip}`;
}

// Marketing Hook (Aapke baaki code ki tarah 10 languages me)
function getWelcomeMessage(lang: string): string {
  const dict: Record<string, string> = {
    hi: "स्वागत है! आपका खाता सुरक्षित रूप से लॉग इन हो गया है।",
    hinglish: "Welcome! Aapka account securely login ho gaya hai.",
    en: "Welcome! Your account has been securely logged in.",
    te: "స్వాగతం! మీ ఖాతా సురక్షితంగా లాగిన్ అయింది.",
    ta: "வருக! உங்கள் கணக்கு பாதுகாப்பாக உள்நுழைந்துள்ளது.",
    kn: "ಸ್ವಾಗತ! ನಿಮ್ಮ ಖಾತೆಯು ಸುರಕ್ಷಿತವಾಗಿ ಲಾಗಿನ್ ಆಗಿದೆ.",
    bn: "স্বাগতম! আপনার অ্যাকাউন্ট নিরাপদে লগইন হয়েছে।",
    mr: "स्वागत आहे! तुमचे खाते सुरक्षितपणे लॉगिन झाले आहे.",
    gu: "સ્વાગત છે! તમારું ખાતું સુરક્ષિત રીતે લોગિન થયું છે.",
    ml: "സ്വാഗതം! നിങ്ങളുടെ അക്കൗണ്ട് സുരക്ഷിതമായി ലോഗിൻ ചെയ്തു.",
  };
  return dict[lang] || dict["en"];
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // FIX: Hum ab client ke bheje gaye 'identifier' par bharosa nahi karenge
    const { token, language = "en" } = body;

    if (!token) {
      return NextResponse.json({ error: "Firebase token is required" }, { status: 400 });
    }

    const clientIp = getClientIp(request);

    // 1. Verify Firebase ID Token securely using Admin SDK
    // Isse humein pakka pata chalega ki token genuine hai aur expired nahi hai
    let decodedToken;
    try {
      decodedToken = await adminAuth.verifyIdToken(token);
    } catch (verifyError: any) {
      console.error("Firebase Token Verification Failed:", verifyError.message);
      // SECURITY: Failed login attempt — count it. If this IP already
      // hit 5 failures in 15 minutes, answer 429 (lockout) instead.
      const allowed = rateLimit(
        loginFailKey(clientIp),
        LOGIN_MAX_FAILED_ATTEMPTS,
        LOGIN_LOCKOUT_WINDOW_MS
      );
      if (!allowed) {
        return NextResponse.json(
          {
            error:
              "Too many failed login attempts. Please try again after 15 minutes.",
            code: "TOO_MANY_ATTEMPTS",
          },
          { status: 429 }
        );
      }
      return NextResponse.json({ error: "Invalid or expired Firebase token" }, { status: 401 });
    }

    // SECURITY (P0): Firebase token verify hone ka matlab ye NAHI hai ki
    // email verify hua hai. Bina verify kiye email/password account se
    // koi bhi kisi bhi email se login kar sakta tha. Isliye:
    // - google.com / phone se login hamesha verified hota hai (allow).
    // - email/password ("password" provider) par email_verified true
    //   hona zaroori hai, warna 401.
    const signInProvider: string =
      decodedToken.firebase?.sign_in_provider || "";
    const emailVerified: boolean = decodedToken.email_verified === true;

    // Token verified! Ab humein user ka data decodedToken se milega
    const verifiedEmail = decodedToken.email || "";
    const verifiedPhone = decodedToken.phone_number || "";

    if (signInProvider === "password" && !emailVerified) {
      // SECURITY: Failed login attempt — count it under IP+email.
      const allowed = rateLimit(
        loginFailKey(clientIp, verifiedEmail),
        LOGIN_MAX_FAILED_ATTEMPTS,
        LOGIN_LOCKOUT_WINDOW_MS
      );
      if (!allowed) {
        return NextResponse.json(
          {
            error:
              "Too many failed login attempts. Please try again after 15 minutes.",
            code: "TOO_MANY_ATTEMPTS",
          },
          { status: 429 }
        );
      }
      return NextResponse.json(
        {
          error:
            "Please verify your email before logging in. Check your inbox for the verification link.",
          code: "EMAIL_NOT_VERIFIED",
        },
        { status: 401 }
      );
    }

    // SECURITY: Lockout gate — 5 failed attempts already recorded for
    // this IP+email (ya sirf IP — galat token wali failures mein email
    // pata nahi hota) in the last 15 minutes means NO login, even with
    // a valid token. (Without this gate a valid token would bypass the
    // lockout that the failure-counting above builds.)
    if (
      isRateLimited(
        loginFailKey(clientIp, verifiedEmail || verifiedPhone),
        LOGIN_MAX_FAILED_ATTEMPTS,
        LOGIN_LOCKOUT_WINDOW_MS
      ) ||
      isRateLimited(
        loginFailKey(clientIp),
        LOGIN_MAX_FAILED_ATTEMPTS,
        LOGIN_LOCKOUT_WINDOW_MS
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Too many failed login attempts. Please try again after 15 minutes.",
          code: "TOO_MANY_ATTEMPTS",
        },
        { status: 429 }
      );
    }

    const firebaseName = decodedToken.name || "User";

    // Email ya Phone me se jo bhi mile, use identifier banayenge
    const finalIdentifier = verifiedEmail || verifiedPhone;
    if (!finalIdentifier) {
      return NextResponse.json({ error: "No email or phone found in token" }, { status: 400 });
    }

    // #4 Guest -> login carry (Option A) — login se PEHLE guest ko pakdo.
    // Browser me abhi bhi GUEST session cookie hai; neeche createSession /
    // setSessionCookie use naye login session se overwrite kar dega, uske
    // baad guest ka userId dobara nahi milega. getUser() yahan incoming
    // cookie se guest ko padhta hai (koi naya session nahi banta).
    // Koi guest session na ho to priorGuest null — normal login, koi badlav nahi.
    const priorUser = await getUser();
    const priorGuest =
      priorUser && priorUser.isGuest ? priorUser : null;
    let guestBirth: typeof birthDetails.$inferSelect | null = null;
    if (priorGuest) {
      const guestBirthRows = await db
        .select()
        .from(birthDetails)
        .where(eq(birthDetails.userId, priorGuest.id))
        .limit(1);
      guestBirth = guestBirthRows[0] ?? null;
    }

    // 2. Database me User Check karein
    const normalizedIdentifier = finalIdentifier.trim().toLowerCase();

    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.email, normalizedIdentifier))
      .limit(1);

    let user = existingUsers[0];

    if (!user) {
      // Agar naya user hai, toh Database me create karein
      const newUsers = await db
        .insert(users)
        .values({
          name: firebaseName,
          email: normalizedIdentifier, // Agar phone hai, toh woh email field me save hoga
          password: null, // Firebase users ka password nahi hota
          isGuest: false,
          language: language,
        })
        .returning();

      user = newUsers[0];
    } else if (user.isGuest) {
      // NOTE (#4): ye branch guest ke liye DEAD hai — createGuestUser()
      // guest row me email NULL rakhta hai, aur upar lookup email se hota
      // hai, isliye ye kabhi guest row ko nahi pakadta. Legacy row ke
      // liye rakhi hai; asli guest carry-over neeche decideGuestCarry
      // se hota hai (guest cookie -> pending confirmation).
      const updatedUsers = await db
        .update(users)
        .set({ isGuest: false, language: language })
        .where(eq(users.id, user.id))
        .returning();
      user = updatedUsers[0];
    }

    // #4 Option A faisla: login account me pehle se details hon to
    // purani hi rehti hain (keep-existing, koi overwrite nahi); na hon
    // aur guest ke paas hon to PENDING — abhi copy mat karo, client ko
    // confirmation screen dikhane do. Copy + guest delete sirf user ke
    // "Haan" par POST /api/auth/confirm-guest-details me hota hai.
    const loginBirthRows = guestBirth
      ? await db
          .select()
          .from(birthDetails)
          .where(eq(birthDetails.userId, user.id))
          .limit(1)
      : [];
    const carryDecision = decideGuestCarry({
      guestUserId: priorGuest?.id ?? null,
      loginUserId: user.id,
      guestBirth,
      loginHasBirth: loginBirthRows.length > 0,
    });

    // 3. Session create karein aur Cookie set karein (Aapka purana logic, bilkul waisa hi)
    const session = await createSession(user.id);
    await setSessionCookie(session.token, session.expires);

    // SECURITY: Is naye login ke baad user ke PURANE sessions (dusre
    // phone / browser / chori hua device) turant khatm kar do — sirf
    // abhi bana session chalega. Agar ye fail ho jaye to login phir
    // bhi chalega, lekin error log hoga (kabhi chhupakar fail mat karo).
    try {
      await destroyOtherSessions(user.id, session.token);
    } catch (sessionError: any) {
      console.error(
        "Failed to invalidate other sessions on login:",
        sessionError?.message
      );
    }

    // SECURITY: Login kamyab hua — is IP+email ke failed-attempt
    // counter ko reset kar do, taaki purani galtiyan gin-ti mein na aayein.
    resetRateLimit(loginFailKey(clientIp, verifiedEmail || verifiedPhone));
    resetRateLimit(loginFailKey(clientIp));

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      isGuest: user.isGuest,
      language: user.language,
      walletBalancePaise: user.walletBalancePaise,
      freeMessagesUsed: user.freeMessagesUsed,
      premiumUntil: user.premiumUntil,
    };

    const successResponse = NextResponse.json(
      {
        success: true,
        user: safeUser,
        welcomeMessage: getWelcomeMessage(language),
        // #4 Option A: pending ho to hi details bhejo — warna null.
        // lat/lng isme kabhi nahi aate (lib/guest-carry.ts).
        pendingGuestDetails:
          carryDecision.action === "pending" ? carryDecision.details : null,
      },
      { status: 200 }
    );

    // Pending ho to guestId 15-min httpOnly cookie me rakho, taaki
    // confirm endpoint ko pata chale kis guest ki details copy karni
    // hain. Cookie sirf /api/auth/confirm-guest-details ko bheji jati
    // hai; guestId random UUID hai, andaza nahi lagaya ja sakta.
    if (carryDecision.action === "pending" && priorGuest) {
      successResponse.cookies.set(GUEST_CARRY_COOKIE, priorGuest.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/api/auth/confirm-guest-details",
        maxAge: GUEST_CARRY_COOKIE_MAX_AGE_SECONDS,
      });
    }

    return successResponse;
  } catch (error: any) {
    console.error("Firebase Login Error:", error);

    return NextResponse.json(
      {
        error: "Authentication failed",
        details: error?.message || "Unknown error",
        code: error?.code || "UNKNOWN_ERROR",
      },
      { status: 500 }
    );
  }
}
