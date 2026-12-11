// app/api/places/route.ts
// Unified birth-place search — one endpoint, three sources, so small
// towns, villages, Delhi localities and pincodes all suggest properly.
// Before this, the client called Open-Meteo directly (count=5, big
// cities only) and a small place like Bahua or a Delhi locality like
// Lajpat Nagar often never appeared, leaving the user stuck on
// chat onboarding step 6 / the Kundli form with "No city found".
//
// Sources (merged + deduped, India first):
//   1. Nominatim (OpenStreetMap) — villages, hamlets, suburbs,
//      localities, postcodes. The only free source that knows
//      "Lajpat Nagar" is a Delhi suburb and "Bahua" is a village.
//   2. Open-Meteo geocoding (GeoNames) — towns/cities with
//      population + timezone (the old source, kept).
//   3. Bundled list (lib/indian-cities) — major cities, instant,
//      works even if both networks fail.
//   + India Post pincode API when the query is a 6-digit pincode
//     (post offices carry village/town + district + state).
// No API key is needed for any of these. Results are cached
// in-memory for 10 minutes per query.

import { NextResponse } from "next/server";
import { searchIndianCities } from "@/lib/indian-cities";
import { cleanPlaceDisplay } from "@/lib/place-display";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export type PlaceKind = "city" | "town" | "village" | "suburb" | "area" | "pincode";

export type PlaceResult = {
  display: string; // "Hajipur, Vaishali, Bihar, 844101, India"
  name: string; // "Hajipur"
  lat: number;
  lon: number;
  tz: string | null; // "Asia/Kolkata" for India (whole country, one zone)
  kind: PlaceKind;
  region: string; // state / admin1, "" when unknown (used for dedupe)
};

const USER_AGENT =
  "GitaTalk/1.0 (https://www.gitatalk.in; contact support@gitatalk.in)";

const cache = new Map<string, { at: number; results: PlaceResult[] }>();
const CACHE_MS = 10 * 60 * 1000;

function norm(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

async function fetchJson(
  url: string,
  timeoutMs: number,
  headers?: Record<string, string>
): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as unknown;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function nominatimKind(item: Record<string, unknown>): PlaceKind {
  const addresstype =
    typeof item.addresstype === "string" ? item.addresstype : "";
  const type = typeof item.type === "string" ? item.type : "";
  if (addresstype === "city" || type === "city") return "city";
  if (addresstype === "town" || type === "town") return "town";
  if (
    addresstype === "village" ||
    addresstype === "hamlet" ||
    type === "village" ||
    type === "hamlet"
  )
    return "village";
  if (
    addresstype === "suburb" ||
    addresstype === "city_district" ||
    addresstype === "neighbourhood" ||
    addresstype === "quarter" ||
    addresstype === "residential" ||
    type === "suburb"
  )
    return "suburb";
  if (addresstype === "postcode" || type === "postcode") return "pincode";
  return "area";
}

function toPlaceResult(item: Record<string, unknown>): PlaceResult | null {
  const lat = parseFloat(String((item as { lat?: unknown }).lat ?? ""));
  const lon = parseFloat(String((item as { lon?: unknown }).lon ?? ""));
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const display =
    typeof item.display_name === "string" ? item.display_name : "";
  const name =
    typeof item.name === "string" && item.name
      ? item.name
      : display.split(",")[0]?.trim() || "";
  if (!display || !name) return null;
  const address = (item.address ?? {}) as Record<string, unknown>;
  const region =
    typeof address.state === "string"
      ? address.state
      : typeof address.state_district === "string"
        ? address.state_district
        : "";
  const countryCode =
    typeof address.country_code === "string" ? address.country_code : "";
  return {
    display,
    name,
    lat,
    lon,
    tz: countryCode === "in" ? "Asia/Kolkata" : null,
    kind: nominatimKind(item),
    region,
  };
}

// Nominatim (OpenStreetMap): the source that knows villages and suburbs.
async function searchNominatim(q: string): Promise<PlaceResult[]> {
  const url =
    "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=10&countrycodes=in&q=" +
    encodeURIComponent(q);
  const data = await fetchJson(url, 6000, {
    "User-Agent": USER_AGENT,
    "Accept-Language": "en",
  });
  if (!Array.isArray(data)) return [];
  const out: PlaceResult[] = [];
  for (const raw of data) {
    if (!raw || typeof raw !== "object") continue;
    const place = toPlaceResult(raw as Record<string, unknown>);
    if (place) out.push(place);
  }
  return out;
}

// Open-Meteo geocoding (GeoNames): towns/cities with population + tz.
async function searchOpenMeteo(q: string): Promise<PlaceResult[]> {
  const data = await fetchJson(
    "https://geocoding-api.open-meteo.com/v1/search?count=8&format=json&name=" +
      encodeURIComponent(q),
    6000
  );
  const results = (data as { results?: unknown } | null)?.results;
  if (!Array.isArray(results)) return [];
  const out: PlaceResult[] = [];
  for (const raw of results) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const lat = item.latitude;
    const lon = item.longitude;
    if (typeof lat !== "number" || typeof lon !== "number") continue;
    const name = typeof item.name === "string" ? item.name : "";
    if (!name) continue;
    const admin1 = typeof item.admin1 === "string" ? item.admin1 : "";
    const country = typeof item.country === "string" ? item.country : "";
    const display = [name, admin1, country].filter(Boolean).join(", ");
    const pop = typeof item.population === "number" ? item.population : 0;
    const kind: PlaceKind =
      pop >= 100000 ? "city" : pop >= 10000 ? "town" : pop > 0 ? "village" : "area";
    out.push({
      display,
      name,
      lat,
      lon,
      tz: typeof item.timezone === "string" ? item.timezone : null,
      kind,
      region: admin1,
    });
  }
  return out;
}

