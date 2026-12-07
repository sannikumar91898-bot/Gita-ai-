import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:reviews-honesty
// (Plain `node --test` is file ko seedha nahi chala sakta — Node ESM ko
// extensionless import nahi milta; isliye script pehle tsc se CommonJS
// me compile karke phir node --test chalata hai.)
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Trust / social proof (issue #10, 2026-12-06):
//   - /api/reviews kabhi fake/virtual review generate nahi karta —
//     sirf approved real DB rows. Live API pehle 1250 "virtual-rev-*"
//     reviews + fabricated totalOrders (25,000-60,000) dikhata tha,
//     jabki /reviews (asli user reviews) 0 dikhata tha.
//   - Footer me sirf VERIFIED social links: YouTube @gitatalkai,
//     Instagram @gitatalk.in, Facebook page 61596515702169 — live
//     check 2026-12-06, wahi URLs jo layout.tsx sameAs me hain.
//   - Fake-review seed files delete hain; /api/user-reviews ka
//     login-gate + auto-approve + 1-per-user-per-tool rule barkaraar.

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

const YOUTUBE = "https://www.youtube.com/@gitatalkai";
const INSTAGRAM = "https://www.instagram.com/gitatalk.in/";
const FACEBOOK =
  "https://www.facebook.com/people/GitaTalk-AI-Astrologer-Free-Kundli/61596515702169/";

test("api/reviews: no virtual/generated review pool anywhere", () => {
  const src = read("app/api/reviews/route.ts");
  for (const banned of [
    "virtual-rev-",
    "getCachedReviews",
    "reviewCache",
    "seededRandom",
    "FIRST_NAMES",
    "LAST_NAMES",
    "TEMPLATES_5_STAR",
    "TEMPLATES_4_STAR",
    "TEMPLATES_3_STAR",
    "totalOrders",
    "totalOrdersProcessed",
    "virtualPool",
    "combinedPool",
  ]) {
    assert.ok(!src.includes(banned), `route must not contain ${banned}`);
  }
  // 0 real reviews => average null, kabhi made-up 5.0 nahi.
  assert.ok(src.includes("averageRating"), "averageRating present");
  assert.ok(!src.includes(": 5.0"), "no fake 5.0 default average");
  assert.ok(
    src.includes("totalReviewsCount = realReviews.length"),
    "count comes from real DB rows only"
  );
  // POST abhi bhi moderation-gated hai (isApproved false on insert).
  assert.ok(src.includes("isApproved: false"), "persona POST stays moderation-gated");
});

test("api/reviews: only approved real DB rows are read", () => {
  const src = read("app/api/reviews/route.ts");
  assert.ok(src.includes("eq(astrologerReviews.isApproved, true)"));
  assert.ok(src.includes("orderBy(desc(astrologerReviews.createdAt))"));
});

test("footer: only the three verified social URLs, each once", () => {
  const src = read("components/HomePage.tsx");
  for (const url of [YOUTUBE, INSTAGRAM, FACEBOOK]) {
    const count = src.split(url).length - 1;
    assert.equal(count, 1, `footer must link ${url} exactly once, found ${count}`);
    assert.ok(
      src.includes(`href="${url}"`),
      `footer link must be a plain href to ${url}`
    );
  }
  // Koi aur social handle footer me nahi.
  for (const banned of ["twitter.com", "x.com/", "linkedin.com", "t.me/", "wa.me"]) {
    assert.ok(!src.includes(banned), `footer must not link ${banned}`);
  }
});

test("footer social URLs match layout sameAs (single source of truth)", () => {
  const layout = read("app/layout.tsx");
  for (const url of [YOUTUBE, INSTAGRAM, FACEBOOK]) {
    assert.ok(layout.includes(`"${url}"`), `layout sameAs must contain ${url}`);
  }
  // Profile page ke "Follow on Social Media" links bhi wahi hain.
  const profile = read("app/profile/page.tsx");
  assert.ok(profile.includes(YOUTUBE));
  assert.ok(profile.includes(INSTAGRAM));
  assert.ok(profile.includes(FACEBOOK));
});

test("fake-review seed files are deleted, no callers left", () => {
  assert.ok(!existsSync(join(root, "db/seed-reviews.ts")), "db/seed-reviews.ts deleted");
  assert.ok(!existsSync(join(root, "seedReviews.ts")), "seedReviews.ts deleted");
  assert.ok(
    !read("tsconfig.json").includes("seed-reviews"),
    "tsconfig no longer excludes the deleted seed file"
  );
});

test("user-reviews: login-gate + auto-approve + 1-per-user-per-tool intact", () => {
  const src = read("app/api/user-reviews/route.ts");
  assert.ok(src.includes("LOGIN_REQUIRED"), "POST needs login");
  assert.ok(src.includes("isApproved: true"), "auto-approve on submit/update");
  assert.ok(src.includes("user_reviews_user_tool_unique_idx"), "unique user+tool");
  assert.ok(src.includes("rateLimit(`user-review:"), "5/hr rate limit");
  assert.ok(
    !src.includes("virtual"),
    "user-reviews route never generates reviews"
  );
});
