import { db } from "@/index";
import { sql } from "drizzle-orm";
import {
  ANALYTICS_TOOLS,
  READONLY_TOOLS,
  TOOL_LABELS,
  type AnalyticsTool,
} from "./analytics-events";
import { ensureFunnelEventsTable } from "./analytics-log";

// Private funnel summary — dashboard page aur /api/analytics GET dono
// yahi ek function use karte hain, taaki dono jagah number ek jaise rahen.
//
// NAYA data (funnel_events): sirf is feature ke live hone ke din se.
// PEHLE ka hisaab (backfill): jo tables pehle se dated rows likhti hain
// (charts, wallet_transactions, conversations, payments, subscriptions)
// unse nikalta hai. Page views / starts / drops ka pehle ka koi record
// nahi hai — woh wapas nahi aayega.

export type ToolFunnel = {
  tool: AnalyticsTool;
  label: string;
  views: number;
  starts: number;
  completes: number;
  dropped: number;
};

export type FunnelSummary = {
  days: number;
  since: string;
  funnelAvailable: boolean;
  tools: ToolFunnel[];
  walletViews: number;
  rechargeClicks: number;
  premiumClicks: number;
  payments: { success: number; failed: number };
  premium: { active: number; total: number };
  backfill: {
    kundliCompleted: number;
    matchingPaid: number;
    palmistryPaid: number;
    facePaid: number;
    chatStarted: number;
    totals: {
      freeKundliUsed: number;
      matchingCount: number;
      freePalmScansUsed: number;
      freeFaceScansUsed: number;
      freeMessagesUsed: number;
    };
  };
};

type Rows = Array<Record<string, unknown>>;

async function queryRows(query: ReturnType<typeof sql>): Promise<Rows> {
  const res = (await db.execute(query)) as unknown as { rows?: Rows };
  return Array.isArray(res?.rows) ? res.rows : [];
}

