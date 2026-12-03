import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:wallet-gate
// (Plain `node --test` is file ko seedha nahi chala sakta — Node ESM ko
// extensionless import "./wallet-gate" nahi milta; isliye script pehle
// tsc se CommonJS me compile karke phir node --test chalata hai.)
import {
  needsWalletRedirect,
  walletAllowsPaidUse,
  pricePaiseFor,
  freeLeftForTool,
  type WalletGateTool,
} from "./wallet-gate";

// SANNI rule (2026-12-03): Click → wallet check → balance hai to aage
// badho, free 0 + balance 0 ho tabhi Wallet. Price kabhi display nahi.

const TOOLS: WalletGateTool[] = [
  "kundli",
  "matching",
  "palmistry",
  "face-reading",
  "chat",
];

test("price comes from the central constant, never a hardcoded display value", () => {
  for (const tool of TOOLS) {
    assert.equal(pricePaiseFor(tool), 200, tool);
  }
});

test("free 0 + balance 0 → Wallet (har tool par)", () => {
  for (const tool of TOOLS) {
    assert.equal(needsWalletRedirect(0, 0, tool), true, tool);
  }
});

test("free 0 + balance ₹100 (10000 paise) → NO Wallet prompt, scan proceeds", () => {
  for (const tool of TOOLS) {
    assert.equal(needsWalletRedirect(0, 10000, tool), false, tool);
  }
});

test("free 0 + balance exactly one charge → proceeds; 1 paisa kam → Wallet", () => {
  assert.equal(needsWalletRedirect(0, 200, "face-reading"), false);
  assert.equal(needsWalletRedirect(0, 199, "face-reading"), true);
  assert.equal(needsWalletRedirect(0, 199, "chat"), true);
});

test("free left > 0 → never Wallet, even with zero balance", () => {
  assert.equal(needsWalletRedirect(1, 0, "kundli"), false);
  assert.equal(needsWalletRedirect(2, 0, "face-reading"), false);
});

test("premium / unlimited → never Wallet", () => {
  assert.equal(
    needsWalletRedirect(0, 0, "kundli", "2099-01-01T00:00:00.000Z"),
    false,
  );
  assert.equal(needsWalletRedirect("unlimited", 0, "kundli"), false);
  // Expired premium counts as non-premium.
  assert.equal(
    needsWalletRedirect(0, 0, "kundli", "2020-01-01T00:00:00.000Z"),
    true,
  );
});

test("freeLeft unknown (null) → fail-open, never block (server decides via 402)", () => {
  assert.equal(needsWalletRedirect(null, 0, "kundli"), false);
  assert.equal(needsWalletRedirect(undefined, 0, "kundli"), false);
});

test("walletAllowsPaidUse fails open when /api/me fails (no dead button)", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("network down");
  };
  try {
    assert.equal(await walletAllowsPaidUse("face-reading"), true);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("walletAllowsPaidUse reads fresh /api/me: balance → proceed, no balance → Wallet", async () => {
  const origFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () =>
      ({
        ok: true,
        json: async () => ({
          user: {
            walletBalancePaise: 10000,
            freeLeft: { "face-reading": 0 },
            premiumUntil: null,
          },
        }),
      }) as unknown as Response;
    assert.equal(await walletAllowsPaidUse("face-reading"), true);

    globalThis.fetch = async () =>
      ({
        ok: true,
        json: async () => ({
          user: {
            walletBalancePaise: 0,
            freeLeft: { "face-reading": 0 },
            premiumUntil: null,
          },
        }),
      }) as unknown as Response;
    assert.equal(await walletAllowsPaidUse("face-reading"), false);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("freeLeftForTool maps kebab to camelCase (real /api/me shape)", () => {
  assert.equal(freeLeftForTool({ faceReading: 0 }, "face-reading"), 0);
  assert.equal(freeLeftForTool({ faceReading: 2 }, "face-reading"), 2);
  // purana kebab mock bhi chale
  assert.equal(freeLeftForTool({ "face-reading": 0 }, "face-reading"), 0);
});

test("walletAllowsPaidUse with REAL /api/me shape (faceReading camelCase): ₹11 balance proceeds, ₹0 goes to Wallet", async () => {
  const origFetch = globalThis.fetch;
  try {
    // ₹11 = 1100 paise, charge ₹2 = 200 paise — balance kaafi hai, scan aage
    globalThis.fetch = async () =>
      ({
        ok: true,
        json: async () => ({
          user: {
            walletBalancePaise: 1100,
            freeLeft: { faceReading: 0 },
            premiumUntil: null,
          },
        }),
      }) as unknown as Response;
    assert.equal(await walletAllowsPaidUse("face-reading"), true);

    globalThis.fetch = async () =>
      ({
        ok: true,
        json: async () => ({
          user: {
            walletBalancePaise: 0,
            freeLeft: { faceReading: 0 },
            premiumUntil: null,
          },
        }),
      }) as unknown as Response;
    assert.equal(await walletAllowsPaidUse("face-reading"), false);
  } finally {
    globalThis.fetch = origFetch;
  }
});
