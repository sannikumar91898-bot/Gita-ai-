// app/api/reviews/route.ts
// Persona reviews (astrologer profiles) — REAL DB rows ONLY.
//
// HONESTY RULE (issue #10, 2026-12-06): this route NEVER invents,
// seeds or generates a review. An earlier version mixed approved DB
// rows with a generated pool of 1250 fake "virtual" reviews per
// persona plus a fabricated order count (25,000-60,000) — live
// /api/reviews?persona=gita returned averageRating 4.71 and
// totalReviewsCount 1250 while /reviews (real user reviews) showed 0.
// That pool and its name/template generator are DELETED. Before the
// first approved real review, GET returns an empty list and
// totalReviewsCount 0 with averageRating null — that is correct,
// not a bug. No pricing, no wallet, no AutoPay anywhere here.
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/index";
import { astrologerReviews } from "@/schema";
import { eq, and, desc } from "drizzle-orm";

/* =========================================================
   GET: ONLY real, approved rows from PostgreSQL — no pool,
   no generated baseline, no fabricated order counts.
========================================================= */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const persona = searchParams.get("persona");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    if (!persona) {
      return NextResponse.json(
        { success: false, error: "Query parameter 'persona' is required." },
        { status: 400 }
      );
    }

    // Fetch only verified approved rows directly from PostgreSQL database
    const realReviews = await db
      .select()
      .from(astrologerReviews)
      .where(
        and(
          eq(astrologerReviews.persona, persona),
          eq(astrologerReviews.isApproved, true)
        )
      )
      .orderBy(desc(astrologerReviews.createdAt));

    const totalReviewsCount = realReviews.length;
    const totalStarsSum = realReviews.reduce((acc, curr) => acc + curr.stars, 0);
    // No reviews yet => null, never a made-up 5.0 or a generated average.
    const averageRating =
      totalReviewsCount > 0 ? parseFloat((totalStarsSum / totalReviewsCount).toFixed(2)) : null;

    const starDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    realReviews.forEach((r) => {
      if (r.stars >= 1 && r.stars <= 5) {
        starDistribution[r.stars as 1 | 2 | 3 | 4 | 5]++;
      }
    });

    const offset = (page - 1) * limit;
    const paginatedReviews = realReviews.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      metrics: {
        averageRating,
        totalReviewsCount,
        starDistribution,
      },
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalReviewsCount / limit),
      },
      reviews: paginatedReviews,
    });
  } catch (error: any) {
    console.error("CRITICAL ERROR IN REVIEWS API:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error occurred while processing reviews." },
      { status: 500 }
    );
  }
}

/* =========================================================
   POST: SECURE INSERTS UNDER STRICT ADMINISTRATIVE MODERATION
========================================================= */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { persona, reviewerName, stars, comment } = body;

    if (!persona || !reviewerName || !stars || !comment) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: persona, reviewerName, stars, comment." },
        { status: 400 }
      );
    }

    const [insertedReview] = await db
      .insert(astrologerReviews)
      .values({
        persona,
        reviewerName: reviewerName.trim().slice(0, 100),
        stars: Math.max(1, Math.min(5, Math.floor(Number(stars)))),
        comment: comment.trim().slice(0, 500),
        helpfulCount: 0,
        isApproved: false, // SAFE PIPELINE
      })
      .returning();

    return NextResponse.json({
      success: true,
      message: "Review submitted successfully and is currently under administrative moderation flow.",
      review: insertedReview,
    });
  } catch (error: any) {
    console.error("ERROR CAPTURING REVIEWS:", error);
    return NextResponse.json(
      { success: false, error: "Failed to persist submitted review." },
      { status: 500 }
    );
  }
}
