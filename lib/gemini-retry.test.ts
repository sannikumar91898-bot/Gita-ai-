import test from "node:test";
import assert from "node:assert/strict";

import {
  GEMINI_MAX_ATTEMPTS,
  GEMINI_RETRY_DELAYS_MS,
  geminiBackoffMs,
  isRetryableGeminiStatus,
  parseRetryAfterSeconds,
} from "./gemini-retry";

test("429 and 5xx are retryable; other 4xx are not", () => {
  assert.equal(isRetryableGeminiStatus(429), true);
  assert.equal(isRetryableGeminiStatus(502), true);
  assert.equal(isRetryableGeminiStatus(503), true);
  assert.equal(isRetryableGeminiStatus(500), true);
  assert.equal(isRetryableGeminiStatus(404), false);
  assert.equal(isRetryableGeminiStatus(400), false);
  assert.equal(isRetryableGeminiStatus(401), false);
  assert.equal(isRetryableGeminiStatus(200), false);
});

test("backoff follows 800ms then 1800ms and honours Retry-After up to 5s", () => {
  assert.equal(geminiBackoffMs(0), 800);
  assert.equal(geminiBackoffMs(1), 1800);
  assert.equal(geminiBackoffMs(5), 1800);
  assert.equal(geminiBackoffMs(0, 2), 2000);
  assert.equal(geminiBackoffMs(0, 120), 5000);
});

test("Retry-After parses plain seconds only", () => {
  assert.equal(parseRetryAfterSeconds("2"), 2);
  assert.equal(parseRetryAfterSeconds(null), undefined);
  assert.equal(parseRetryAfterSeconds(undefined), undefined);
  assert.equal(parseRetryAfterSeconds("garbage"), undefined);
});

test("at most 3 attempts with 2 delays", () => {
  assert.equal(GEMINI_MAX_ATTEMPTS, 3);
  assert.deepEqual(GEMINI_RETRY_DELAYS_MS, [800, 1800]);
});
