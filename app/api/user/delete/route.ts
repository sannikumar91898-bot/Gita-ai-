// app/api/user/delete/route.ts
// DELETE the signed-in user's account for real:
//  - Firebase Auth user (looked up by email — the DB stores no Firebase UID)
//  - DB user row; sessions, birth details, charts, chats, payments and
//    wallet ledger rows cascade, support tickets keep a null userId.
// If the Firebase lookup fails (phone-only account, Admin SDK not
// configured), the DB delete still proceeds and the failure is logged —
// the user must not be left thinking the account is gone when it is not,
// so the client only shows success when this route returns ok.
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getUser, destroySession } from "@/auth";
import { db } from "@/index";
import { users } from "@/schema";
import { getAdminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function DELETE() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Best-effort Firebase Auth deletion. Phone-only accounts store the
    // phone number in the email column, so the lookup is skipped for them.
    if (user.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      try {
        const adminAuth = getAdminAuth();
        const fbUser = await adminAuth.getUserByEmail(user.email);
        await adminAuth.deleteUser(fbUser.uid);
      } catch (e: any) {
        console.warn(
          "[DELETE /api/user/delete] Firebase user not deleted:",
          e?.message
        );
      }
    }

    // Destroy the session first so the cookie is cleared even if the
    // row delete below were to fail; the user row delete cascades any
    // remaining sessions.
    await destroySession();
    await db.delete(users).where(eq(users.id, user.id));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[DELETE /api/user/delete] Error:", error?.message);
    return NextResponse.json(
      { error: "Unable to delete account. Please try again." },
      { status: 500 }
    );
  }
}
