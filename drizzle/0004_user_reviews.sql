-- Real user reviews (2026-12-05, SANNI): genuine, logged-in user
-- feedback per tool — Kundli / Chat / Matching / Palmistry /
-- Face Reading / Daily / Panchang / Remedies.
-- Separate from `astrologer_reviews` (persona reviews on astrologer
-- profiles). NOTHING is seeded: the page starts empty and only shows
-- reviews real users wrote after admin approval (is_approved FALSE
-- by default). One review per user per tool (UNIQUE below):
-- submitting again updates the same row and sends it back to
-- moderation, so one user cannot flood a tool with many reviews.
-- Apply on the production DB before/after deploy (e.g.
-- `npx drizzle-kit push` or run this file manually). Safe to run
-- twice. The API route also runs this same CREATE TABLE IF NOT
-- EXISTS on first use, so reviews work right after deploy even if
-- this file was not applied by hand yet.
CREATE TABLE IF NOT EXISTS public.user_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  tool TEXT NOT NULL,
  display_name TEXT NOT NULL,
  stars INTEGER NOT NULL CHECK (stars >= 1 AND stars <= 5),
  comment TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS user_reviews_user_tool_unique_idx
  ON public.user_reviews (user_id, tool);
CREATE INDEX IF NOT EXISTS user_reviews_tool_approved_idx
  ON public.user_reviews (tool, is_approved);
