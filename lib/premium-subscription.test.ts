import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PREMIUM_MONTHLY_PRICE_PAISE,
  PREMIUM_MONTHLY_PRICE_RUPEES,
  PREMIUM_SUBSCRIPTION_TOTAL_COUNT,
  isSubscriptionStatus,
  unixSecondsToDate,
  premiumUntilAfterGrant,
  premiumUntilAfterCancel,
  premiumUntilAfterHalt,
  subscriptionEventToDbStatus,
  premiumActionForEvent,
  premiumActionForStatus,
  isPremiumActive,
  DUPLICATE_BLOCKING_STATUSES,
} from "./premium-subscription";

const NOW = new Date("2026-12-05T14:30:00Z");
const DAY = 24 * 60 * 60 * 1000;

test("price is exactly ₹499/month, total cycles 12 (1 year)", () => {
  assert.equal(PREMIUM_MONTHLY_PRICE_RUPEES, 499);
  assert.equal(PREMIUM_MONTHLY_PRICE_PAISE, 49900);
  assert.equal(PREMIUM_SUBSCRIPTION_TOTAL_COUNT, 12);
});

test("all Razorpay subscription statuses are recognised", () => {
  for (const s of [
    "created",
    "authenticated",
    "active",
    "pending",
    "halted",
    "cancelled",
    "completed",
    "expired",
  ]) {
    assert.equal(isSubscriptionStatus(s), true, s);
  }
  assert.equal(isSubscriptionStatus("paid"), false);
  assert.equal(isSubscriptionStatus(""), false);
});

test("unixSecondsToDate converts seconds, rejects junk", () => {
  assert.equal(
    unixSecondsToDate(1796481000)?.toISOString(),
    "2026-12-05T14:30:00.000Z"
  );
  assert.equal(unixSecondsToDate(null), null);
  assert.equal(unixSecondsToDate(undefined), null);
  assert.equal(unixSecondsToDate(0), null);
  assert.equal(unixSecondsToDate(-5), null);
  assert.equal(unixSecondsToDate(NaN), null);
});

test("grant: premiumUntil becomes the Razorpay period end", () => {
  const periodEnd = new Date(NOW.getTime() + 30 * DAY);
  assert.equal(
    premiumUntilAfterGrant(null, periodEnd, NOW).getTime(),
    periodEnd.getTime()
  );
});

test("grant: renewal extends from the later of now / current expiry", () => {
  // Current premium ends in 10 days, new period ends in 40 days.
  const current = new Date(NOW.getTime() + 10 * DAY);
  const periodEnd = new Date(NOW.getTime() + 40 * DAY);
  assert.equal(
    premiumUntilAfterGrant(current, periodEnd, NOW).getTime(),
    periodEnd.getTime()
  );
  // No period end from Razorpay (e.g. authenticated) → +30 days fallback.
  assert.equal(
    premiumUntilAfterGrant(null, null, NOW).getTime(),
    NOW.getTime() + 30 * DAY
  );
  // Grant never moves premium backwards.
  const pastEnd = new Date(NOW.getTime() - 5 * DAY);
  assert.equal(
    premiumUntilAfterGrant(null, pastEnd, NOW).getTime(),
    NOW.getTime() + 30 * DAY
  );
});

test("grant is idempotent: same period end twice gives the same date", () => {
  const periodEnd = new Date(NOW.getTime() + 30 * DAY);
  const once = premiumUntilAfterGrant(null, periodEnd, NOW);
  const twice = premiumUntilAfterGrant(once, periodEnd, NOW);
  assert.equal(twice.getTime(), once.getTime());
});

test("cancel clamp: premium runs till the paid period end, then stops", () => {
  const periodEnd = new Date(NOW.getTime() + 12 * DAY);
  const current = new Date(NOW.getTime() + 30 * DAY);
  assert.equal(
    premiumUntilAfterCancel(current, periodEnd)?.getTime(),
    periodEnd.getTime()
  );
  // A shorter premium from another source is NOT extended by a cancel.
  const shorter = new Date(NOW.getTime() + 3 * DAY);
  assert.equal(
    premiumUntilAfterCancel(shorter, periodEnd)?.getTime(),
    shorter.getTime()
  );
  // No period end known → do not touch premiumUntil (reconcile fixes it).
  assert.equal(premiumUntilAfterCancel(current, null), null);
});

