// app/api/auth/logout-all/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUser, destroyAllSessions } from "@/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// SECURITY: "Sabhi device se logout" — user ke saare sessions (is
// phone/browser ke alawa baki sab device bhi) ek saath delete kar do.
// Sirf login kiya hua user hi apne sessions delete kar sakta hai.
// (Ek device ka logout /api/auth/logout se hota hai, woh alag hai.)
export async function POST() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await destroyAllSessions(user.id);

    // Is browser ki cookie bhi turant khatm karo.
    const cookieStore = await cookies();
    cookieStore.set({
      name: "gita_session",
      value: "",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: new Date(0),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Logged out from all devices successfully.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("[LogoutAll] Error:", error?.message);
    return NextResponse.json(
      { error: "Logout failed. Please try again." },
      { status: 500 }
    );
  }
}
