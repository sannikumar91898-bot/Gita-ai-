// lib/push-client.ts
// Client-side notifications — 2 phase:
//  Phase 1 (LOCAL, koi key nahi chahiye): @capacitor/local-notifications.
//    App khud roz subah user ke samay par notification dikhata hai.
//    Content /api/daily se (focus text static hai; shubh ank kal ki date
//    se wahi seed formula lagakar nikaala jaata hai jo server use karta hai).
//  Phase 2 (REMOTE, FCM): @capacitor/push-notifications se token lekar
//    /api/notifications/subscribe par save — app band ho tab bhi aayega.
// Dono phase me: permission pehle fayda batakar maanga jaata hai, kabhi
// zabardasti nahi. Guest user (bina login) ko sirf Phase 1 milta hai.
import { Capacitor } from "@capacitor/core";

export type NotifyPrefs = {
  enabled: boolean;
  rashi: string | null; // DailySignKey: Mesh, Vrishabh, ...
  language: string;
  notifyTime: string; // "07:00"
};

const LOCAL_ID = 1001;
const LS_KEY = "gita_notif_prefs";

export function readLocalPrefs(): NotifyPrefs | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as NotifyPrefs) : null;
  } catch {
    return null;
  }
}

export function saveLocalPrefs(prefs: NotifyPrefs): void {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

function timeParts(notifyTime: string): { hour: number; minute: number } {
  const [h, m] = (notifyTime || "07:00").split(":").map(Number);
  return { hour: Number.isFinite(h) ? h : 7, minute: Number.isFinite(m) ? m : 0 };
}

/** Kal ki date (YYYY-MM-DD, IST) — local notification kal subah ke liye. */
function tomorrowIST(): string {
  const now = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Phase 1: kal subah ka local notification schedule karein.
 *  App kholne par har roz dobara schedule hota hai (content fresh rehta hai). */
export async function scheduleLocalDaily(prefs: NotifyPrefs): Promise<{ ok: boolean; reason?: string }> {
  if (!Capacitor.isNativePlatform()) return { ok: false, reason: "web" };
  if (!prefs.enabled || !prefs.rashi) return { ok: false, reason: "disabled-or-no-rashi" };
  try {
    const { LocalNotifications } = await import("@capacitor/local-notifications");
    const perm = await LocalNotifications.requestPermissions();
    if (perm.display !== "granted") return { ok: false, reason: "permission-denied" };

    // Aaj ki reading laayein (focus static hai; kal ka shubh ank seed se).
    const lang = prefs.language || "hi";
    const res = await fetch(`/api/daily?sign=${encodeURIComponent(prefs.rashi)}&lang=${encodeURIComponent(lang)}`);
    if (!res.ok) return { ok: false, reason: "reading-failed" };
    const json = await res.json();
    const reading = json?.reading;
    if (!reading?.focus) return { ok: false, reason: "reading-empty" };

    // Kal ka shubh ank — wahi formula jo /api/daily use karta hai.
    const { luckyNumberFor, buildDailyNotification } = await import("@/lib/daily-notify");
    const tomorrow = tomorrowIST();
    const built = buildDailyNotification(prefs.rashi as any, lang, {
      ...reading,
      luckyNumber: luckyNumberFor(tomorrow, prefs.rashi as any),
    });
    const { hour, minute } = timeParts(prefs.notifyTime);
    await LocalNotifications.cancel({ notifications: [{ id: LOCAL_ID }] });
    await LocalNotifications.schedule({
      notifications: [{
        id: LOCAL_ID,
        title: built.title,
        body: built.body,
        schedule: { on: { hour, minute }, repeats: true, every: "day", allowWhileIdle: true },
        actionTypeId: "OPEN_DAILY",
        extra: { url: built.url },
      }],
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: String((e as Error)?.message ?? e) };
  }
}

export async function cancelLocalDaily(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const { LocalNotifications } = await import("@capacitor/local-notifications");
    await LocalNotifications.cancel({ notifications: [{ id: LOCAL_ID }] });
  } catch {
    // ignore
  }
}

/** Phase 2: FCM token lekar server par save karein (login zaroori). */
export async function registerRemotePush(prefs: NotifyPrefs): Promise<{ ok: boolean; reason?: string }> {
  if (!Capacitor.isNativePlatform()) return { ok: false, reason: "web-use-fcm-web" };
  try {
    const { PushNotifications } = await import("@capacitor/push-notifications");
    const perm = await PushNotifications.requestPermissions();
    if (perm.receive !== "granted") return { ok: false, reason: "permission-denied" };
    await PushNotifications.register();
    return await new Promise((resolve) => {
      const done = (v: { ok: boolean; reason?: string }) => resolve(v);
      PushNotifications.addListener("registration", async (token) => {
        try {
          const res = await fetch("/api/notifications/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              token: token.value, platform: "android",
              language: prefs.language, rashi: prefs.rashi, notifyTime: prefs.notifyTime,
            }),
          });
          done({ ok: res.ok, reason: res.ok ? undefined : "subscribe-failed" });
        } catch {
          done({ ok: false, reason: "subscribe-failed" });
        }
      });
      PushNotifications.addListener("registrationError", () => done({ ok: false, reason: "registration-error" }));
      // Notification par tap → Daily page kholo (deep link data.url me).
      PushNotifications.addListener("pushNotificationActionPerformed", (action) => {
        const url = (action.notification.data as any)?.url as string | undefined;
        if (url) window.location.href = url;
      });
      setTimeout(() => done({ ok: false, reason: "timeout" }), 15000);
    });
  } catch (e) {
    return { ok: false, reason: String((e as Error)?.message ?? e) };
  }
}