test("halt: future premium is revoked to now; expired premium untouched", () => {
  const current = new Date(NOW.getTime() + 20 * DAY);
  assert.equal(
    premiumUntilAfterHalt(current, NOW)?.getTime(),
    NOW.getTime()
  );
  assert.equal(
    premiumUntilAfterHalt(new Date(NOW.getTime() - DAY), NOW),
    null
  );
  assert.equal(premiumUntilAfterHalt(null, NOW), null);
});

test("webhook event → db status mapping covers every subscription event", () => {
  assert.equal(
    subscriptionEventToDbStatus("subscription.authenticated"),
    "authenticated"
  );
  assert.equal(
    subscriptionEventToDbStatus("subscription.activated"),
    "active"
  );
  assert.equal(subscriptionEventToDbStatus("subscription.charged"), "active");
  assert.equal(subscriptionEventToDbStatus("subscription.pending"), "pending");
  assert.equal(subscriptionEventToDbStatus("subscription.halted"), "halted");
  assert.equal(
    subscriptionEventToDbStatus("subscription.cancelled"),
    "cancelled"
  );
  assert.equal(
    subscriptionEventToDbStatus("subscription.completed"),
    "completed"
  );
  assert.equal(subscriptionEventToDbStatus("subscription.expired"), "expired");
  assert.equal(subscriptionEventToDbStatus("payment.captured"), null);
  assert.equal(subscriptionEventToDbStatus("payment.failed"), null);
  assert.equal(subscriptionEventToDbStatus(""), null);
});

test("webhook event → premium action: grant / clamp / revoke / none", () => {
  assert.equal(premiumActionForEvent("subscription.authenticated"), "grant");
  assert.equal(premiumActionForEvent("subscription.activated"), "grant");
  assert.equal(premiumActionForEvent("subscription.charged"), "grant");
  assert.equal(premiumActionForEvent("subscription.cancelled"), "clamp");
  assert.equal(premiumActionForEvent("subscription.completed"), "clamp");
  assert.equal(premiumActionForEvent("subscription.expired"), "clamp");
  assert.equal(premiumActionForEvent("subscription.halted"), "revoke");
  assert.equal(premiumActionForEvent("subscription.pending"), "none");
  assert.equal(premiumActionForEvent("payment.captured"), "none");
});

test("reconcile status → premium action matches the webhook mapping", () => {
  assert.equal(premiumActionForStatus("active"), "grant");
  assert.equal(premiumActionForStatus("authenticated"), "grant");
  assert.equal(premiumActionForStatus("cancelled"), "clamp");
  assert.equal(premiumActionForStatus("completed"), "clamp");
  assert.equal(premiumActionForStatus("expired"), "clamp");
  assert.equal(premiumActionForStatus("halted"), "revoke");
  assert.equal(premiumActionForStatus("created"), "none");
  assert.equal(premiumActionForStatus("pending"), "none");
});

test("duplicate blocking statuses cover every non-terminal state", () => {
  for (const s of ["created", "authenticated", "active", "pending", "halted"]) {
    assert.ok(
      (DUPLICATE_BLOCKING_STATUSES as string[]).includes(s),
      `${s} should block a duplicate`
    );
  }
  for (const s of ["cancelled", "completed", "expired"]) {
    assert.ok(
      !(DUPLICATE_BLOCKING_STATUSES as string[]).includes(s),
      `${s} should allow a fresh subscription`
    );
  }
});

test("isPremiumActive follows the premiumUntil timestamp", () => {
  assert.equal(
    isPremiumActive(new Date(NOW.getTime() + DAY), NOW),
    true
  );
  assert.equal(
    isPremiumActive(new Date(NOW.getTime() - DAY), NOW),
    false
  );
  assert.equal(isPremiumActive(null, NOW), false);
});
