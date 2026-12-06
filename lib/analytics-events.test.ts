import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:analytics-events
// (Plain `node --test` is file ko seedha nahi chala sakta — Node ESM ko
// extensionless import "./analytics-events" nahi milta; isliye script
// pehle tsc se CommonJS me compile karke phir node --test chalata hai.)
import {
  ANALYTICS_TOOLS,
  TOOL_LABELS,
  isAnalyticsEvent,
  isAnalyticsTool,
  toolFromPath,
} from "./analytics-events";

test("8 tools fixed hain — koi tool bina dashboard update ke add/remove nahi", () => {
  assert.deepEqual([...ANALYTICS_TOOLS], [
    "kundli",
    "matching",
    "chat",
    "rashifal",
    "panchang",
    "remedies",
    "palmistry",
    "face-reading",
  ]);
  for (const tool of ANALYTICS_TOOLS) {
    assert.ok(TOOL_LABELS[tool].length > 0, tool);
  }
});

test("galat event/tool reject hota hai — personal data wala event kabhi nahi", () => {
  assert.equal(isAnalyticsEvent("page_view"), true);
  assert.equal(isAnalyticsEvent("tool_complete"), true);
  assert.equal(isAnalyticsEvent("user_name"), false);
  assert.equal(isAnalyticsEvent("phone"), false);
  assert.equal(isAnalyticsTool("kundli"), true);
  assert.equal(isAnalyticsTool("admin"), false);
  assert.equal(isAnalyticsTool(""), false);
});

test("toolFromPath: locale + bare path dono, galat path null", () => {
  assert.equal(toolFromPath("/hi/kundli"), "kundli");
  assert.equal(toolFromPath("/kundli"), "kundli");
  assert.equal(toolFromPath("/en/daily/sagittarius"), "rashifal");
  assert.equal(toolFromPath("/en/matching"), "matching");
  assert.equal(toolFromPath("/en/chat"), "chat");
  assert.equal(toolFromPath("/en/panchang"), "panchang");
  assert.equal(toolFromPath("/en/remedies"), "remedies");
  assert.equal(toolFromPath("/en/palmistry"), "palmistry");
  assert.equal(toolFromPath("/face-reading"), "face-reading");
  assert.equal(toolFromPath("/wallet"), "wallet");
  assert.equal(toolFromPath("/"), "home");
  assert.equal(toolFromPath("/en/about"), null);
  assert.equal(toolFromPath(null), null);
});
