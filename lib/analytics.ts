// Client-side funnel helper — kabhi throw nahi karta, page ko nahi rokta.
// Sirf anonymous event bhejta hai: event naam + tool + page path.
// Naam, phone, email, DOB, birth details, chat text — kuch nahi.
import {
  isAnalyticsEvent,
  type AnalyticsEvent,
  type AnalyticsTool,
} from "./analytics-events";

export function trackEvent(
  event: AnalyticsEvent,
  tool: AnalyticsTool | null = null
): void {
  try {
    if (!isAnalyticsEvent(event)) return;
    if (typeof window === "undefined") return;
    const body = JSON.stringify({
      event,
      tool,
      path: window.location.pathname.split("?")[0].slice(0, 200),
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/analytics",
        new Blob([body], { type: "application/json" })
      );
      return;
    }
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // ignore — analytics kabhi UI ko nahi todta
  }
}
