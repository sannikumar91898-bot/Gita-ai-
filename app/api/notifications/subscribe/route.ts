// app/api/notifications/subscribe/route.ts
// Device ka FCM token save karein. Login zaroori (session cookie se getUser).
// Token ek device ki pehchan hai — bina login ke token ka matlab nahi.
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { pushSubscriptions, users } from "@/schema";
import { isDailySignKey } from "@/lib/daily-notify";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const LANGS = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Login required." }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const token = typeof body?.token === "string" ? body.token.trim() : "";
  if (token.length < 20) {
    return NextResponse.json({ error: "Invalid push token." }, { status: 400 });
  }
  const platform = body?.platform === "web" ? "web" : "android";
  const language = LANGS.includes(body?.language) ? body.language : user.language || "hi";
  const rashi = isDailySignKey(body?.rashi) ? body.rashi : null;
  const notifyTime =
    typeof body?.notifyTime === "string" && /^(0[6-9]|1[0-2]):[0-5][0-9]$/.test(body.notifyTime)
      ? body.notifyTime
      : "07:00";

  // Ek token = ek device. Pehle se hai to uski prefs update karein.
  const existing = await db
    .select()
    .from(pushSubscriptions)
    .where(eq(pushSubscriptions.fcmToken, token))
    .limit(1);
  if (existing[0]) {
    await db
      .update(pushSubscriptions)
      .set({ userId: user.id, platform, language, rashi, notifyTime, updatedAt: new Date() })
      .where(eq(pushSubscriptions.id, existing[0].id));
    return NextResponse.json({ ok: true, updated: true });
  }
  await db.insert(pushSubscriptions).values({
    userId: user.id,
    platform,
    fcmToken: token,
    language,
    rashi,
    notifyTime,
    enabled: true,
  });
  // User ki bhasha bhi sync rakhein (agar pehle se nahi set thi).
  if (language && user.language !== language) {
    await db.update(users).set({ language }).where(eq(users.id, user.id));
  }
  return NextResponse.json({ ok: true, created: true });
}

// Logout / app uninstall par token hatana — client logout par call karein.
export async function DELETE(request: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Login required." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const token = typeof body?.token === "string" ? body.token.trim() : "";
  if (!token) return NextResponse.json({ error: "Token required." }, { status: 400 });
  await db.delete(pushSubscriptions).where(eq(pushSubscriptions.fcmToken, token));
  return NextResponse.json({ ok: true });
}
