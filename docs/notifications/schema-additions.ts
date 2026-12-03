// @ts-nocheck — copy-paste snippet: schema.ts me append karne ke liye hai,
// standalone file nahi. Isliye typecheck se bahar rakha gaya hai.
// ─── Notifications — schema additions ───────────────────────────────
// Destination: append to `schema.ts` (after `walletTransactions`).
// Migration SQL: drizzle/0003_notifications.sql (same tables).
// Koi existing table change NAHI — sirf 2 nayi tables.

import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// Ek row = ek device (ek user ke kai devices ho sakte hain).
// FCM token hi device ki pehchan hai; token badle to nayi row,
// purana token FCM ke "invalid token" jawab par delete hota hai.
export const pushSubscriptions = pgTable(
  "push_subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    // 'android' (Capacitor app, FCM) | 'web' (browser, FCM web push)
    platform: text("platform").notNull().default("android"),
    // FCM registration token — secret jaisa treat karein, kabhi log me pura na chhaapein.
    fcmToken: text("fcm_token").notNull(),
    // User ki chuni hui bhasha (10 me se ek) — users.language se copy hoti hai.
    language: text("language").notNull().default("hi"),
    // User ki rashi — /api/daily ka sign key: Mesh, Vrishabh, ... Meen.
    // Kundli (charts.data moonSign) se auto-bharti hai, user Settings me badal sakta hai.
    rashi: text("rashi"),
    // Daily notification ON/OFF — user ka faisla, turant asar.
    enabled: boolean("enabled").notNull().default(true),
    // Subah ka samay "HH:MM" (Asia/Kolkata). v1 me server 07:00 bhejta hai;
    // app me Local Notifications isi samay par chalte hain.
    notifyTime: text("notify_time").notNull().default("07:00"),
    // Dedupe: is device ko aakhri baar kis date (YYYY-MM-DD, IST) bheja gaya.
    lastSentDate: text("last_sent_date"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tokenIdx: uniqueIndex("push_subscriptions_token_idx").on(table.fcmToken),
    userIdx: index("push_subscriptions_user_idx").on(table.userId),
  })
);

// Har bheja gaya notification ek row — dedupe + audit (din me max 1/user).
// 'daily' = subah ka rashifal, 'test' = user ka apna test.
export const notificationLog = pgTable(
  "notification_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    // YYYY-MM-DD (Asia/Kolkata)
    date: text("date").notNull(),
    rashi: text("rashi"),
    language: text("language"),
    kind: text("kind").notNull().default("daily"),
    status: text("status").notNull().default("sent"), // 'sent' | 'failed' | 'skipped'
    sentAt: timestamp("sent_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userDateIdx: uniqueIndex("notification_log_user_date_kind_idx").on(
      table.userId,
      table.date,
      table.kind
    ),
  })
);
