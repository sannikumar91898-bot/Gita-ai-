import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  doublePrecision,
  date,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    googleId: text("google_id").unique(),
    email: text("email").unique(),
    name: text("name"),
    password: text("password"),
    language: text("language").notNull().default("en"),
    isGuest: boolean("is_guest").notNull().default(true),
    trialStartedAt: timestamp("trial_started_at", { withTimezone: true }),
    premiumUntil: timestamp("premium_until", { withTimezone: true }),

    // Free limits
    freeMessagesUsed: integer("free_messages_used").notNull().default(0),
    freePalmScansUsed: integer("free_palm_scans_used").notNull().default(0),
    freeFaceScansUsed: integer("free_face_scans_used").notNull().default(0),
    freeKundliUsed: integer("free_kundli_used").notNull().default(0),
    matchingCount: integer("matching_count").notNull().default(0),

    // Wallet
    walletBalancePaise: integer("wallet_balance_paise").notNull().default(0),

    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    walletBalanceCheck: check(
      "wallet_balance_check",
      sql`${table.walletBalancePaise} >= 0`
    ),
  })
);

export const sessions = pgTable("sessions", {
  token: text("token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const birthDetails = pgTable("birth_details", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  gender: text("gender").default("Not specified"),
  isBirthTimeUnknown: boolean("is_birth_time_unknown").notNull().default(false),
  dob: date("dob").notNull(),
  birthTime: text("birth_time").notNull(),
  birthPlace: text("birth_place").notNull(),
  lat: doublePrecision("lat"),
  lng: doublePrecision("lng"),
  timeZone: text("time_zone").default("Asia/Kolkata"),
  consent: boolean("consent").notNull().default(false),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const charts = pgTable("charts", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  data: jsonb("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const conversations = pgTable("conversations", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull().default("New conversation"),
  topic: text("topic").notNull().default("general"),
  persona: text("persona"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const messages = pgTable("messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  conversationId: uuid("conversation_id")
    .notNull()
    .references(() => conversations.id, { onDelete: "cascade" }),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  role: text("role").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    orderId: text("order_id").notNull().unique(),
    paymentId: text("payment_id").unique(),
    amountPaise: integer("amount_paise").notNull(),
    currency: text("currency").notNull().default("INR"),
    status: text("status").notNull().default("created"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
  },
  (table) => ({
    amountCheck: check("amount_check", sql`${table.amountPaise} > 0`),
    statusCheck: check(
      "status_check",
      sql`${table.status} IN ('created', 'paid', 'failed')`
    ),
  })
);

export const webhookEvents = pgTable("webhook_events", {
  eventId: text("event_id").primaryKey(),
  processedAt: timestamp("processed_at", { withTimezone: true }).notNull().defaultNow(),
});

// Wallet ledger — one row per PAID wallet deduction (₹2 per generation
// for kundli / matching / palmistry / face-reading, see lib/tool-pricing.ts).
// Free generations are NOT recorded here (no money moved). Recharges are
// NOT duplicated here — they already live in the `payments` table
// (status='paid'); the history API merges both sources. A row is only
// written AFTER the generation succeeded, so a refunded/failed charge
// never appears. Chat message charges are NOT recorded (chat files are
// out of scope for this ledger).
export const walletTransactions = pgTable(
  "wallet_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    // Which paid tool was charged: 'kundli' | 'matching' | 'palmistry' | 'face-reading'
    kind: text("kind").notNull(),
    // Signed paise: negative for a deduction (e.g. -200 for one ₹2 generation).
    amountPaise: integer("amount_paise").notNull(),
    // Wallet balance (paise) right after this deduction, when known.
    balanceAfterPaise: integer("balance_after_paise"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userCreatedIdx: index("wallet_transactions_user_created_idx").on(
      table.userId,
      table.createdAt
    ),
  })
);

export const remedies = pgTable("remedies", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull().default("general"),
  completedDates: jsonb("completed_dates").notNull().$type<string[]>().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const palmReadings = pgTable("palm_readings", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  interpretation: text("interpretation").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const aiResponseCache = pgTable(
  "ai_response_cache",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    questionKey: text("question_key").notNull().unique(),
    originalQuestion: text("original_question").notNull(),
    aiAnswer: text("ai_answer").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    questionKeyIdx: index("question_key_idx").on(table.questionKey),
  })
);

export const astrologyKnowledgeBase = pgTable(
  "astrology_knowledge_base",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    category: text("category").notNull(),
    searchKey: text("search_key").notNull().unique(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    searchKeyIdx: index("search_key_idx").on(table.searchKey),
  })
);

export const supportTickets = pgTable("support_tickets", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  email: text("email"),
  category: text("category").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("open"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const astrologerReviews = pgTable(
  "astrologer_reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    persona: text("persona").notNull(),
    reviewerName: text("reviewer_name").notNull(),
    stars: integer("stars").notNull().default(5),
    comment: text("comment").notNull(),
    helpfulCount: integer("helpful_count").notNull().default(0),
    isApproved: boolean("is_approved").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    personaIdx: index("persona_idx").on(table.persona),
    isApprovedIdx: index("is_approved_idx").on(table.isApproved),
  })
);

// ─── Notifications (Daily Rashifal) ─────────────────────────────────────
// Ek row = ek device. FCM token hi device ki pehchan hai; token badle to
// nayi row, purana token FCM ke "invalid token" jawab par delete hota hai.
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