// app/api/user-reviews/route.ts
// Real user reviews (2026-12-05, SANNI): genuine feedback from logged-in
// users, per tool — Kundli / Chat / Matching / Palmistry / Face Reading /
// Daily / Panchang / Remedies.
//
// This is SEPARATE from /api/reviews (persona-based reviews on astrologer
// profiles, which mix DB rows with a generated baseline pool). This route
// NEVER invents, seeds or generates a review: GET only returns rows real
// users wrote. AUTO-APPROVE (2026-12-05, SANNI): a review goes public
// the moment it is submitted — isApproved=true on insert/update, no
// moderation wait. GET still filters isApproved=true (unchanged).
//
// Anti-fake / anti-spam rules (all enforced here, server-side):
//   - POST needs a real logged-in session (getUser) — guests get 401.
//   - One review per user per tool (UNIQUE(user_id, tool) in the DB):
//     submitting again UPDATES the same row and it is public at once
//     (auto-approved), so one user cannot flood a tool.
//   - Server-side validation: tool must be in the allowlist, stars an
//     integer 1-5, comment 10-500 chars, display name max 50 chars.
//   - Rate limit: 5 submissions per user per hour.
//   - GET only exposes displayName + stars + comment + tool + date —
//     never email, user id or any private data.
//   - RISK (known, SANNI-approved): with auto-approve a wrong/abusive
//     review is public immediately. Fix is a Report button + admin
//     hide/delete — a SEPARATE next PR, not this one.
// Pricing / wallet / AutoPay are NOT touched by this route.
import { NextRequest, NextResponse } from "next/server";
import { eq, and, desc, sql } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { userReviews } from "@/schema";
import { rateLimit } from "@/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const REVIEW_TOOLS = [
  "kundli",
  "chat",
  "matching",
  "palmistry",
  "face-reading",
  "daily",
  "panchang",
  "remedies",
] as const;
export type ReviewTool = (typeof REVIEW_TOOLS)[number];

