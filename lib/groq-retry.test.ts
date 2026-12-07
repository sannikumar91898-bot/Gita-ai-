import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:groq-retry
// (Plain `node --test` cannot run this file directly — Node ESM cannot
// resolve the extensionless import "./groq-retry"; the script first
// compiles to CommonJS with tsc, then runs node --test.)
import {
  GROQ_LONG_RETRY_AFTER_SECONDS,
  GROQ_MAX_ATTEMPTS_PER_MODEL,
  backoffDelayMs,
  callWithGroqRetries,
  getGroqFallbackReply,
  GroqTransientUnavailableError,
  isGroqUnavailableError,
  isModelNotFoundError,
  isRetryableGroqError,
  parseFallbackModels,
  retryAfterSecondsOf,
} from "./groq-retry";

// SANNI rule (2026-12-06): Gita chat must not show "Server is currently
// busy" on a transient Groq failure (429 / 503 / network). Retry first,
// then the fallback model, then a calm reply — never a fear message.
// FIX-2 (2026-12-07): 401 / 403 / 413, a long Retry-After (daily cap)
// and a blown deadline must also end in the calm fallback, never "busy".

const noSleep = async (_ms: number) => {};
const instantDelay = () => 0;

function errWith(status: number, message = "boom"): Error & { status: number } {
  const e = new Error(message) as Error & { status: number };
  e.status = status;
  return e;
}

test("429 / 502 / 503 / 504 / 5xx are retryable; 400 / 401 / 403 / 404 are not", () => {
  for (const s of [429, 500, 502, 503, 504]) {
    assert.equal(isRetryableGroqError(errWith(s)), true, `status ${s}`);
  }
  for (const s of [400, 401, 403, 404]) {
    assert.equal(isRetryableGroqError(errWith(s)), false, `status ${s}`);
  }
});

test("transient network errors are retryable; plain errors are not", () => {
  for (const code of ["ECONNRESET", "ECONNABORTED", "ETIMEDOUT", "EAI_AGAIN"]) {
    const e = new Error("network down") as Error & { code: string };
    e.code = code;
    assert.equal(isRetryableGroqError(e), true, code);
  }
  assert.equal(isRetryableGroqError(new Error("something broke")), false);
  assert.equal(isRetryableGroqError(null), false);
  assert.equal(isRetryableGroqError(undefined), false);
  assert.equal(
    isRetryableGroqError(new Error("Rate limit exceeded, try later")),
    true
  );
  assert.equal(
    isRetryableGroqError(new Error("The model is overloaded")),
    true
  );
});

test("404 / decommissioned is model-not-found, never retried", () => {
  assert.equal(isModelNotFoundError(errWith(404, "model not found")), true);
  assert.equal(
    isModelNotFoundError(new Error("model has been decommissioned")),
    true
  );
  assert.equal(isModelNotFoundError(errWith(503)), false);
});

test("backoff delays: 800ms then 1800ms, capped; Retry-After honoured + capped", () => {
  assert.equal(backoffDelayMs(0), 800);
  assert.equal(backoffDelayMs(1), 1800);
  assert.equal(backoffDelayMs(5), 1800);
  assert.equal(backoffDelayMs(0, 2), 2000);
  assert.equal(backoffDelayMs(0, 30), 5000);
  assert.equal(retryAfterSecondsOf(errWith(429)), undefined);
  const withHeader = errWith(429) as Error & {
    status: number;
    headers: Record<string, string>;
  };
  withHeader.headers = { "retry-after": "3" };
  assert.equal(retryAfterSecondsOf(withHeader), 3);
});

test("retry loop: 429 twice then success returns the success (3 calls)", async () => {
  let calls = 0;
  const out = await callWithGroqRetries(
    ["model-a"],
    async () => {
      calls++;
      if (calls < 3) throw errWith(429, "rate limited");
      return "ok";
    },
    { sleepFn: noSleep, delayFor: instantDelay }
  );
  assert.equal(out, "ok");
  assert.equal(calls, 3);
});

