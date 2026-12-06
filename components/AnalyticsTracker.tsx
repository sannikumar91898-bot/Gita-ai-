"use client";
// Har page view ko anonymous count karta hai — koi personal data nahi,
// koi user id nahi, koi cookie nahi. Root layout me AppProvider ke andar
// mount hota hai, isliye 10 bhashaon ke har page par chalta hai.
// Login/guest dono ke views gine jaate hain — sirf counts, log nahi.
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { toolFromPath } from "@/lib/analytics-events";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastRef.current === pathname) return;
    lastRef.current = pathname;
    try {
      const tool = toolFromPath(pathname);
      const event = tool === "wallet" ? "wallet_view" : "page_view";
      const body = JSON.stringify({
        event,
        tool:
          tool === "wallet" || tool === "home" || tool === null ? null : tool,
        path: pathname.split("?")[0].slice(0, 200),
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/analytics",
          new Blob([body], { type: "application/json" })
        );
      } else {
        void fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        });
      }
    } catch {
      // ignore — analytics kabhi UI ko nahi todta
    }
  }, [pathname]);

  return null;
}
