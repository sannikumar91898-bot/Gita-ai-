-- drizzle/0003_notifications.sql
-- Daily Rashifal notifications — 2 nayi tables. Koi existing table change NAHI.
-- Apply: npx drizzle-kit push   (README ke hisaab se, production DB par SANNI ke approval se)

CREATE TABLE IF NOT EXISTS push_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  platform TEXT NOT NULL DEFAULT 'android',
  fcm_token TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'hi',
  rashi TEXT,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  notify_time TEXT NOT NULL DEFAULT '07:00',
  last_sent_date TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS push_subscriptions_token_idx ON push_subscriptions (fcm_token);
CREATE INDEX IF NOT EXISTS push_subscriptions_user_idx ON push_subscriptions (user_id);

CREATE TABLE IF NOT EXISTS notification_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  rashi TEXT,
  language TEXT,
  kind TEXT NOT NULL DEFAULT 'daily',
  status TEXT NOT NULL DEFAULT 'sent',
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS notification_log_user_date_kind_idx
  ON notification_log (user_id, date, kind);
