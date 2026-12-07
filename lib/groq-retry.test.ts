import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:groq-retry
// (Plain `node --test` cannot run this file directly — Node ESM cannot
// resolve the extensionless import "./groq-retry"; the script first
// compiles to CommonJS with tsc, then runs node --test.)
import {
  GROQ_MAX_ATTEMPTS_PER_MODEL,
  backoffDelayMs,
  callWithGroqRetries,
  getGroqFallbackReply,
  GroqTransientUnavailableError,
  isModelNotFoundError,
  isRetryableGroqError,
  parseFallbackModels,
  retryAfterSecondsOf,
} from "./groq-retry";

// SANNI rule (2026-12-06): Gita chat must not show "Server is currently
// busy" on a transient Groq failure (429 / 503 / network). Retry first,
// then the fallback model, then a calm reply — never a fear message.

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
