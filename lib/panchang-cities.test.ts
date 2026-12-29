import { test } from "node:test";
import assert from "node:assert/strict";
import { PANCHANG_CITIES, cityBySlug, dayChoghadiya } from "./panchang-cities";

test("50 sheher, slug alag-alag, lat/lng Bharat ke andar", () => {
  assert.equal(PANCHANG_CITIES.length, 50);
  assert.equal(new Set(PANCHANG_CITIES.map((c) => c.slug)).size, 50);
  for (const c of PANCHANG_CITIES) {
    assert.ok(c.lat > 6 && c.lat < 38 && c.lng > 68 && c.lng < 98, c.slug);
  }
  assert.equal(cityBySlug("patna")?.nameHi, "पटना");
  assert.equal(cityBySlug("nahi-hai"), undefined);
});

test("Chaughadiya: Somvaar pehla Amrit, 8 bhaag suryoday se suryast tak", () => {
  const rows = dayChoghadiya(1, "06:00", "18:00");
  assert.equal(rows.length, 8);
  assert.equal(rows[0].name, "Amrit");
  assert.equal(rows[0].from, "06:00");
  assert.equal(rows[7].to, "18:00");
  assert.equal(dayChoghadiya(0, "06:00", "18:00")[0].name, "Udveg");
  assert.deepEqual(dayChoghadiya(1, null, null), []);
});