const CREATE_TABLE_SQL = sql`CREATE TABLE IF NOT EXISTS public.user_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  tool TEXT NOT NULL,
  display_name TEXT NOT NULL,
  stars INTEGER NOT NULL CHECK (stars >= 1 AND stars <= 5),
  comment TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;
const CREATE_UNIQUE_SQL = sql`CREATE UNIQUE INDEX IF NOT EXISTS user_reviews_user_tool_unique_idx ON public.user_reviews (user_id, tool)`;
const CREATE_LIST_SQL = sql`CREATE INDEX IF NOT EXISTS user_reviews_tool_approved_idx ON public.user_reviews (tool, is_approved)`;

// Idempotent bootstrap (same statements as drizzle/0004): reviews work
// right after deploy even if the migration file was not applied by hand.
async function ensureTable(): Promise<boolean> {
  try {
    await db.execute(CREATE_TABLE_SQL);
    await db.execute(CREATE_UNIQUE_SQL);
    await db.execute(CREATE_LIST_SQL);
    return true;
  } catch (error: unknown) {
    console.error("[user-reviews] ensure table failed:", (error as Error)?.message);
    return false;
  }
}

function publicReview(row: typeof userReviews.$inferSelect) {
  return {
    id: row.id,
    tool: row.tool,
    displayName: row.displayName,
    stars: row.stars,
    comment: row.comment,
    createdAt: row.createdAt,
  };
}

/* GET: only APPROVED real reviews. ?tool=kundli (optional, must be in
   the allowlist) + ?page= + ?limit= (max 50). Empty list until the
   first real user review is submitted — with auto-approve it goes
   public at once, that is correct, not a bug. */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tool = searchParams.get("tool") || "all";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "10", 10) || 10));

    if (tool !== "all" && !(REVIEW_TOOLS as readonly string[]).includes(tool)) {
      return NextResponse.json({ success: false, error: "Invalid tool." }, { status: 400 });
    }

    if (!(await ensureTable())) {
      return NextResponse.json({ success: false, error: "Reviews are not available right now." }, { status: 503 });
    }

    const where = and(
      eq(userReviews.isApproved, true),
      tool === "all" ? undefined : eq(userReviews.tool, tool)
    );

    const rows = await db
      .select()
      .from(userReviews)
      .where(where)
      .orderBy(desc(userReviews.createdAt))
      .limit(limit)
      .offset((page - 1) * limit);

    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(userReviews)
      .where(where);

    const [{ total, sum }] = await db
      .select({
        total: sql<number>`count(*)::int`,
        sum: sql<number>`coalesce(sum(${userReviews.stars}), 0)::int`,
      })
      .from(userReviews)
      .where(where);

    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } as Record<number, number>;
    const distRows = await db
      .select({ stars: userReviews.stars, n: sql<number>`count(*)::int` })
      .from(userReviews)
      .where(where)
      .groupBy(userReviews.stars);
    for (const r of distRows) {
      if (r.stars >= 1 && r.stars <= 5) distribution[r.stars] = r.n;
    }

    return NextResponse.json({
      success: true,
      metrics: {
        averageRating: total > 0 ? parseFloat((sum / total).toFixed(1)) : null,
        totalReviewsCount: total,
        starDistribution: distribution,
      },
      pagination: { page, limit, totalPages: Math.max(1, Math.ceil(count / limit)), total: count },
      reviews: rows.map(publicReview),
    });
  } catch (error: unknown) {
    console.error("[user-reviews] GET failed:", error);
    return NextResponse.json({ success: false, error: "Could not load reviews." }, { status: 500 });
  }
}

/* POST: login-gated. Body: { tool, stars, comment, displayName? }.
   Same user + same tool twice = UPDATE (auto-approved at once). */
export async function POST(request: NextRequest) {
  try {
    const user = await getUser();
    if (!user || user.isGuest) {
      return NextResponse.json(
        { success: false, error: "LOGIN_REQUIRED", message: "Review likhne ke liye login karein." },
        { status: 401 }
      );
    }

    if (!rateLimit(`user-review:${user.id}`, 5, 60 * 60 * 1000)) {
      return NextResponse.json(
        { success: false, error: "Too many reviews. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const tool = typeof body?.tool === "string" ? body.tool : "";
    const stars = Number(body?.stars);
    const comment = typeof body?.comment === "string" ? body.comment.trim() : "";
    const displayNameRaw = typeof body?.displayName === "string" ? body.displayName.trim() : "";

    if (!(REVIEW_TOOLS as readonly string[]).includes(tool)) {
      return NextResponse.json({ success: false, error: "Please choose which tool you used." }, { status: 400 });
    }
    if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
      return NextResponse.json({ success: false, error: "Please give 1 to 5 stars." }, { status: 400 });
    }
    if (comment.length < 10 || comment.length > 500) {
      return NextResponse.json(
        { success: false, error: "Please write your experience in 10 to 500 characters." },
        { status: 400 }
      );
    }

    // Display name: user's own typed name, else first name from the
    // account, else a neutral fallback — never the email address.
    const fallbackName = (user.name || "").trim().split(" ")[0] || "GitaTalk User";
    const displayName = (displayNameRaw || fallbackName).slice(0, 50);

    if (!(await ensureTable())) {
      return NextResponse.json({ success: false, error: "Reviews are not available right now." }, { status: 503 });
    }

    const existing = await db
      .select()
      .from(userReviews)
      .where(and(eq(userReviews.userId, user.id), eq(userReviews.tool, tool)))
      .limit(1);

    if (existing.length > 0) {
      const [updated] = await db
        .update(userReviews)
        .set({ displayName, stars, comment, isApproved: true, updatedAt: new Date() })
        .where(eq(userReviews.id, existing[0].id))
        .returning();
      return NextResponse.json({
        success: true,
        updated: true,
        message: "Your review was updated and is now visible to everyone.",
        review: publicReview(updated),
      });
    }

    const [inserted] = await db
      .insert(userReviews)
      .values({ userId: user.id, tool, displayName, stars, comment, isApproved: true })
      .returning();
    return NextResponse.json({
      success: true,
      updated: false,
      message: "Thank you! Your review is now visible to everyone.",
      review: publicReview(inserted),
    });
  } catch (error: unknown) {
    console.error("[user-reviews] POST failed:", error);
    return NextResponse.json({ success: false, error: "Could not save your review." }, { status: 500 });
  }
}
