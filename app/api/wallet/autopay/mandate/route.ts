// POST /api/wallet/autopay/mandate — mandate registration order.
// User Checkout me UPI PIN/OTP se permission deta hai; pehla debit
// chuna pack hai jo wallet recharge banega.
import { NextResponse } from "next/server";
import { getUser } from "@/auth";
import { createMandateOrder } from "@/lib/auto-recharge-engine";
import { isAutoRechargePack, AUTO_RECHARGE_DEFAULT_AMOUNT_PAISE } from "@/lib/auto-recharge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await getUser();
  if (!user || user.isGuest)
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  const body: any = await request.json().catch(() => ({}));
  const amountPaise = isAutoRechargePack(body?.amountPaise)
    ? body.amountPaise
    : AUTO_RECHARGE_DEFAULT_AMOUNT_PAISE;
  try {
    const result = await createMandateOrder(
      { id: user.id, email: user.email ?? null, name: user.name ?? null },
      amountPaise
    );
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[auto-recharge] mandate order failed:", error?.message);
    return NextResponse.json(
      { error: "Mandate abhi shuru nahi ho paya. Thodi der baad try karein." },
      { status: 502 }
    );
  }
}