// India Post: a 6-digit pincode lists its post offices (village/town
// + district + state). Coordinates come from Nominatim: the office
// itself first, the district HQ as fallback. All geocodes run in
// parallel so a slow upstream cannot push the route past the
// serverless time limit.
async function searchPincode(pin: string): Promise<PlaceResult[]> {
  const data = await fetchJson(
    "https://api.postalpincode.in/pincode/" + pin,
    6000
  );
  const offices = Array.isArray(data)
    ? (data as Array<{ PostOffice?: unknown }>)[0]?.PostOffice
    : null;
  if (!Array.isArray(offices) || offices.length === 0) return [];
  const rows = offices.slice(0, 4).filter(
    (raw): raw is Record<string, unknown> =>
      !!raw && typeof raw === "object"
  );
  const first = rows[0];
  const district =
    first && typeof first.District === "string" ? first.District : "";
  const state = first && typeof first.State === "string" ? first.State : "";
  const [officeGeos, districtGeoList] = await Promise.all([
    Promise.all(
      rows.map((office) => {
        const name =
          typeof office.Name === "string" ? office.Name : "";
        return searchNominatim(
          [name, office.District, office.State, "India"]
            .filter(Boolean)
            .join(", ")
        );
      })
    ),
    district && state
      ? searchNominatim(`${district}, ${state}, India`)
      : Promise.resolve([] as PlaceResult[]),
  ]);
  const districtGeo = districtGeoList[0] ?? null;
  const out: PlaceResult[] = [];
  rows.forEach((office, i) => {
    const name = typeof office.Name === "string" ? office.Name : "";
    if (!name) return;
    const geo = officeGeos[i]?.[0] ?? districtGeo;
    if (!geo) return;
    const display = [name, office.District, office.State, pin]
      .filter(Boolean)
      .join(", ");
    out.push({
      display,
      name,
      lat: geo.lat,
      lon: geo.lon,
      tz: "Asia/Kolkata",
      kind: "pincode",
      region: typeof office.State === "string" ? office.State : "",
    });
  });
  return out;
}

// Merge several sources: same place (same name + same region) appears
// once, preferring the fuller result; genuinely different places with
// the same name (Bahua in UP vs Punjab vs MP) are all kept. Rank:
// exact name first, then prefix, then India first.
function mergeResults(lists: PlaceResult[][], q: string): PlaceResult[] {
  const qn = norm(q);
  const byName = new Map<string, { region: string; index: number }>();
  const kept: PlaceResult[] = [];
  const push = (r: PlaceResult) => {
    const key = norm(r.name);
    const seen = byName.get(key);
    if (!seen) {
      byName.set(key, { region: norm(r.region), index: kept.length });
      kept.push(r);
      return;
    }
    const newRegion = norm(r.region);
    if (seen.region === newRegion) return; // same place, already kept
    if (seen.region === "" && newRegion !== "") {
      // Earlier entry had no region; the fuller one replaces it.
      kept[seen.index] = r;
      byName.set(key, { region: newRegion, index: seen.index });
      return;
    }
    if (newRegion === "") return; // region-less duplicate
    // Same name, different region: a genuinely different place.
    byName.set(key + "|" + newRegion, {
      region: newRegion,
      index: kept.length,
    });
    kept.push(r);
  };
  for (const list of lists) for (const r of list) push(r);
  const scored = kept.map((r) => {
    const rn = norm(r.name);
    let score = 0;
    if (rn === qn) score += 100;
    else if (rn.startsWith(qn)) score += 50;
    else if (rn.includes(qn)) score += 20;
    if (r.display.includes("India")) score += 10;
    return { r, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 8).map((s) => s.r);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }
  const key = norm(q);
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_MS) {
    return NextResponse.json(
      { results: hit.results },
      { headers: { "Cache-Control": "public, s-maxage=600" } }
    );
  }

  let results: PlaceResult[] = [];
  if (/^\d{6}$/.test(q)) {
    results = await searchPincode(q);
    if (results.length === 0) {
      // Pincode API down or unknown pin: Nominatim knows postcodes too.
      results = mergeResults([await searchNominatim(q)], q);
    }
  } else {
    const term = q.split(",")[0].trim();
    const [nom, met] = await Promise.all([
      searchNominatim(term),
      searchOpenMeteo(term),
    ]);
    const local = searchIndianCities(term, 5).map((c) => ({
      display: c.display,
      name: c.display,
      lat: c.lat,
      lon: c.lng,
      tz: c.timeZone,
      kind: "city" as PlaceKind,
      region: "",
    }));
    results = mergeResults([nom, met, local], term);
  }

  // Display se duplicate naam hatao (Nominatim: "Patna, Patna Rural,
  // Patna, Bihar, India") — hierarchy poori rehti hai, sirf repeat
  // naam hatte hain. Saare sources (Nominatim / Open-Meteo / bundled /
  // pincode) ek hi jagah se saaf hote hain, isliye har field me fix
  // lagta hai: Matching, Kundli, chat onboarding.
  results = results.map((r) => ({ ...r, display: cleanPlaceDisplay(r.display) }));

  cache.set(key, { at: Date.now(), results });
  return NextResponse.json(
    { results },
    { headers: { "Cache-Control": "public, s-maxage=600" } }
  );
}
