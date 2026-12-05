// app/api/payment/create-order/route.ts
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getUser } from "@/auth";
import { db } from "@/index";
import { payments } from "@/schema";

// Recharge packs stay as-is: 11 / 21 / 51 / 101 / 121 / 151. Guru
// Dakshina is NO longer paid through this route — it has its own
// /api/dakshina/* flow and its own ledger (SANNI 2026-12-05), so a
// donation can never be credited to the wallet by mistake. The
// 1–1,00,000 range below is kept only for backwards compatibility
// with older clients; the wallet page only sends pack amounts here.
// The 10% bonus on ₹51+ is computed from the amount itself in
// verify + webhook, so packs are credited correctly with no change.

export async function POST(req: Request) {
  try {
    // 1. Check User Login
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please login again." }, { status: 401 });
    }

    // 2. Check Environment Variables (Asli issue yahan hota hai aksar)
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      console.error("❌ ERROR: Razorpay Keys missing in Render Environment Variables");
      return NextResponse.json({ error: "Payment gateway config missing." }, { status: 500 });
    }

    // 3. Parse and Validate Amount — a recharge pack amount. The
    // 1–1,00,000 range is kept for backwards compatibility with older
    // clients (Dakshina used to come through here); the wallet page
    // only sends pack amounts now.
    const { amount } = await req.json();
    const amountNum = Number(amount);
    const isValidAmount =
      Number.isInteger(amountNum) && amountNum >= 1 && amountNum <= 100000;
    if (!isValidAmount) {
      return NextResponse.json({ error: "Invalid amount. Please enter an amount between ₹1 and ₹1,00,000." }, { status: 400 });
    }

    // 4. Initialize Razorpay
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const options = {
      amount: Number(amount) * 100, // Convert to paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    // 5. Create Order on Razorpay (Alag Try-Catch taaki exact error mile)
    let order;
    try {
      order = await razorpay.orders.create(options);
    } catch (razorpayError: any) {
      console.error("❌ RAZORPAY API ERROR:", razorpayError);
      return NextResponse.json({ 
        error: "Razorpay API failed. Check KYC or Keys.",
        details: razorpayError?.error?.description || razorpayError.message 
      }, { status: 502 });
    }

    // 6. Save to Database (Alag Try-Catch taaki pata chale table bani hai ya nahi)
    try {
      await db.insert(payments).values({
        userId: user.id,
        orderId: order.id,
        amountPaise: Number(order.amount),
        status: "created",
      });
    } catch (dbError: any) {
      console.error("❌ DATABASE INSERT ERROR:", dbError);
      return NextResponse.json({ 
        error: "Database error. Did you run npx drizzle-kit push?",
        details: dbError.message 
      }, { status: 500 });
    }

    // 7. Success Response
    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      key: keyId,
    });

  } catch (error: any) {
    // 8. Fallback Catch
    console.error("❌ UNEXPECTED SERVER ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  }
}