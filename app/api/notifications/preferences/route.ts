// app/api/notifications/preferences/route.ts
// User ki notification prefs — GET padhe, POST badle.
// ON/OFF yahin se turant asar karta hai: band = agle cron me bhejega nahi.
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { pushSubscriptions } from "@/schema";
import { isDailySignKey } from "@/lib/daily-notify";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Login required." }, { status: 401 });
  const rows = await db
    .select()
    .from(pushSubscriptions)
    .where(eq(pushSubscriptions.userId, user.id));
  if (!rows.length) {
    return NextResponse.json({
      enabled: false,
      subscribed: false,
      language: user.language || "hi",
      rashi: null,
      notifyTime: "07:00",
      devices: 0,
    });
  }
  const first = rows[0];
  return NextResponse.json({
    enabled: rows.some((r) => r.enabled),
    subscribed: true,
    language: first.language,
    rashi: first.rashi,
    notifyTime: first.notifyTime,
    devices: rows.length,
  });
}

export async function POST(request: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Login required." }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (typeof body?.enabled === "boolean") updates.enabled = body.enabled;
  if (typeof body?.notifyTime === "string" && /^(0[6-9]|1[0-2]):[0-5][0-9]$/.test(body.notifyTime)) {
    updates.notifyTime = body.notifyTime;
  }
  if (isDailySignKey(body?.rashi)) updates.rashi = body.rashi;
  if (typeof body?.language === "string") updates.language = body.language;
  const rows = await db
    .update(pushSubscriptions)
    .set(updates)
    .where(eq(pushSubscriptions.userId, user.id))
    .returning({ id: pushSubscriptions.id });
  return NextResponse.json({ ok: true, updatedDevices: rows.length });
}
