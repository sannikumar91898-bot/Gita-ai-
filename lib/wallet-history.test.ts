import test from "node:test";
import assert from "node:assert/strict";
import {
  creditedPaise,
  mergeHistory,
  type ChargeRow,
  type DakshinaRow,
  type RechargeRow,
} from "./wallet-history";

test("creditedPaise: no bonus below ₹51", () => {
  assert.equal(creditedPaise(1100), 1100);
  assert.equal(creditedPaise(2100), 2100);
});

test("creditedPaise: 10% bonus on ₹51+ packs, floored", () => {
  assert.equal(creditedPaise(5100), 5600); // ₹51 + ₹5 bonus
  assert.equal(creditedPaise(10100), 11100); // ₹101 + ₹10 bonus
  assert.equal(creditedPaise(12100), 13300); // ₹121 + ₹12 bonus
  assert.equal(creditedPaise(15100), 16600); // ₹151 + ₹15 bonus
});

test("mergeHistory: newest first across both sources", () => {
  const recharges: RechargeRow[] = [
    { id: "p1", amountPaise: 5100, paidAt: new Date("2026-12-01T10:00:00Z"), createdAt: new Date("2026-12-01T09:00:00Z") },
  ];
  const charges: ChargeRow[] = [
    { id: "c1", kind: "kundli", amountPaise: -200, balanceAfterPaise: 5400, createdAt: new Date("2026-12-02T10:00:00Z") },
    { id: "c2", kind: "matching", amountPaise: -200, balanceAfterPaise: 5200, createdAt: new Date("2026-11-30T10:00:00Z") },
  ];
  const out = mergeHistory(recharges, charges);
  assert.deepEqual(
    out.map((i) => i.id),
    ["tx-c1", "pay-p1", "tx-c2"]
  );
  assert.equal(out[0].balanceAfterPaise, 5400);
  // Recharge shows the credited amount (pack + bonus), balance unknown.
  assert.equal(out[1].amountPaise, 5600);
  assert.equal(out[1].balanceAfterPaise, null);
});

test("mergeHistory: recharge falls back to createdAt when paidAt is null", () => {
  const out = mergeHistory(
    [{ id: "p1", amountPaise: 1100, paidAt: null, createdAt: new Date("2026-12-01T10:00:00Z") }],
    []
  );
  assert.equal(out.length, 1);
  assert.equal(out[0].createdAt, "2026-12-01T10:00:00.000Z");
});

test("mergeHistory: empty sources give an empty list", () => {
  assert.deepEqual(mergeHistory([], []), []);
});

test("mergeHistory: chat deduction shows like any other charge", () => {
  const charges: ChargeRow[] = [
    { id: "chat1", kind: "chat", amountPaise: -200, balanceAfterPaise: 900, createdAt: new Date("2026-12-30T10:00:00Z") },
  ];
  const out = mergeHistory([], charges);
  assert.equal(out.length, 1);
  assert.equal(out[0].kind, "chat");
  assert.equal(out[0].amountPaise, -200);
  assert.equal(out[0].balanceAfterPaise, 900);
});

test("mergeHistory: respects the limit", () => {
  const charges: ChargeRow[] = Array.from({ length: 60 }, (_, i) => ({
    id: `c${i}`,
    kind: "kundli" as const,
    amountPaise: -200,
    balanceAfterPaise: null,
    createdAt: new Date(Date.UTC(2026, 11, 1, 0, 0, i)),
  }));
  assert.equal(mergeHistory([], charges).length, 50);
});

test("mergeHistory: dakshina donation shows as given-away, never credited", () => {
  const donations: DakshinaRow[] = [
    { id: "d1", amountPaise: 100000, paidAt: new Date("2026-12-05T10:00:00Z"), createdAt: new Date("2026-12-05T09:00:00Z") },
  ];
  const out = mergeHistory([], [], donations);
  assert.equal(out.length, 1);
  assert.equal(out[0].id, "dak-d1");
  assert.equal(out[0].kind, "dakshina");
  // Negative (money given away), NO 10% bonus math on ₹1000.
  assert.equal(out[0].amountPaise, -100000);
  assert.equal(out[0].balanceAfterPaise, null);
  assert.equal(out[0].createdAt, "2026-12-05T10:00:00.000Z");
});

test("mergeHistory: donation sorts newest-first with recharges and charges", () => {
  const recharges: RechargeRow[] = [
    { id: "p1", amountPaise: 5100, paidAt: new Date("2026-12-01T10:00:00Z"), createdAt: new Date("2026-12-01T09:00:00Z") },
  ];
  const donations: DakshinaRow[] = [
    { id: "d1", amountPaise: 50000, paidAt: new Date("2026-12-03T10:00:00Z"), createdAt: new Date("2026-12-03T09:00:00Z") },
  ];
  const out = mergeHistory(recharges, [], donations);
  assert.deepEqual(
    out.map((i) => i.id),
    ["dak-d1", "pay-p1"]
  );
  // Recharge still shows credited amount (pack + bonus); donation does not.
  assert.equal(out[1].amountPaise, 5600);
});
