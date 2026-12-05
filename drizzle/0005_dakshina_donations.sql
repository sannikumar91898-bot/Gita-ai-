-- Guru Dakshina — REAL donation ledger (SANNI decision 2026-12-05).
-- `payments` table se BILKUL ALAG table, taaki Dakshina par kabhi
-- wallet credit ya 10% bonus na lage. Paisa Razorpay merchant (SANNI)
-- account me jata hai; user ko badle me kuch nahi milta.
-- Refund automatic NAHI hai (manual, Razorpay dashboard se).
-- Apply on the production DB before/after deploy (e.g.
-- `npx drizzle-kit push` or run this file manually). Safe to run twice.
-- The create-order API also runs this same CREATE TABLE IF NOT EXISTS
-- on first use, so Dakshina works even if this file was not applied
-- by hand yet.
CREATE TABLE IF NOT EXISTS public.dakshina_donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL UNIQUE,
  payment_id TEXT UNIQUE,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS dakshina_donations_user_created_idx
  ON public.dakshina_donations (user_id, created_at DESC);
