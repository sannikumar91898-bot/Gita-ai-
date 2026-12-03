import { test } from "node:test";
import assert from "node:assert/strict";
import {
  computePanchang,
  karanName,
  RAHU_KAAL_SEGMENT,
} from "./panchang-calc";

test("karanName: fixed karanas at the cycle edges", () => {
  assert.equal(karanName(0), "Kimstughna");
  assert.equal(karanName(1), "Bava");
  assert.equal(karanName(7), "Vishti");
  assert.equal(karanName(8), "Bava");
  assert.equal(karanName(57), "Shakuni");
  assert.equal(karanName(58), "Chatushpada");
  assert.equal(karanName(59), "Naga");
});

test("2026-12-03 Delhi: Krishna Dashami, Uttara Phalguni, Priti, Vanija", () => {
  const p = computePanchang({ date: "2026-12-03" });
  assert.equal(p.weekday, 4); // Thursday
  assert.equal(p.vaar, "Thursday");
  assert.equal(p.paksha, "Krishna");
  assert.equal(p.tithi, "Dashami");
  assert.equal(p.tithiNumber, 10);
  assert.equal(p.nakshatra, "Uttara Phalguni");
  assert.equal(p.yoga, "Priti");
  assert.equal(p.karan, "Vanija");
  assert.equal(p.sunrise, "06:57");
  assert.equal(p.sunset, "17:23");
  // Thursday = 6th of 8 day-parts after sunrise.
  assert.equal(p.rahuKaal, "13:29 – 14:47");
  assert.notEqual(p.abhijitMuhurat, null);
});

test("invariants hold across a week of dates", () => {
  for (let day = 1; day <= 7; day++) {
    const date = `2026-12-0${day}`;
    const p = computePanchang({ date });
    assert.ok(p.tithiNumber >= 1 && p.tithiNumber <= 15);
    assert.ok(p.paksha === "Shukla" || p.paksha === "Krishna");
    assert.match(p.sunrise!, /^\d{2}:\d{2}$/);
    assert.match(p.sunset!, /^\d{2}:\d{2}$/);
    assert.ok(p.sunrise! < p.sunset!);
    assert.match(p.rahuKaal!, /^\d{2}:\d{2} – \d{2}:\d{2}$/);
    // Rahu Kaal must sit inside sunrise..sunset.
    const [rs, re] = p.rahuKaal!.split(" – ");
    assert.ok(rs >= p.sunrise! && re <= p.sunset!);
  }
});

test("Rahu Kaal segment table covers every weekday", () => {
  for (let w = 0; w < 7; w++) {
    assert.ok(RAHU_KAAL_SEGMENT[w] >= 1 && RAHU_KAAL_SEGMENT[w] <= 8);
  }
  assert.equal(RAHU_KAAL_SEGMENT[0], 8); // Sunday
  assert.equal(RAHU_KAAL_SEGMENT[1], 2); // Monday
});

test("tithi advances as the Moon waxes/wanes", () => {
  // Elongation grows ~12°/day, so the tithi index must not go backwards
  // day-to-day (it wraps 29 -> 0 at new moon).
  const idx = (date: string) => {
    const p = computePanchang({ date });
    return p.paksha === "Shukla" ? p.tithiNumber - 1 : 15 + p.tithiNumber - 1;
  };
  const a = idx("2026-12-01");
  const b = idx("2026-12-02");
  const c = idx("2026-12-03");
  assert.ok((b - a + 30) % 30 <= 2);
  assert.ok((c - b + 30) % 30 <= 2);
});
