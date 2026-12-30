import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: node --test lib/html-lang.test.ts
import { HTML_LANG_BY_LOCALE, htmlLangFor } from "./html-lang";

test("sab 10 locale ka sahi BCP-47 lang", () => {
  assert.deepEqual(Object.keys(HTML_LANG_BY_LOCALE).sort(), [
    "bn", "en", "gu", "hi", "hinglish", "kn", "ml", "mr", "ta", "te",
  ]);
  assert.equal(htmlLangFor("hi"), "hi");
  assert.equal(htmlLangFor("hinglish"), "hi-Latn");
  assert.equal(htmlLangFor("te"), "te");
  assert.equal(htmlLangFor("ml"), "ml");
});

test("unknown locale par en fallback", () => {
  assert.equal(htmlLangFor("xx"), "en");
  assert.equal(htmlLangFor(""), "en");
});
