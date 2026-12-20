import { db } from "@/index";
import { sql } from "drizzle-orm";
import {
  isAnalyticsEvent,
  isAnalyticsTool,
  type AnalyticsEvent,
  type AnalyticsTool,
} from "./analytics-events";

// Idempotent bootstrap (wahi statements jo drizzle/0008 me hain):
// deploy ke turant baad analytics kaam kare, chahe migration file
// production DB par haath se lagi ho ya na lagi ho — bilkul
// user-reviews / wallet-autopay wale pattern par. Ek instance me
// ek hi baar chalta hai; DB DDL mana kare to chupchaap false.
let funnelTableReady: Promise<boolean> | null = null;

export function ensureFunnelEventsTable(): Promise<boolean> {
  if (!funnelTableReady) {
    funnelTableReady = (async () => {
      try {
        await db.execute(sql`CREATE TABLE IF NOT EXISTS public.funnel_events (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          event TEXT NOT NULL,
          tool TEXT,
          path TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          CONSTRAINT funnel_events_event_check CHECK (event IN ('page_view', 'tool_start', 'tool_complete', 'wallet_view', 'recharge_click', 'premium_click', 'payment_success', 'payment_failed'))
        )`);
        await db.execute(sql`CREATE INDEX IF NOT EXISTS funnel_events_tool_created_idx ON public.funnel_events (tool, created_at)`);
        await db.execute(sql`CREATE INDEX IF NOT EXISTS funnel_events_event_created_idx ON public.funnel_events (event, created_at)`);
        return true;
      } catch {
        funnelTableReady = null;
        return false;
      }
    })();
  }
  return funnelTableReady;
}

// Server-side funnel log — kabhi throw nahi karta, kabhi caller
// request ko fail nahi karta. Sirf allowlist wale event/tool likhe
// jaate hain. Path me query string kabhi nahi (query me personal
// data ho sakti hai — jaise ?name=...). Koi user id / IP / personal
// data is table me kabhi nahi likha jaata.
export async function logFunnelEvent(
  event: AnalyticsEvent,
  tool: AnalyticsTool | null,
  path?: string | null
): Promise<void> {
  try {
    if (!isAnalyticsEvent(event)) return;
    if (tool !== null && !isAnalyticsTool(tool)) return;
    const cleanPath =
      typeof path === "string" ? path.split("?")[0].slice(0, 200) : null;
    await ensureFunnelEventsTable();
    await db.execute(
      sql`INSERT INTO funnel_events (event, tool, path) VALUES (${event}, ${tool}, ${cleanPath})`
    );
  } catch {
    // Analytics kabhi feature ko nahi todta — chupchaap skip.
  }
}
