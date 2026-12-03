// app/api/notifications/test/route.ts
// Sirf apne device par 1 test notification — kisi aur user ko kuch nahi jaata.
// Settings me "Test karein" button isi ko call karta hai.
// Din me max 3 test per user (spam rokne ke liye).
import { NextResponse } from "next/server";
import { eq, and, gte } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { pushSubscriptions, notificationLog } from "@/schema";
import { getDailyReading, buildDailyNotification, todayIST, isDailySignKey } from "@/lib/daily-notify";
import { sendPush } from "@/lib/push-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Login required." }, { status: 401 });

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const testsToday = await db
    .select()
    .from(notificationLog)
    .where(
      and(
        eq(notificationLog.userId, user.id),
        eq(notificationLog.kind, "test"),
        gte(notificationLog.sentAt, todayStart)
      )
    );
  if (testsToday.length >= 3) {
    return NextResponse.json({ error: "Test limit reached for today (3)." }, { status: 429 });
  }

  const subs = await db
    .select()
    .from(pushSubscriptions)
    .where(eq(pushSubscriptions.userId, user.id))
    .limit(1);
  if (!subs[0]) {
    return NextResponse.json({ error: "No device subscribed. Enable notifications first." }, { status: 400 });
  }
  const sub = subs[0];
  const rashi = isDailySignKey(sub.rashi) ? sub.rashi : "Mesh";
  const reading = await getDailyReading(
    process.env.NEXT_PUBLIC_APP_URL || "https://www.gitatalk.in",
    rashi,
    sub.language || "hi"
  );
  if (!reading) return NextResponse.json({ error: "Reading unavailable." }, { status: 500 });

  const built = buildDailyNotification(rashi, sub.language || "hi", reading);
  const res = await sendPush({
    token: sub.fcmToken,
    title: `🔔 Test — ${built.title}`,
    body: built.body,
    url: built.url,
    lang: sub.language || "hi",
    date: todayIST(),
  });
  await db.insert(notificationLog).values({
    userId: user.id, date: todayIST(), rashi, language: sub.language,
    kind: "test", status: res.ok ? "sent" : "failed",
  }).onConflictDoNothing();
  if (res.invalidToken) {
    await db.delete(pushSubscriptions).where(eq(pushSubscriptions.fcmToken, sub.fcmToken));
  }
  return NextResponse.json({ ok: res.ok, error: res.error });
}
