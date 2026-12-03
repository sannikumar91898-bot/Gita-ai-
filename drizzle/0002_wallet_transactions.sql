-- Wallet ledger for paid tool deductions (see schema.ts: walletTransactions).
-- Recharges already live in the `payments` table (status='paid') and are NOT
-- duplicated here; the history API merges both sources.
-- Apply on the production DB before/after deploy (e.g. `npx drizzle-kit push`
-- or run this file manually). Safe to run twice.
CREATE TABLE IF NOT EXISTS public.wallet_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('kundli', 'matching', 'palmistry', 'face-reading')),
  amount_paise INTEGER NOT NULL,
  balance_after_paise INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS wallet_transactions_user_created_idx
  ON public.wallet_transactions (user_id, created_at DESC);
