import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FORBIDDEN_PRESSURE_PHRASES,
  loginCopy,
  paywallCopy,
} from "./caring-copy";

const TOOLS = ["kundli", "matching", "palmistry", "face-reading"] as const;
const LANGS = ["hi", "hinglish", "en"] as const;

test("every paid tool has caring paywall copy in all 3 languages", () => {
  for (const tool of TOOLS) {
    for (const lang of LANGS) {
      const c = paywallCopy(tool, lang);
      assert.ok(c.title.length > 5, `${tool}/${lang} title`);
      assert.ok(c.sub.length > 10, `${tool}/${lang} sub`);
      assert.ok(c.whatYouGet.length >= 3, `${tool}/${lang} what-you-get`);
      // SANNI rule (2026-12-03): price NEVER shown in UI copy — the
      // per-use price lives only in lib/tool-pricing.ts.
      assert.ok(!c.trust.includes("₹2"), `${tool}/${lang} trust must never show the ₹2 price`);
      assert.ok(!c.trust.includes("₹"), `${tool}/${lang} trust must not show any price`);
      assert.ok(c.trust.includes("hidden charge") || c.trust.includes("hidden charges"), `${tool}/${lang} trust must still say no hidden charges`);
      assert.ok(c.trust.includes("Secure payment"), `${tool}/${lang} trust must still say secure payment`);
      assert.ok(!c.trust.includes("₹11") && !c.trust.includes("₹21"), `${tool}/${lang} trust must not present top-up packs as the price`);
    }
  }
});

test("paywall and login copy never pressure, guilt, scare or rush the user", () => {
  const texts: string[] = [];
  for (const tool of TOOLS) {
    for (const lang of LANGS) {
      const c = paywallCopy(tool, lang);
      texts.push(c.title, c.sub, c.trust, ...c.whatYouGet);
    }
  }
  for (const lang of LANGS) texts.push(loginCopy(lang));
  for (const phrase of FORBIDDEN_PRESSURE_PHRASES) {
    for (const text of texts) {
      assert.ok(
        !text.toLowerCase().includes(phrase.toLowerCase()),
        `forbidden phrase "${phrase}" found in: ${text}`,
      );
    }
  }
});

test("paywall copy says 'no rush' in every language", () => {
  for (const tool of TOOLS) {
    assert.ok(paywallCopy(tool, "hi").sub.includes("Koi jaldi nahi"));
    assert.ok(paywallCopy(tool, "hinglish").sub.includes("Koi jaldi nahi"));
    assert.ok(paywallCopy(tool, "en").sub.toLowerCase().includes("no rush"));
  }
});

test("what-you-get never claims a saved report except for Kundli", () => {
  // Kundli IS saved (charts table + GET returns it). The other three
  // results are not stored, so claiming otherwise would be dishonest.
  const kundli = paywallCopy("kundli", "en").whatYouGet.join(" ");
  assert.ok(kundli.toLowerCase().includes("saved"));
  for (const tool of ["matching", "palmistry", "face-reading"] as const) {
    const joined = paywallCopy(tool, "en").whatYouGet.join(" ").toLowerCase();
    assert.ok(!joined.includes("saved"), `${tool} must not claim a saved report`);
  }
});

test("login copy explains the honest reason for logging in", () => {
  assert.ok(loginCopy("hi").includes("2 free"));
  assert.ok(loginCopy("en").includes("2 free"));
  assert.ok(!loginCopy("en").toLowerCase().includes("hurry"));
});
