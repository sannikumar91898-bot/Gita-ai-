// app/api/notifications/send-daily/route.ts
// Subah ka cron endpoint — Vercel Cron roz 07:00 IST par call karta hai.
// Suraksha: sirf CRON_SECRET (Vercel env) se. Bina secret ke 401.
// Din me max 1/user — notification_log (user, date, kind) unique hai,
// isliye dobara run bhi koi duplicate nahi bhejta.
// ?dryRun=1 → bina bheje batata hai kisko kya jaata (test ke liye).
import { NextResponse } from "next/server";
import { eq, and, desc } from "drizzle-orm";
import { db } from "@/index";
import { users, charts, pushSubscriptions, notificationLog } from "@/schema";
import {
  getDailyReading,
  buildDailyNotification,
  rashiFromChart,
  todayIST,
  isDailySignKey,
  type DailySignKey,
} from "@/lib/daily-notify";
import { sendPushBatch } from "@/lib/push-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

function baseUrl(request: Request): string {
  return (
    process.env.NEXT_PUBLIC_APP_URL ||
    new URL(request.url).origin ||
    "https://www.gitatalk.in"
  );
}

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = request.headers.get("authorization") ?? "";
  // Vercel Cron khud `Bearer <CRON_SECRET>` bhejta hai jab env set ho.
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const dryRun = searchParams.get("dryRun") === "1";
  const date = todayIST();
  const origin = baseUrl(request);

  const subs = await db
    .select()
    .from(pushSubscriptions)
    .where(eq(pushSubscriptions.enabled, true));

  const result = { date, dryRun, considered: subs.length, sent: 0, skipped: 0, failed: 0, noRashi: 0 as number | string[], invalidTokensRemoved: 0 };
  const noRashiUsers: string[] = [];
  const messages: { token: string; title: string; body: string; url: string; lang: string; date: string; userId: string; rashi: DailySignKey }[] = [];

  for (const sub of subs) {
    // Dedupe: aaj pehle hi bhej diya?
    const already = await db
      .select()
      .from(notificationLog)
      .where(
        and(
          eq(notificationLog.userId, sub.userId),
          eq(notificationLog.date, date),
          eq(notificationLog.kind, "daily")
        )
      )
      .limit(1);
    if (already[0]) { result.skipped += 1; continue; }

    // Rashi: pehle user ki chuni hui, phir kundli chart se.
    let rashi: DailySignKey | null = isDailySignKey(sub.rashi) ? sub.rashi : null;
    if (!rashi) {
      const chartRows = await db
        .select()
        .from(charts)
        .where(eq(charts.userId, sub.userId))
        .orderBy(desc(charts.createdAt))
        .limit(1);
      rashi = chartRows[0] ? rashiFromChart(chartRows[0].data) : null;
    }
    if (!rashi) {
      // Galat rashi ko kabhi notification nahi — skip + log.
      noRashiUsers.push(sub.userId);
      await db.insert(notificationLog).values({
        userId: sub.userId, date, rashi: null, language: sub.language,
        kind: "daily", status: "skipped",
      }).onConflictDoNothing();
      result.skipped += 1;
      continue;
    }

    const lang = sub.language || "hi";
    const reading = await getDailyReading(origin, rashi, lang);
    if (!reading) { result.failed += 1; continue; }
    const built = buildDailyNotification(rashi, lang, reading);
    messages.push({ token: sub.fcmToken, title: built.title, body: built.body, url: built.url, lang, date, userId: sub.userId, rashi });
  }

  if (dryRun) {
    return NextResponse.json({
      ...result,
      wouldSend: messages.length,
      sample: messages.slice(0, 3).map((m) => ({ title: m.title, body: m.body, url: m.url, lang: m.lang })),
      noRashiUsers,
    });
  }

  const { sent, failed, invalidTokens } = await sendPushBatch(messages);
  result.sent = sent;
  result.failed = failed;
  result.noRashi = noRashiUsers;

  // Safai: bhej diye gaye log + invalid token (app uninstall) delete.
  for (const m of messages) {
    await db.insert(notificationLog).values({
      userId: m.userId, date, rashi: m.rashi, language: m.lang, kind: "daily", status: "sent",
    }).onConflictDoNothing();
  }
  if (invalidTokens.length) {
    for (const token of invalidTokens) {
      await db.delete(pushSubscriptions).where(eq(pushSubscriptions.fcmToken, token));
    }
    result.invalidTokensRemoved = invalidTokens.length;
  }
  return NextResponse.json(result);
}
