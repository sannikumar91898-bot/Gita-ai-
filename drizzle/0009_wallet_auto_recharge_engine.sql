-- Wallet Auto Recharge debit engine (SANNI approval 2026-12-29).
-- Code me ensureAutoRechargeTables() yahi DDL idempotent chalata hai,
-- isliye migration haath se apply na ho tab bhi deploy ke baad chalega.
ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS razorpay_customer_id TEXT;
ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS razorpay_token_id TEXT;
ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS token_method TEXT;
ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS contact TEXT;
ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS mandate_expires_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS public.auto_recharge_debits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL UNIQUE,
  payment_id TEXT UNIQUE,
  amount_paise INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'created',
  notice_at TIMESTAMPTZ,
  scheduled_for TIMESTAMPTZ,
  failure_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS auto_recharge_debits_user_created_idx
  ON public.auto_recharge_debits (user_id, created_at);
