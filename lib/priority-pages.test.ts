import { test } from "node:test";
import assert from "node:assert/strict";
// Step 3 (2026-12-30) — priority sitemap lastmod asli date, auto-aaj nahi.
import {
  PRIORITY_CONTENT_UPDATED,
  priorityPageEntries,
  priorityPageUrls,
} from "./priority-pages";

test("lastmod: daily aaj ka, baaki asli content date", () => {
  const entries = priorityPageEntries("2027-01-15");
  assert.equal(entries.length, priorityPageUrls().length);
  for (const { url, lastmod } of entries) {
    if (url.includes("/daily")) assert.equal(lastmod, "2027-01-15", url);
    else assert.equal(lastmod, PRIORITY_CONTENT_UPDATED, url);
  }
  assert.match(PRIORITY_CONTENT_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
});

test("matching priority me hai, duplicate nahi", () => {
  const urls = priorityPageUrls();
  assert.ok(urls.includes("https://www.gitatalk.in/en/matching"));
  assert.equal(new Set(urls).size, urls.length);
});

test("About priority me hi/en hai, hinglish nahi (sitemap.ts se mel)", () => {
  const urls = priorityPageUrls();
  assert.ok(urls.includes("https://www.gitatalk.in/hi/about"));
  assert.ok(urls.includes("https://www.gitatalk.in/en/about"));
  assert.ok(!urls.includes("https://www.gitatalk.in/hinglish/about"));
});
