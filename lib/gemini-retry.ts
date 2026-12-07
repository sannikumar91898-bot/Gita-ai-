// lib/gemini-retry.ts
//
// Retry helpers for the Gemini REST call used by the Kundli AI reading.
//
// BUG (2026-12-06, issue #5): the Kundli PDF showed
// "AI विश्लेषण अभी उपलब्ध नहीं है" even though the chart itself was
// fine. Cause: app/api/kundli/helpers.ts made exactly ONE
// generateContent attempt — a 429, a 5xx or a timeout returned
// { text: null } at once, the cache stayed empty, GET never
// regenerated, and the client offered no retry, so the missing reading
// was permanent and the PDF printed only the note.
//
// FIX: retry retryable failures with backoff (same delays as the Groq
// chat retry in lib/groq-retry.ts: 800ms, then 1800ms, honouring
// Retry-After up to 5s), and let GET regenerate a missing reading
// from the saved chart. A 4xx other than 429 is never retried.
// Pricing / wallet / Premium / astrologer experience are untouched
// by this file.

export const GEMINI_MAX_ATTEMPTS = 3;

// Delays between attempts (ms): ~0.8s, then ~1.8s.
export const GEMINI_RETRY_DELAYS_MS = [800, 1800];

// Honour a server Retry-After header when it is small; never wait more
// than this for one retry.
export const GEMINI_MAX_RETRY_AFTER_MS = 5000;

const RETRYABLE_STATUS = new Set([429, 502, 503, 504]);

/** True for a Gemini HTTP status worth retrying: 429 or any 5xx.
 * 400 / 401 / 403 / 404 are NOT retryable — retrying them can never
 * succeed (e.g. a retired model name returns 404). */
export function isRetryableGeminiStatus(status: number): boolean {
  if (RETRYABLE_STATUS.has(status)) return true;
  return status >= 500 && status < 600;
}

/** Seconds from a Retry-After header value ("120" or "2"), if usable. */
export function parseRetryAfterSeconds(
  raw: string | null | undefined,
): number | undefined {
  if (raw == null) return undefined;
  const n = Number(String(raw).trim());
  if (!Number.isFinite(n) || n < 0) return undefined;
  return n;
}

/** Delay (ms) before attempt `attempt` (0-based). Pure + deterministic
 * so tests can assert on it. */
export function geminiBackoffMs(
  attempt: number,
  retryAfterSeconds?: number,
): number {
  if (typeof retryAfterSeconds === "number" && retryAfterSeconds >= 0) {
    return Math.min(
      Math.round(retryAfterSeconds * 1000),
      GEMINI_MAX_RETRY_AFTER_MS,
    );
  }
  const idx = Math.min(
    Math.max(attempt, 0),
    GEMINI_RETRY_DELAYS_MS.length - 1,
  );
  return GEMINI_RETRY_DELAYS_MS[idx];
}
