-- Auto-pay preference (SANNI decision 2026-12-03 10:52 IST): DEFAULT OFF,
-- opt-in only, wallet recharge ONLY — never Gurudakshina (always manual).
-- One row per user, in schema.ts: autoPaySettings.
-- Apply on the production DB before/after deploy (e.g. `npx drizzle-kit push`
-- or run this file manually). Safe to run twice. The API route also runs
-- this same CREATE TABLE IF NOT EXISTS on first use, so the setting works
-- even if this file was not applied by hand yet.
-- NOTE: this table only records the PREFERENCE. No debit can happen from
-- it: mandate_status stays "pending" until the user gives OTP permission
-- (RBI e-mandate / UPI Autopay), and the debit engine (mandate
-- registration + scheduler + 24h pre-debit notice) is a separate step.
CREATE TABLE IF NOT EXISTS public.auto_pay_settings (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  amount_paise INTEGER NOT NULL DEFAULT 5100,
  threshold_paise INTEGER NOT NULL DEFAULT 200,
  monthly_cap_paise INTEGER NOT NULL DEFAULT 50000,
  mandate_status TEXT NOT NULL DEFAULT 'none',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
