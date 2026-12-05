-- Reviews AUTO-APPROVE (2026-12-05, SANNI): a review goes public the
-- moment a logged-in user submits it — no moderation wait.
--   1. Backfill: approve every review that is still pending. On the
--      live DB this should be exactly 1 row (SANNI's own review).
--   2. Default TRUE from now on, so new rows are approved even if a
--      future insert forgets to set is_approved.
-- Safe to run twice. Apply on the production DB before/after deploy
-- (e.g. `npx drizzle-kit push` or run this file manually). The API
-- route also sets isApproved=true explicitly on insert/update, and
-- its bootstrap CREATE TABLE now defaults to TRUE.
-- NOTE: PR #98 (Premium ₹499 AutoPay) also uses 0006 for its own
-- migration, so this file was renumbered 0006 -> 0007 (2026-12-05)
-- to avoid a clash — whichever PR merges second keeps its number.
UPDATE public.user_reviews SET is_approved = TRUE WHERE is_approved = FALSE;
ALTER TABLE public.user_reviews ALTER COLUMN is_approved SET DEFAULT TRUE;
