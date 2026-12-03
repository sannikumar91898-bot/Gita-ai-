// lib/push-admin.ts
// Server-side FCM sender. Firebase Admin wahi project, wahi service
// account (FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY)
// jo lib/firebase-admin.ts Auth ke liye use karta hai — koi naya account nahi.
// FCM free hai. Token kabhi pura log nahi hota (sirf aakhri 6 chars).
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getMessaging, type Messaging } from "firebase-admin/messaging";

let app: App | undefined;
let messaging: Messaging | undefined;

function getAdminApp(): App {
  if (app) return app;
  if (getApps().length > 0) {
    app = getApps()[0];
    return app;
  }
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Firebase Admin env vars missing: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY"
    );
  }
  privateKey = privateKey.replace(/\\n/g, "\n").replace(/"/g, "").trim();
  const keyBody = privateKey
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const keyLines = keyBody.match(/.{1,64}/g) || [];
  privateKey =
    "-----BEGIN PRIVATE KEY-----\n" + keyLines.join("\n") + "\n-----END PRIVATE KEY-----\n";
  app = initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
  return app;
}

export function getAdminMessaging(): Messaging {
  if (!messaging) messaging = getMessaging(getAdminApp());
  return messaging;
}

export type PushMessage = {
  token: string;
  title: string;
  body: string;
  url: string;
  lang: string;
  date: string;
};

/** Ek device ko bhejein. Result: ok, ya invalid-token (uninstalled app). */
export async function sendPush(
  msg: PushMessage
): Promise<{ ok: boolean; invalidToken?: boolean; error?: string }> {
  try {
    await getAdminMessaging().send({
      token: msg.token,
      notification: { title: msg.title, body: msg.body },
      data: {
        type: "daily",
        url: msg.url,
        lang: msg.lang,
        date: msg.date,
        click_action: "FLUTTER_NOTIFICATION_CLICK",
      },
      android: { priority: "high", notification: { channelId: "daily-rashifal", sound: "default" } },
      apns: { payload: { aps: { sound: "default" } } },
      webpush: { notification: { icon: "/icon-192.png" } },
    });
    return { ok: true };
  } catch (err: any) {
    const code = String(err?.code ?? "");
    if (
      code.includes("registration-token-not-registered") ||
      code.includes("invalid-registration-token")
    ) {
      return { ok: false, invalidToken: true };
    }
    return { ok: false, error: code || String(err?.message ?? err) };
  }
}

/** Batch (max 500 ek baar me) — cron job isi ko use karta hai. */
export async function sendPushBatch(messages: PushMessage[]): Promise<{
  sent: number;
  failed: number;
  invalidTokens: string[];
}> {
  let sent = 0;
  let failed = 0;
  const invalidTokens: string[] = [];
  for (let i = 0; i < messages.length; i += 500) {
    const chunk = messages.slice(i, i + 500);
    const res = await getAdminMessaging().sendEach(
      chunk.map((m) => ({
        token: m.token,
        notification: { title: m.title, body: m.body },
        data: { type: "daily", url: m.url, lang: m.lang, date: m.date },
        android: { priority: "high", notification: { channelId: "daily-rashifal", sound: "default" } },
      }))
    );
    res.responses.forEach((r, idx) => {
      if (r.success) sent += 1;
      else {
        failed += 1;
        const code = String((r.error as any)?.code ?? "");
        if (code.includes("registration-token-not-registered") || code.includes("invalid-registration-token")) {
          invalidTokens.push(chunk[idx].token);
        }
      }
    });
  }
  return { sent, failed, invalidTokens };
}
