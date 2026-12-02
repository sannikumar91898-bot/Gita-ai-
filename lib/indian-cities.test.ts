import { test } from "node:test";
import assert from "node:assert/strict";
import { findIndianCity, searchIndianCities } from "./indian-cities";

// Chat onboarding step 6 fallback: Delhi / Mumbai must resolve even
// when the Open-Meteo geocoding API is unreachable.
test("Delhi and Mumbai resolve from the fallback list", () => {
  const delhi = findIndianCity("Delhi");
  assert.ok(delhi);
  assert.equal(delhi?.timeZone, "Asia/Kolkata");
  assert.ok(Math.abs((delhi?.lat ?? 0) - 28.61) < 0.05);
  assert.ok(Math.abs((delhi?.lng ?? 0) - 77.21) < 0.05);

  const mumbai = findIndianCity("Mumbai");
  assert.ok(mumbai);
  assert.equal(mumbai?.timeZone, "Asia/Kolkata");
});

test("CitySearchInput labels resolve: first comma segment is used", () => {
  // Suggestions produce labels like "Delhi, Delhi, India".
  assert.equal(findIndianCity("Delhi, Delhi, India")?.name, "delhi");
  assert.equal(findIndianCity("Mumbai, Maharashtra, India")?.name, "mumbai");
});

test("old city names resolve through aliases", () => {
  assert.equal(findIndianCity("Bombay")?.name, "mumbai");
  assert.equal(findIndianCity("Calcutta")?.name, "kolkata");
  assert.equal(findIndianCity("Bangalore")?.name, "bengaluru");
  assert.equal(findIndianCity("New Delhi")?.name, "delhi");
});

test("unknown places return null (caller keeps previous behaviour)", () => {
  assert.equal(findIndianCity(""), null);
  assert.equal(findIndianCity("Somewhere Unknown") , null);
  assert.equal(findIndianCity("London, England") , null);
});

// CitySearchInput local fallback: partial typing must suggest instantly,
// even before/slow Open-Meteo — so "No city found" never flashes for big cities.
test("searchIndianCities: prefix matches first (Del -> Delhi)", () => {
  const hits = searchIndianCities("Del");
  assert.ok(hits.length > 0);
  assert.equal(hits[0].name, "delhi");
  assert.ok(hits.every((c) => c.timeZone === "Asia/Kolkata"));
});

test("searchIndianCities: Mumbai via Bombay alias, substring matches included", () => {
  const bom = searchIndianCities("Bombay");
  assert.ok(bom.length > 0);
  assert.equal(bom[0].name, "mumbai");
  const pur = searchIndianCities("pur");
  assert.ok(pur.length >= 2);
  assert.ok(pur.map((c) => c.name).includes("jaipur"));
  assert.ok(pur.map((c) => c.name).includes("kanpur"));
});

test("searchIndianCities: short/unknown terms return nothing", () => {
  assert.deepEqual(searchIndianCities("De"), []);
  assert.deepEqual(searchIndianCities(""), []);
  assert.deepEqual(searchIndianCities("Xyzabc"), []);
});
