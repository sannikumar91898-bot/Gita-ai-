import { db } from "@/index";
import { sql } from "drizzle-orm";
import {
  isAnalyticsEvent,
  isAnalyticsTool,
  type AnalyticsEvent,
  type AnalyticsTool,
} from "./analytics-events";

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
    await db.execute(
      sql`INSERT INTO funnel_events (event, tool, path) VALUES (${event}, ${tool}, ${cleanPath})`
    );
  } catch {
    // Analytics kabhi feature ko nahi todta — chupchaap skip.
  }
}