function num(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

async function countOne(query: ReturnType<typeof sql>): Promise<number> {
  const rows = await queryRows(query);
  return num(rows[0]?.n);
}

export async function getFunnelSummary(days: number): Promise<FunnelSummary> {
  const safeDays = days === 30 ? 30 : 7;
  const since = new Date(Date.now() - safeDays * 24 * 60 * 60 * 1000);
  const emptyTools: ToolFunnel[] = ANALYTICS_TOOLS.map((tool) => ({
    tool,
    label: TOOL_LABELS[tool],
    views: 0,
    starts: 0,
    completes: 0,
    dropped: 0,
  }));

  const summary: FunnelSummary = {
    days: safeDays,
    since: since.toISOString(),
    funnelAvailable: false,
    tools: emptyTools,
    walletViews: 0,
    rechargeClicks: 0,
    premiumClicks: 0,
    payments: { success: 0, failed: 0 },
    premium: { active: 0, total: 0 },
    backfill: {
      kundliCompleted: 0,
      matchingPaid: 0,
      palmistryPaid: 0,
      facePaid: 0,
      chatStarted: 0,
      totals: {
        freeKundliUsed: 0,
        matchingCount: 0,
        freePalmScansUsed: 0,
        freeFaceScansUsed: 0,
        freeMessagesUsed: 0,
      },
    },
  };

  // ---- Naya funnel data (table na ho to yahin ban jati hai) ----
  try {
    await ensureFunnelEventsTable();
    const rows = await queryRows(sql`
      SELECT tool, event, COUNT(*)::int AS n FROM funnel_events
      WHERE created_at >= NOW() - (${safeDays} * INTERVAL '1 day')
      GROUP BY tool, event
    `);
    summary.funnelAvailable = true;
    const byTool = new Map<string, ToolFunnel>();
    for (const t of summary.tools) byTool.set(t.tool, t);
    for (const row of rows) {
      const event = String(row.event ?? "");
      const n = num(row.n);
      if (event === "wallet_view") summary.walletViews += n;
      if (event === "recharge_click") summary.rechargeClicks += n;
      if (event === "premium_click") summary.premiumClicks += n;
      const tool = typeof row.tool === "string" ? row.tool : null;
      if (!tool || !byTool.has(tool)) continue;
      const t = byTool.get(tool)!;
      if (event === "page_view") t.views += n;
      if (event === "tool_start") t.starts += n;
      if (event === "tool_complete") t.completes += n;
    }
  } catch {
    // Migration abhi nahi lagi — funnel zeros + warning dikhega.
    summary.funnelAvailable = false;
  }

  // ---- Pehle ka hisaab (backfill, dated rows se) ----
  try {
    const [charts, walletRows, convs, pays, subs] = await Promise.all([
      countOne(sql`SELECT COUNT(*)::int AS n FROM charts WHERE created_at >= NOW() - (${safeDays} * INTERVAL '1 day')`),
      queryRows(sql`SELECT kind, COUNT(*)::int AS n FROM wallet_transactions WHERE created_at >= NOW() - (${safeDays} * INTERVAL '1 day') GROUP BY kind`),
      countOne(sql`SELECT COUNT(*)::int AS n FROM conversations WHERE created_at >= NOW() - (${safeDays} * INTERVAL '1 day')`),
      queryRows(sql`SELECT status, COUNT(*)::int AS n FROM payments WHERE created_at >= NOW() - (${safeDays} * INTERVAL '1 day') GROUP BY status`),
      queryRows(sql`SELECT status, COUNT(*)::int AS n FROM subscriptions GROUP BY status`),
    ]);
    summary.backfill.kundliCompleted = charts;
    summary.backfill.chatStarted = convs;
    for (const row of walletRows) {
      const kind = String(row.kind ?? "");
      if (kind === "matching") summary.backfill.matchingPaid = num(row.n);
      if (kind === "palmistry") summary.backfill.palmistryPaid = num(row.n);
      if (kind === "face-reading") summary.backfill.facePaid = num(row.n);
    }
    for (const row of pays) {
      if (String(row.status) === "paid") summary.payments.success = num(row.n);
      if (String(row.status) === "failed") summary.payments.failed = num(row.n);
    }
    for (const row of subs) {
      summary.premium.total += num(row.n);
      if (String(row.status) === "active") summary.premium.active = num(row.n);
    }
    const totals = await queryRows(sql`SELECT COALESCE(SUM(free_kundli_used), 0)::int AS fk, COALESCE(SUM(matching_count), 0)::int AS mc, COALESCE(SUM(free_palm_scans_used), 0)::int AS fp, COALESCE(SUM(free_face_scans_used), 0)::int AS ff, COALESCE(SUM(free_messages_used), 0)::int AS fm FROM users`);
    const t0 = totals[0] ?? {};
    summary.backfill.totals = {
      freeKundliUsed: num(t0.fk),
      matchingCount: num(t0.mc),
      freePalmScansUsed: num(t0.fp),
      freeFaceScansUsed: num(t0.ff),
      freeMessagesUsed: num(t0.fm),
    };
  } catch {
    // Backfill na mile to zeros — dashboard phir bhi khulta hai.
  }

  // ---- Poora kiya = naya events + pehle ka dated hisaab ----
  // (Palm/Matching/Face ka dated backfill sirf PAID wala hai — free
  // scans ki date kahin likhi hi nahi, sirf users-table total hai.)
  const datedComplete: Record<string, number> = {
    kundli: summary.backfill.kundliCompleted,
    matching: summary.backfill.matchingPaid,
    palmistry: summary.backfill.palmistryPaid,
    "face-reading": summary.backfill.facePaid,
    chat: summary.backfill.chatStarted,
  };
  for (const t of summary.tools) {
    t.completes += datedComplete[t.tool] ?? 0;
    if ((READONLY_TOOLS as readonly string[]).includes(t.tool)) {
      // Padhne wale tool: kholna hi start + poora hona hai.
      t.starts = t.views;
      t.completes = t.views;
    }
    t.dropped = Math.max(0, t.starts - t.completes);
  }

  return summary;
}
