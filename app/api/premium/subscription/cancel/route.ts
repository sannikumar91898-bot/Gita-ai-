// POST /api/premium/subscription/cancel — 1-tap cancel INSIDE
// GitaTalk (SANNI 2026-12-05, RBI/Razorpay verified).
//
// User taps → site Razorpay cancel API call karta hai with
// cancel_at_cycle_end = true → Premium paid period ke end tak
// chalega, uske baad band. No future debit. SANNI ko manually
// kuch nahi karna. User apne bank/UPI app se bhi mandate band kar
// sakta hai — woh option UI me bhi likha hai.
//
// Cancelled subscription dobara start NAHI hoti (Razorpay rule) —
// dobara chahiye to naya subscription lena hoga. Isliye cancel ke
// baad naya subscription banane ka rasta khula rehta hai (create
// API cancelled status ko duplicate nahi manti).
//
// TEST MODE ONLY — koi live mandate cancel nahi hota jab tak live
// keys + live plan_id env me set na hon.
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getUser } from "@/auth";
import { db } from "@/index";
import { premiumSubscriptions } from "@/schema";
import { eq, desc } from "drizzle-orm";
import { DUPLICATE_BLOCKING_STATUSES } from "@/lib/premium-subscription";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please login again." },
        { status: 401 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Payment gateway config missing." },
        { status: 500 }
      );
    }

    const rows = await db
      .select()
      .from(premiumSubscriptions)
      .where(eq(premiumSubscriptions.userId, user.id))
      .orderBy(desc(premiumSubscriptions.createdAt))
      .limit(1);
    const sub = rows[0];

    if (
      !sub ||
      !(DUPLICATE_BLOCKING_STATUSES as string[]).includes(sub.status)
    ) {
      return NextResponse.json(
        { error: "NO_ACTIVE_SUBSCRIPTION" },
        { status: 404 }
      );
    }

    // Pehle se cancel ho chuka (cycle end par band hone wala hai) —
    // dobara Razorpay call karke error nahi karna.
    if (sub.cancelAtCycleEnd) {
      return NextResponse.json({
        alreadyCancelled: true,
        cancelAtCycleEnd: true,
        subscriptionId: sub.razorpaySubscriptionId,
        currentPeriodEnd: sub.currentPeriodEnd
          ? sub.currentPeriodEnd.toISOString()
          : null,
      });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

    // cancel_at_cycle_end = true: abhi band nahi, period end par
    // band. Premium usi period end tak chalega (webhook
    // `subscription.cancelled` aane par clamp hota hai).
    let cancelled;
    try {
      cancelled = await razorpay.subscriptions.cancel(
        sub.razorpaySubscriptionId,
        true
      );
    } catch (razorpayError: any) {
      // Razorpay par pehle se cancelled hai (jaise bank app se band
      // kiya ho) — to DB ko Razorpay se sync karke wahi sach batao.
      const description: string =
        razorpayError?.error?.description || razorpayError?.message || "";
      if (/already cancelled/i.test(description)) {
        try {
          const fresh = await razorpay.subscriptions.fetch(
            sub.razorpaySubscriptionId
          );
          await db
            .update(premiumSubscriptions)
            .set({
              status: fresh.status,
              cancelAtCycleEnd: true,
              cancelledAt: new Date(),
              updatedAt: new Date(),
            })
            .where(eq(premiumSubscriptions.id, sub.id));
        } catch {
          // Sync fail bhi ho to bhi cancel ka jawab do — user ne
          // cancel manga hai, DB flag set karna hi kaafi nahi hota
          // jab Razorpay kehta hai pehle se cancelled hai.
        }
        return NextResponse.json({
          alreadyCancelled: true,
          cancelAtCycleEnd: true,
          subscriptionId: sub.razorpaySubscriptionId,
        });
      }
      console.error("[premium] Razorpay cancel failed:", razorpayError);
      return NextResponse.json(
        {
          error: "Razorpay API failed.",
          details: description,
        },
        { status: 502 }
      );
    }

    await db
      .update(premiumSubscriptions)
      .set({
        // Razorpay cancel_at_cycle_end par status 'active' hi wapas
        // deta hai (period end par 'cancelled' hota hai) — isliye
        // status waisa hi rakho, sirf flag + time set karo.
        status: cancelled.status,
        cancelAtCycleEnd: true,
        cancelledAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(premiumSubscriptions.id, sub.id));

    return NextResponse.json({
      cancelled: true,
      cancelAtCycleEnd: true,
      subscriptionId: sub.razorpaySubscriptionId,
      status: cancelled.status,
      currentPeriodEnd: sub.currentPeriodEnd
        ? sub.currentPeriodEnd.toISOString()
        : null,
    });
  } catch (error: any) {
    console.error("[premium] cancel error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
