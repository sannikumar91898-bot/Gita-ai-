import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FREE_GENERATIONS_PER_TOOL,
  TOOL_PRICE_PAISE,
  TOOL_PRICE_RUPEES,
  freeBadgeText,
  freeGenerationsLeft,
  isPremiumActive,
  paywallInfo,
} from "./tool-pricing";

const NOW = new Date("2026-12-02T12:00:00Z");

test("every paid tool gets exactly 2 free generations", () => {
  assert.equal(FREE_GENERATIONS_PER_TOOL, 2);
  assert.equal(freeGenerationsLeft(0), 2);
  assert.equal(freeGenerationsLeft(1), 1);
  assert.equal(freeGenerationsLeft(2), 0);
  // Counters never go negative, even with stale/corrupt data.
  assert.equal(freeGenerationsLeft(99), 0);
  assert.equal(freeGenerationsLeft(null), 2);
});

test("per-generation price is unchanged: ₹2 for every paid tool", () => {
  assert.equal(TOOL_PRICE_PAISE.kundli, 200);
  assert.equal(TOOL_PRICE_PAISE.matching, 200);
  assert.equal(TOOL_PRICE_PAISE.palmistry, 200);
  assert.equal(TOOL_PRICE_PAISE["face-reading"], 200);
  assert.equal(TOOL_PRICE_RUPEES.kundli, 2);
  assert.equal(TOOL_PRICE_RUPEES.matching, 2);
  assert.equal(TOOL_PRICE_RUPEES.palmistry, 2);
  assert.equal(TOOL_PRICE_RUPEES["face-reading"], 2);
});

test("₹11 / ₹21 are wallet top-up packs, not per-generation prices", () => {
  // A ₹11 top-up buys ~5 paid generations at ₹2 each; a ₹21
  // top-up ~10. The paywall therefore always points at the ₹11 pack.
  for (const tool of ["kundli", "matching", "palmistry", "face-reading"] as const) {
    assert.equal(paywallInfo(tool).topUpRupees, 11);
    assert.equal(paywallInfo(tool).priceRupees, 2);
  }
});

test("free badge copy: Free 2/2, then Free 1/2, then nothing (paywall)", () => {
  assert.equal(freeBadgeText(2), "Free 2/2");
  assert.equal(freeBadgeText(1), "Free 1/2");
  assert.equal(freeBadgeText(0), "");
  assert.equal(freeBadgeText(null), "");
  assert.equal(freeBadgeText("unlimited"), "Premium: Unlimited");
});

test("premium bypass: active premium is premium, expired/null is not", () => {
  assert.equal(isPremiumActive(new Date(NOW.getTime() + 86400000), NOW), true);
  assert.equal(isPremiumActive(new Date(NOW.getTime() - 1000), NOW), false);
  assert.equal(isPremiumActive(null, NOW), false);
  assert.equal(isPremiumActive(undefined, NOW), false);
  assert.equal(isPremiumActive("2026-12-09T12:00:00Z", NOW), true);
});

test("paywall info carries the wallet-recharge code the clients already handle", () => {
  for (const tool of ["kundli", "matching", "palmistry", "face-reading"] as const) {
    const info = paywallInfo(tool);
    assert.equal(info.code, "WALLET_RECHARGE_REQUIRED");
    assert.equal(info.pricePaise, info.priceRupees * 100);
  }
});
