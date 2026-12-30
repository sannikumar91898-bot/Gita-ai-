// lib/chat-scroll.test.ts — chalane ka tareeka baaki lib tests jaisa:
//   tsc lib/chat-scroll.ts lib/chat-scroll.test.ts --module commonjs \
//     --target es2022 --moduleResolution node --skipLibCheck \
//     --esModuleInterop --jsx react --outDir .tmp-chat-scroll-test
//   node --test .tmp-chat-scroll-test/chat-scroll.test.js
import { test } from "node:test";
import assert from "node:assert/strict";
import { distanceFromBottom, isKeyboardOpen, isNearBottom } from "./chat-scroll";

test("bilkul neeche hai to near-bottom", () => {
  const el = { scrollHeight: 2000, scrollTop: 1400, clientHeight: 600 };
  assert.equal(distanceFromBottom(el), 0);
  assert.equal(isNearBottom(el), true);
});

test("thoda upar (threshold ke andar) hai to bhi near-bottom", () => {
  const el = { scrollHeight: 2000, scrollTop: 1300, clientHeight: 600 };
  assert.equal(distanceFromBottom(el), 100);
  assert.equal(isNearBottom(el), true);
});

test("upar purane message padh raha hai to near-bottom nahi — zabardasti scroll nahi hoga", () => {
  const el = { scrollHeight: 2000, scrollTop: 200, clientHeight: 600 };
  assert.equal(distanceFromBottom(el), 1200);
  assert.equal(isNearBottom(el), false);
});

test("keyboard khula: visual viewport layout se kaafi chhota", () => {
  assert.equal(isKeyboardOpen(420, 800), true);
  assert.equal(isKeyboardOpen(800, 800), false);
  // URL bar chhupne se hone wala chhota badlav keyboard nahi hai.
  assert.equal(isKeyboardOpen(740, 800), false);
});
