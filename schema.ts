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

// Auto-pay preference (SANNI decision 2026-12-03 10:52 IST): DEFAULT OFF,
// opt-in only, wallet recharge ONLY — never Gurudakshina (that stays
// manual, always). One row per user. `mandateStatus` tracks the RBI
// e-mandate: "none" (never enabled), "pending" (user turned it ON but
// has not given OTP permission yet — NO debit can happen), "active"
// (mandate registered via OTP), "cancelled" (user turned it OFF —
// 1-tap cancel). The debit engine itself (mandate registration +
// scheduler + 24h pre-debit notice) is a separate step; this table
// only records the preference, and no code path debits from it.
export const autoPaySettings = pgTable("auto_pay_settings", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  enabled: boolean("enabled").notNull().default(false),
  // Recharge amount per auto-debit (paise). Only the wallet pack
  // amounts are allowed: 11/21/51/101/121/151 rupees.
  amountPaise: integer("amount_paise").notNull().default(5100),
  // Recharge triggers when the wallet balance falls below this (paise).
  // ₹2 = the price of one chat message.
  thresholdPaise: integer("threshold_paise").notNull().default(200),
  // Hard monthly cap for auto-debits (paise). ₹500 — always visible
  // to the user, never exceeded.
  monthlyCapPaise: integer("monthly_cap_paise").notNull().default(50000),
  mandateStatus: text("mandate_status").notNull().default("none"),
  // Razorpay recurring token (mandate) — SANNI approval 2026-12-29.
  // Token id hi asal permission hai; bina confirmed token ke debit
  // code chalta hi nahi. Contact recurring debit API ke liye chahiye,
  // mandate authorisation payment se capture hota hai.
  razorpayCustomerId: text("razorpay_customer_id"),
  razorpayTokenId: text("razorpay_token_id"),
  tokenMethod: text("token_method"),
  contact: text("contact"),
  mandateExpiresAt: timestamp("mandate_expires_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Ek row = ek auto-recharge debit koshish. Order `payments` table me
// bhi banta hai (wallet credit wahi purana webhook/verify path deta
// hai, bonus samet); ye table sirf debit ka lifecycle rakhti hai:
// created → notice_sent (RBI 24h PDN Razorpay bhejta hai) →
// paid / failed / cancelled. Open debit (created/notice_sent) hote
// hue doosra debit kabhi nahi banta.
export const autoRechargeDebits = pgTable(
  "auto_recharge_debits",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    orderId: text("order_id").notNull().unique(),
    paymentId: text("payment_id").unique(),
    amountPaise: integer("amount_paise").notNull(),
    status: text("status").notNull().default("created"),
    noticeAt: timestamp("notice_at", { withTimezone: true }),
    scheduledFor: timestamp("scheduled_for", { withTimezone: true }),
    failureReason: text("failure_reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
  },
  (table) => ({
    userCreatedIdx: index("auto_recharge_debits_user_created_idx").on(
      table.userId,
      table.createdAt
    ),
    statusCheck: check(
      "auto_recharge_debits_status_check",
      sql`${table.status} IN ('created', 'notice_sent', 'paid', 'failed', 'cancelled')`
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

// Guru Dakshina — REAL donation ledger (SANNI decision 2026-12-05).
// Ye `payments` table se BILKUL ALAG hai, isiliye:
//  - is par kabhi wallet credit NAHI hota, kabhi 10% bonus NAHI milta;
//  - verify / webhook / reconcile ke wallet-credit paths is table ko
//    chhoote hi nahi — paisa seedha Razorpay merchant (SANNI) account
//    me jata hai, user ko badle me kuch nahi milta.
//  - AutoPay se koi lena-dena nahi — Dakshina hamesha manual hai.
//  - Refund automatic NAHI hai — galat amount par refund manual hoga
//    (Razorpay dashboard se), isiliye UI me confirm step + saaf warning hai.
export const dakshinaDonations = pgTable(
  "dakshina_donations",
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
    amountCheck: check("dakshina_amount_check", sql`${table.amountPaise} > 0`),
    statusCheck: check(
      "dakshina_status_check",
      sql`${table.status} IN ('created', 'paid', 'failed')`
    ),
  })
);

// GitaTalk Premium ₹499/month + AutoPay (SANNI decision 2026-12-05:
// Premium MONTHLY hai — ₹499/month FINAL. ₹49/week AB NAHI).
// Ek row = ek user ka ek Razorpay subscription (mandate). Har
// customer ka apna alag mandate, apna alag plan, apni alag
// cancel/renew — ek customer ka AutoPay doosre se mix nahi hota,
// aur wallet packs / wallet AutoPay se bhi alag rehta hai.
// Premium ka asal switch `users.premiumUntil` hi hai — webhook /
// reconcile usi ko set karte hain (₹49/week wale flow ke liye bana
// tha, usi ko reuse kiya gaya hai). Is table me koi wallet credit
// kabhi nahi hota — subscription charge ka paisa seedha Razorpay
// merchant (SANNI) account me jata hai, wallet balance nahi badhta,
// koi bonus nahi. Refund automatic NAHI hai (manual, Razorpay
// dashboard se). `status` wahi strings hain jo Razorpay bhejta hai.
export const premiumSubscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    razorpaySubscriptionId: text("razorpay_subscription_id")
      .notNull()
      .unique(),
    razorpayPlanId: text("razorpay_plan_id").notNull(),
    status: text("status").notNull().default("created"),
    currentPeriodStart: timestamp("current_period_start", {
      withTimezone: true,
    }),
    currentPeriodEnd: timestamp("current_period_end", {
      withTimezone: true,
    }),
    // User ne 1-tap cancel kiya (cancel_at_cycle_end): subscription
    // Razorpay par period end tak 'active' rehta hai, uske baad
    // 'cancelled' hota hai. Premium period end tak chalega.
    cancelAtCycleEnd: boolean("cancel_at_cycle_end")
      .notNull()
      .default(false),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    shortUrl: text("short_url"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => ({
    userCreatedIdx: index("subscriptions_user_created_idx").on(
      table.userId,
      table.createdAt
    ),
    statusCheck: check(
      "subscriptions_status_check",
      sql`${table.status} IN ('created', 'authenticated', 'active', 'pending', 'halted', 'cancelled', 'completed', 'expired')`
    ),
  })
);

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

// Real user reviews (2026-12-05, SANNI): ONE table for genuine,
// logged-in user feedback per tool — Kundli / Chat / Matching /
// Palmistry / Face Reading / Daily / Panchang / Remedies.
// This is SEPARATE from `astrologerReviews` above (persona-based
// reviews shown on astrologer profiles, which are REAL approved DB
// rows only — no generated pool, issue #10) and from the deleted
// seed files. NOTHING is seeded
// here: the page starts empty and only shows reviews real users
// wrote. `isApproved` defaults to TRUE (AUTO-APPROVE, 2026-12-05,
// SANNI) — a review is public the moment it is submitted. One review
// per user per tool (unique index below): submitting again UPDATES the
// same row and it stays public at once, so one user cannot flood a
// tool with many reviews.
export const userReviews = pgTable(
  "user_reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tool: text("tool").notNull(),
    displayName: text("display_name").notNull(),
    stars: integer("stars").notNull(),
    comment: text("comment").notNull(),
    isApproved: boolean("is_approved").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    userToolUniqueIdx: uniqueIndex("user_reviews_user_tool_unique_idx").on(table.userId, table.tool),
    toolApprovedIdx: index("user_reviews_tool_approved_idx").on(table.tool, table.isApproved),
    starsCheck: check("user_reviews_stars_check", sql`${table.stars} >= 1 AND ${table.stars} <= 5`),
  })
);