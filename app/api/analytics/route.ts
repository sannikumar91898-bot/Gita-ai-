import { NextResponse } from "next/server";
import { db } from "@/index";
import { sql } from "drizzle-orm";
import { getUser } from "@/auth";
import { getClientIp, rateLimit } from "@/rate-limit";
import {
  isAnalyticsEvent,
  isAnalyticsTool,
} from "@/lib/analytics-events";
import { getFunnelSummary } from "@/lib/analytics-summary";
import { ensureFunnelEventsTable } from "@/lib/analytics-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/analytics — anonymous funnel event likho.
// Koi login nahi chahiye (guest views bhi gine jaane chahiye), koi
// personal data accept hi nahi hota: sirf allowlist event + tool + path.
// Rate limit: 30/min per IP. DB down ho to bhi 200 { ok:false } —
// client kabhi retry-storm nahi karta, page kabhi nahi toot-ta.
export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!rateLimit(`analytics:${ip}`, 30, 60_000)) {
      return NextResponse.json({ ok: false, error: "too_many" }, { status: 429 });
    }
    const body: unknown = await request.json().catch(() => null);
    const event = (body as { event?: unknown } | null)?.event;
    const toolRaw = (body as { tool?: unknown } | null)?.tool ?? null;
    const pathRaw = (body as { path?: unknown } | null)?.path;
    if (!isAnalyticsEvent(event)) {
      return NextResponse.json({ ok: false, error: "bad_event" }, { status: 400 });
    }
    if (toolRaw !== null && !isAnalyticsTool(toolRaw)) {
      return NextResponse.json({ ok: false, error: "bad_tool" }, { status: 400 });
    }
    const path =
      typeof pathRaw === "string" ? pathRaw.split("?")[0].slice(0, 200) : null;
    await ensureFunnelEventsTable();
    await db.execute(
      sql`INSERT INTO funnel_events (event, tool, path) VALUES (${event}, ${toolRaw}, ${path})`
    );
    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

// GET /api/analytics — sirf SANNI (admin) ke liye summary JSON.
// Bina login 401; login ke baad bhi email ANALYTICS_ADMIN_EMAIL se
// match nahi kiya to 404 (dashboard hai hi nahi — aisa dikhaya jaata hai).
export async function GET(request: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "login_required" }, { status: 401 });
  }
  const adminEmail = process.env.ANALYTICS_ADMIN_EMAIL;
  if (!adminEmail || user.email !== adminEmail) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }
  const url = new URL(request.url);
  const days = url.searchParams.get("days") === "30" ? 30 : 7;
  const summary = await getFunnelSummary(days);
  return NextResponse.json({ ok: true, ...summary });
}
