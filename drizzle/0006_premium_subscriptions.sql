-- GitaTalk Premium ₹499/month + AutoPay (SANNI decision 2026-12-05:
-- Premium MONTHLY hai — ₹499/month FINAL. ₹49/week AB NAHI).
-- `subscriptions` table: ek row = ek user ka ek Razorpay subscription
-- (mandate). Har customer ka apna alag mandate, apna alag plan, apni
-- alag cancel/renew — ek customer ka AutoPay doosre se mix nahi hota,
-- aur wallet packs / wallet AutoPay se bhi alag rehta hai.
-- Premium ka asal switch `users.premium_until` hi hai (wahi jo
-- ₹49/week wale flow ke liye bana tha) — webhook / reconcile usi ko
-- set karte hain. Is table me koi wallet credit kabhi nahi hota:
-- subscription charge ka paisa seedha Razorpay merchant (SANNI)
-- account me jata hai, wallet balance nahi badhta, koi bonus nahi.
-- Refund automatic NAHI hai (manual, Razorpay dashboard se).
-- Numbering: 0004 = user_reviews (PR #93), 0005 = dakshina_donations
-- (PR #94) — isliye ye 0006 hai, takraav nahi.
-- Apply on the production DB before/after deploy (e.g.
-- `npx drizzle-kit push` or run this file manually). Safe to run twice.
-- The subscription-create API also runs this same CREATE TABLE IF NOT
-- EXISTS on first use, so Premium works even if this file was not
-- applied by hand yet (wahi pattern jo dakshina_donations me hai).
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  razorpay_subscription_id TEXT NOT NULL UNIQUE,
  razorpay_plan_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'authenticated', 'active', 'pending', 'halted', 'cancelled', 'completed', 'expired')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  -- User ne 1-tap cancel kiya (cancel_at_cycle_end): subscription
  -- Razorpay par period end tak 'active' rehta hai, uske baad
  -- 'cancelled' hota hai. Premium period end tak chalega.
  cancel_at_cycle_end BOOLEAN NOT NULL DEFAULT FALSE,
  cancelled_at TIMESTAMPTZ,
  short_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS subscriptions_user_created_idx
  ON public.subscriptions (user_id, created_at DESC);
