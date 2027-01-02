import { test } from "node:test";
import assert from "node:assert/strict";
import {
  decideAutoRecharge,
  autoRechargeCreditPaise,
  istMonthStart,
  isAutoRechargePack,
} from "./auto-recharge";

const base = {
  enabled: true,
  mandateStatus: "active",
  balancePaise: 100,
  thresholdPaise: 200,
  amountPaise: 5100,
  monthlyCapPaise: 50000,
  monthSpentPaise: 0,
  hasOpenDebit: false,
  hasContact: true,
};

test("balance threshold se kam + active mandate = trigger", () => {
  assert.equal(decideAutoRecharge(base).trigger, true);
});
test("mandate pending par kabhi debit nahi", () => {
  assert.equal(
    decideAutoRecharge({ ...base, mandateStatus: "pending" }).trigger,
    false
  );
});
test("balance theek hai to trigger nahi", () => {
  assert.equal(decideAutoRecharge({ ...base, balancePaise: 200 }).trigger, false);
});
test("monthly cap ₹500 cross nahi hoga", () => {
  assert.equal(
    decideAutoRecharge({ ...base, monthSpentPaise: 46000 }).trigger,
    false
  );
  assert.equal(
    decideAutoRecharge({ ...base, monthSpentPaise: 44900 }).trigger,
    true
  );
});
test("ek debit chal raha ho to doosra nahi", () => {
  assert.equal(decideAutoRecharge({ ...base, hasOpenDebit: true }).trigger, false);
});
test("pack sirf 11/21/51/101/121/151", () => {
  for (const p of [1100, 2100, 5100, 10100, 12100, 15100])
    assert.equal(isAutoRechargePack(p), true);
  assert.equal(isAutoRechargePack(5000), false);
});
test("credit bonus manual recharge jaisa", () => {
  assert.equal(autoRechargeCreditPaise(1100), 1100);
  assert.equal(autoRechargeCreditPaise(5100), 5600);
  assert.equal(autoRechargeCreditPaise(15100), 16600);
});
test("IST month start", () => {
  // 2026-12-29 09:37 IST = 04:07 UTC
  const start = istMonthStart(new Date("2026-12-29T04:07:00Z"));
  assert.equal(start.toISOString(), "2026-11-30T18:30:00.000Z");
});
