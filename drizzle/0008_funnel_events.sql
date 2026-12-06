-- Private funnel analytics (2026-12-06, SANNI): anonymous counts only.
-- Ek row = ek anonymous event (page_view / tool_start / tool_complete /
-- wallet_view / recharge_click / premium_click / payment_*).
-- Is table me KABHI personal data nahi: no user id, no IP, no naam,
-- no phone/email, no DOB/birth details, no chat text, no photo.
-- Sirf: event naam + tool naam + page path + time.
-- Apply on the production DB before/after deploy (e.g. `npx drizzle-kit
-- push` or run this file manually). Safe to run twice.
-- Agar migration abhi nahi lagi, to /api/analytics POST chupchaap
-- { ok:false } deta hai aur dashboard funnel me zeros + warning dikhata
-- hai — site kabhi nahi toot-ti.
CREATE TABLE IF NOT EXISTS public.funnel_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event TEXT NOT NULL,
  tool TEXT,
  path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT funnel_events_event_check CHECK (event IN ('page_view', 'tool_start', 'tool_complete', 'wallet_view', 'recharge_click', 'premium_click', 'payment_success', 'payment_failed'))
);
CREATE INDEX IF NOT EXISTS funnel_events_tool_created_idx ON public.funnel_events (tool, created_at);
CREATE INDEX IF NOT EXISTS funnel_events_event_created_idx ON public.funnel_events (event, created_at);