test("retry loop: 429 forever throws GroqTransientUnavailableError after 3 attempts", async () => {
  let calls = 0;
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a"],
        async () => {
          calls++;
          throw errWith(503, "overloaded");
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  assert.equal(calls, GROQ_MAX_ATTEMPTS_PER_MODEL);
});

test("retry loop: 400 throws immediately with no retry", async () => {
  let calls = 0;
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a", "model-b"],
        async () => {
          calls++;
          throw errWith(400, "bad request");
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => (e as Error).message === "bad request"
  );
  assert.equal(calls, 1);
});

test("retry loop: model-not-found on primary moves to the fallback model", async () => {
  const seen: string[] = [];
  const out = await callWithGroqRetries(
    ["model-a", "model-b"],
    async (model) => {
      seen.push(model);
      if (model === "model-a") throw errWith(404, "model not found");
      return "from-b";
    },
    { sleepFn: noSleep, delayFor: instantDelay }
  );
  assert.equal(out, "from-b");
  assert.deepEqual(seen, ["model-a", "model-b"]);
});

test("retry loop: retryable failure on primary tries the fallback model too", async () => {
  const seen: string[] = [];
  const out = await callWithGroqRetries(
    ["model-a", "model-b"],
    async (model) => {
      seen.push(model);
      if (model === "model-a") throw errWith(503, "overloaded");
      return "from-b";
    },
    { sleepFn: noSleep, delayFor: instantDelay }
  );
  assert.equal(out, "from-b");
  assert.equal(seen.filter((m) => m === "model-a").length, 3);
  assert.equal(seen.filter((m) => m === "model-b").length, 1);
});

test("fallback reply: all 10 locales, calm tone, no busy/fear words", () => {
  const banned = [
    "busy",
    "server",
    "try again in 1 minute",
    "guarantee",
    "100%",
    "dosh",
    "doob",
  ];
  for (const lang of [
    "en",
    "hi",
    "hinglish",
    "te",
    "ta",
    "kn",
    "bn",
    "mr",
    "gu",
    "ml",
  ]) {
    const text = getGroqFallbackReply(lang);
    assert.ok(text.length > 40, `${lang}: too short`);
    for (const word of banned) {
      assert.ok(
        !text.toLowerCase().includes(word),
        `${lang}: contains banned word "${word}"`
      );
    }
  }
  // Unknown language falls back to English.
  assert.equal(getGroqFallbackReply("xx"), getGroqFallbackReply("en"));
});

test("parseFallbackModels: env list wins, empty env keeps defaults", () => {
  assert.deepEqual(parseFallbackModels("a/b, c/d", ["x"]), ["a/b", "c/d"]);
  assert.deepEqual(parseFallbackModels("", ["x"]), ["x"]);
  assert.deepEqual(parseFallbackModels(undefined, ["x"]), ["x"]);
  assert.deepEqual(parseFallbackModels("  , , ", ["x"]), ["x"]);
});

// --- FIX-2 tests (2026-12-07) ---

test("isGroqUnavailableError: 401 / 403 / 413 and decommissioned 400; plain 400 is not", () => {
  assert.equal(isGroqUnavailableError(errWith(401, "invalid api key")), true);
  assert.equal(isGroqUnavailableError(errWith(403, "forbidden")), true);
  assert.equal(isGroqUnavailableError(errWith(413, "request too large")), true);
  assert.equal(
    isGroqUnavailableError(errWith(400, "model has been decommissioned")),
    true
  );
  assert.equal(isGroqUnavailableError(errWith(400, "bad request")), false);
  assert.equal(isGroqUnavailableError(errWith(429, "rate limited")), false);
  assert.equal(isGroqUnavailableError(errWith(503, "overloaded")), false);
});

test("retry loop: 401 throws GroqTransientUnavailableError at once, no retry, fallback model not tried", async () => {
  let calls = 0;
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a", "model-b"],
        async () => {
          calls++;
          throw errWith(401, "invalid api key");
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  assert.equal(calls, 1);
});

test("retry loop: 413 throws GroqTransientUnavailableError at once, no retry", async () => {
  let calls = 0;
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a"],
        async () => {
          calls++;
          throw errWith(413, "request too large");
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  assert.equal(calls, 1);
});

test("retry loop: Retry-After over 10s fails fast to GroqTransientUnavailableError, no retry", async () => {
  assert.ok(GROQ_LONG_RETRY_AFTER_SECONDS >= 10);
  let calls = 0;
  const err = errWith(429, "rate limited") as Error & {
    status: number;
    headers: Record<string, string>;
  };
  err.headers = { "retry-after": "410" }; // daily-cap 429: "try again in 6m50s"
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a", "model-b"],
        async () => {
          calls++;
          throw err;
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  assert.equal(calls, 1);
});

test("retry loop: small Retry-After (2s) still retries the same model", async () => {
  let calls = 0;
  const err = errWith(429, "rate limited") as Error & {
    status: number;
    headers: Record<string, string>;
  };
  err.headers = { "retry-after": "2" };
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a"],
        async () => {
          calls++;
          throw err;
        },
        { sleepFn: noSleep, delayFor: instantDelay }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  assert.equal(calls, GROQ_MAX_ATTEMPTS_PER_MODEL);
});

test("retry loop: deadline exceeded throws GroqTransientUnavailableError without more attempts", async () => {
  // Fake clock: start at 0, still 0 at the first attempt check, then
  // jumps past the 500ms deadline before the second attempt.
  const times = [0, 0, 1000, 2000];
  let ti = 0;
  const nowFn = () => times[Math.min(ti++, times.length - 1)];
  let calls = 0;
  await assert.rejects(
    () =>
      callWithGroqRetries(
        ["model-a"],
        async () => {
          calls++;
          throw errWith(429, "rate limited");
        },
        { sleepFn: noSleep, delayFor: instantDelay, deadlineMs: 500, nowFn }
      ),
    (e: unknown) => e instanceof GroqTransientUnavailableError
  );
  // First attempt ran, then the deadline check stopped the second one.
  assert.equal(calls, 1);
});
