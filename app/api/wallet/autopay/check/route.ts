// POST /api/wallet/autopay/check — logged-in user ka apna threshold
// check (wallet page load par). Balance ₹2 se kam + active mandate
// ho to debit trigger hota hai; Razorpay 24h notice bhejta hai.
import { NextResponse } from "next/server";
import { getUser } from "@/auth";
import { maybeTriggerAutoRecharge } from "@/lib/auto-recharge-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const user = await getUser();
  if (!user || user.isGuest)
    return NextResponse.json({ triggered: false, reason: "login_required" });
  try {
    return NextResponse.json(await maybeTriggerAutoRecharge(user.id));
  } catch (error: any) {
    console.error("[auto-recharge] check failed:", error?.message);
    return NextResponse.json({ triggered: false, reason: "error" });
  }
}
