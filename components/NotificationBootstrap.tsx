// components/NotificationBootstrap.tsx
// App kholne par (login ke baad) kal subah ka local notification refresh karein.
// - Web par kuch nahi karta (scheduleLocalDaily web par no-op hai).
// - Prefs band hon ya rashi na chuni ho to kuch nahi karta.
// - Permission yahan NAHI maanga jaata — sirf tab jab user Settings me ON kare.
"use client";

import { useEffect, useRef } from "react";
import { useApp } from "../app/Providers";
import { readLocalPrefs, scheduleLocalDaily } from "@/lib/push-client";

export default function NotificationBootstrap() {
  const { me, loading } = useApp();
  const doneRef = useRef(false);

  useEffect(() => {
    if (loading || doneRef.current) return;
    doneRef.current = true;
    // Sirf logged-in user ke liye; guest ka local pref bhi ho to bhi chalega,
    // lekin rashi + bhasha profile se aani chahiye — isliye me check karte hain.
    if (!me?.user || me.user.isGuest) return;
    const prefs = readLocalPrefs();
    if (!prefs?.enabled || !prefs.rashi) return;
    scheduleLocalDaily(prefs).catch(() => {});
  }, [loading, me]);

  return null;
}
