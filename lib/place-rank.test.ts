import { test } from "node:test";
import assert from "node:assert/strict";
import { rankPlaces } from "./place-rank";

// SANNI screenshot 30 Dec 2026 (/hi/matching): "Patna" ki list.
// Patna, Bihar, India sabse pehle; galat Patna sab neeche.
test("Patna: Bihar wala sheher pehle, galat Patna neeche", () => {
  const input = [
    { name: "Patna", display: "Patna, Uttar Pradesh, India", kind: "village" },
    { name: "Patnos", display: "Patnos, Ağrı, Republic of Türkiye", kind: "town" },
    { name: "Patna", display: "Patna, Bihar, India", kind: "city" },
    { name: "Patna", display: "Patna, Scotland, United Kingdom", kind: "village" },
    { name: "Patna", display: "Patna, Chhattisgarh, India", kind: "village" },
  ];
  const out = rankPlaces(input, "Patna");
  assert.equal(out[0].display, "Patna, Bihar, India");
  // Videshi aur prefix-wale sabse neeche, koi result hata nahi.
  assert.equal(out.length, 5);
  assert.equal(out[out.length - 1].display, "Patnos, Ağrı, Republic of Türkiye");
  const biharIdx = out.findIndex((p) => p.display.includes("Bihar"));
  const scotlandIdx = out.findIndex((p) => p.display.includes("Scotland"));
  assert.ok(biharIdx < scotlandIdx);
});

test("exact naam prefix se upar, India videsh se upar", () => {
  const out = rankPlaces(
    [
      { name: "Delhi Cantonment", display: "Delhi Cantonment, Delhi, India", kind: "suburb" },
      { name: "Delhi", display: "Delhi, Ontario, Canada", kind: "town" },
      { name: "Delhi", display: "Delhi, India", kind: "city" },
    ],
    "Delhi"
  );
  assert.equal(out[0].display, "Delhi, India");
  assert.equal(out[1].display, "Delhi, Ontario, Canada");
});
