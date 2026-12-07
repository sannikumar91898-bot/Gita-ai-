// app/api/auth/confirm-guest-details/route.ts
// #4 Guest -> login carry, Option A (auto-carry + confirmation screen).
//
// firebase-login ne login ke waqt guest ki birth details PENDING rakhi
// thi (response me pendingGuestDetails + 15-min httpOnly cookie me
// guestId). Ye endpoint user ke faisle par amal karta hai:
// - decision "confirm": guest ki birthDetails login user par copy karo
//   (sirf tab jab login account me abhi bhi koi details na hon — pehle
//   se hon to purani hi rehti hain), phir guest user row DELETE karo
//   (FK cascade se uski sessions / birthDetails / charts /
//   conversations bhi mit jati hain). Copy verify kiye bina delete
//   kabhi nahi hota.
// - decision "decline" ("Badlein"): kuch copy/delete nahi — sirf
//   cookie saaf karo. User chat onboarding se details dobara bharega;
//   guest row pehle jaisi orphaned rehti hai (koi regression nahi).
//
// Security: caller logged-in non-guest hona chahiye; guestId sirf
// server-set httpOnly cookie se aata hai (body se nahi); guest row
// isGuest=true honi chahiye; apne hi id par copy kabhi nahi hoti.
// Wallet / free-message count / chat history yahan carry NAHI hote.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users, birthDetails } from "@/schema";
import { GUEST_CARRY_COOKIE } from "@/lib/guest-carry";

const CARRY_COOKIE_PATH = "/api/auth/confirm-guest-details";

function clearCarryCookie(res: NextResponse): void {
  res.cookies.set(GUEST_CARRY_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: CARRY_COOKIE_PATH,
    maxAge: 0,
  });
}

export async function POST(request: Request) {
  try {
    const user = await getUser();
    if (!user || user.isGuest) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => null);
    const decision = body?.decision;
    if (decision !== "confirm" && decision !== "decline") {
      return NextResponse.json(
        { error: 'decision must be "confirm" or "decline"' },
        { status: 400 }
      );
    }

    const store = await cookies();
    const guestId = store.get(GUEST_CARRY_COOKIE)?.value;

    // "Badlein", ya cookie expire / koi pending carry nahi: kuch mat karo.
    if (decision === "decline" || !guestId) {
      const res = NextResponse.json({
        success: true,
        carried: false,
        reason: decision === "decline" ? "declined" : "no-pending-carry",
      });
      clearCarryCookie(res);
      return res;
    }

    if (guestId === user.id) {
      const res = NextResponse.json({
        success: true,
        carried: false,
        reason: "same-user",
      });
      clearCarryCookie(res);
      return res;
    }

    const [guestRows, guestBirthRows, loginBirthRows] = await Promise.all([
      db.select().from(users).where(eq(users.id, guestId)).limit(1),
      db.select().from(birthDetails).where(eq(birthDetails.userId, guestId)).limit(1),
      db.select().from(birthDetails).where(eq(birthDetails.userId, user.id)).limit(1),
    ]);

    const guest = guestRows[0];
    const guestBirth = guestBirthRows[0];
    const fail = (reason: string) => {
      const res = NextResponse.json({ success: true, carried: false, reason });
      clearCarryCookie(res);
      return res;
    };

    // Guest row hi nahi, ya wo guest nahi — copy karne ko kuch nahi.
    if (!guest || !guest.isGuest) return fail("no-guest");
    if (!guestBirth) return fail("no-guest-details");
    // Login account me beech me details aa gayi hon to purani hi rakho.
    if (loginBirthRows[0]) return fail("already-has-details");

    await db
      .insert(birthDetails)
      .values({
        userId: user.id,
        name: guestBirth.name,
        gender: guestBirth.gender,
        isBirthTimeUnknown: guestBirth.isBirthTimeUnknown,
        dob: guestBirth.dob,
        birthTime: guestBirth.birthTime,
        birthPlace: guestBirth.birthPlace,
        lat: guestBirth.lat,
        lng: guestBirth.lng,
        timeZone: guestBirth.timeZone,
        consent: guestBirth.consent,
      })
      .onConflictDoNothing();

    // Copy verify karo — login row me guest wali details aayi tabhi
    // guest row delete karo. Verify na ho to delete mat karo.
    const afterRows = await db
      .select()
      .from(birthDetails)
      .where(eq(birthDetails.userId, user.id))
      .limit(1);
    const after = afterRows[0];
    const carried =
      !!after &&
      after.name === guestBirth.name &&
      after.dob === guestBirth.dob &&
      after.birthPlace === guestBirth.birthPlace;

    let guestDeleted = false;
    if (carried) {
      await db.delete(users).where(eq(users.id, guestId));
      guestDeleted = true;
    }

    const res = NextResponse.json({
      success: true,
      carried,
      guestDeleted,
    });
    clearCarryCookie(res);
    return res;
  } catch (error: any) {
    console.error("Confirm guest details error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
