import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanPlaceDisplay } from "./place-display";

// SANNI ka screenshot (10 Dec 2026, /en/matching): "Patna, Patna Rural,
// Patna, Bihar, India" — "Patna" 3 baar.
test("Patna: duplicate name + Rural county part hat te hain", () => {
  assert.equal(
    cleanPlaceDisplay("Patna, Patna Rural, Patna, Bihar, India"),
    "Patna, Bihar, India"
  );
});

// SANNI: "Delhi Delhi Delhi Rural Delhi" bhi ek baar "Delhi" hona chahiye.
test("Delhi: city + district + state ka repeat ek baar hota hai", () => {
  assert.equal(
    cleanPlaceDisplay("Delhi, Delhi Rural, Delhi, Delhi, India"),
    "Delhi, India"
  );
  assert.equal(
    cleanPlaceDisplay("Delhi, Delhi, India"),
    "Delhi, India"
  );
});

// District ka naam alag ho to hierarchy poori rehti hai — kuch nahi hatta.
test("alag district / pincode untouched rehte hain", () => {
  assert.equal(
    cleanPlaceDisplay("Hajipur, Vaishali, Bihar, 844101, India"),
    "Hajipur, Vaishali, Bihar, 844101, India"
  );
  assert.equal(
    cleanPlaceDisplay("Mahua, Vaishali, Bihar, 844101"),
    "Mahua, Vaishali, Bihar, 844101"
  );
});

// Mohalla/suburb ka naam alag ho to rehta hai — "South Delhi" Delhi nahi hai.
test("suburb / mohalla ke alag naam rehte hain", () => {
  assert.equal(
    cleanPlaceDisplay("Lajpat Nagar, South Delhi, Delhi, India"),
    "Lajpat Nagar, South Delhi, Delhi, India"
  );
});

// "New Delhi" ek alag jagah hai — "Delhi" se merge nahi hoti.
test("New Delhi alag jagah hai, Delhi se merge nahi hoti", () => {
  assert.equal(
    cleanPlaceDisplay("New Delhi, Delhi, India"),
    "New Delhi, Delhi, India"
  );
});

// Alag state wale same-naam sheher alag rehte hain (mergeResults unhe
// region se alag rakhta hai; display me state hi farak hai).
test("alag state wale Patna alag dikhte hain", () => {
  assert.equal(
    cleanPlaceDisplay("Patna, Uttar Pradesh, India"),
    "Patna, Uttar Pradesh, India"
  );
  assert.equal(
    cleanPlaceDisplay("Patna, Chhattisgarh, India"),
    "Patna, Chhattisgarh, India"
  );
  assert.equal(
    cleanPlaceDisplay("Patna, Odisha, India"),
    "Patna, Odisha, India"
  );
});

// "Patna District" bhi duplicate naam hai — district ka naam sheher
// jaisa ho to uska alag se likhna bekaar hai.
test("District suffix wala duplicate bhi hatta hai", () => {
  assert.equal(
    cleanPlaceDisplay("Patna, Patna District, Bihar, India"),
    "Patna, Bihar, India"
  );
});

// Pehle se saaf display bilkul waisa ka waisa rehta hai.
test("saaf display untouched rehta hai", () => {
  assert.equal(
    cleanPlaceDisplay("Patna, Bihar, India"),
    "Patna, Bihar, India"
  );
  assert.equal(
    cleanPlaceDisplay("Mumbai, Maharashtra, India"),
    "Mumbai, Maharashtra, India"
  );
});

// Khaali / galat input waisa ka waisa laut ta hai — crash nahi.
test("khaali input passthrough", () => {
  assert.equal(cleanPlaceDisplay(""), "");
});
