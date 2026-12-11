// components/CitySearchInput.tsx
"use client";
import { useState, useEffect } from "react";
import { useApp } from "@/app/Providers";
import { searchIndianCities } from "@/lib/indian-cities";
import { cleanPlaceDisplay } from "@/lib/place-display";

// Birth-place search, pro-app style:
//  - Small towns, villages, Delhi localities and pincodes all suggest
//    (one server endpoint /api/places merges Nominatim + Open-Meteo +
//    the bundled city list + India Post pincode lookup).
//  - If the user's place is not in any list, they are NEVER stuck:
//    a manual row ("isi naam se aage badhein") always lets them type
//    their area and continue — the server resolves the coordinates
//    at save time (resolvePlace tries Open-Meteo, then Nominatim).
//  - The typed text is the place name; coordinates come from the best
//    matching suggestion when one exists, else null (server resolves).

interface Place {
  display: string;
  name: string;
  lat: number;
  lon: number;
  tz: string | null;
  kind: string;
  region?: string;
}

const KIND_LABEL: Record<string, Record<string, string>> = {
  city: { hi: "शहर", hinglish: "City", en: "City" },
  town: { hi: "कस्बा", hinglish: "Town", en: "Town" },
  village: { hi: "गाँव", hinglish: "Gaon", en: "Village" },
  suburb: { hi: "इलाका", hinglish: "Area", en: "Area" },
  area: { hi: "इलाका", hinglish: "Area", en: "Area" },
  pincode: { hi: "पिनकोड", hinglish: "Pincode", en: "Pincode" },
};

const MANUAL_TEXT: Record<string, string> = {
  hi: "isi naam se aage badhein",
  hinglish: "Isi naam se aage badhein",
  en: "Use this place as typed",
};

const NO_MATCH_TEXT: Record<string, string> = {
  hi: "Sahi jagah nahi mili? Neeche apna area likhkar aage badhein.",
  hinglish: "Sahi jagah nahi mili? Neeche apna area likhkar aage badhein.",
  en: "Place not listed? Use the option below to continue with your area.",
};

function kindLabel(kind: string, lang: string): string {
  return KIND_LABEL[kind]?.[lang] || KIND_LABEL[kind]?.en || kind;
}

export default function CitySearchInput({ value, onChange, onSelect, placeholder, className, autoFocus }: any) {
  // Dropdown follows the page theme — it was hardcoded dark, which
  // clashed on the light-theme Kundli / Matching pages.
  const { theme, lang } = useApp();
  const isDark = theme !== "light";
  const uiLang = typeof lang === "string" ? lang : "en";
  const [query, setQuery] = useState(value || "");
  const [places, setPlaces] = useState<Place[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Parent se value badle (reset ya restore) to input bhi badle
  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    const term = query.split(",")[0].trim();
    if (term.length < 3) {
      setPlaces([]);
      return;
    }
    // Local fallback TURANT dikhao — slow network par "No city found" flash nahi hoga.
    // Delhi/Mumbai jaise bade sheher bina internet wait ke mil jaate hain.
    const local = searchIndianCities(term, 5).map((c) => ({
      // Bundled list ke naam pehle se saaf hain; cleaner safety net hai
      // taaki koi bhi source ka duplicate display yahan na pahunche.
      display: cleanPlaceDisplay(c.display),
      name: c.display,
      lat: c.lat,
      lon: c.lng,
      tz: c.timeZone,
      kind: "city",
      region: "",
    }));
    setPlaces(local);

    const timer = setTimeout(async () => {
      setIsLoading(local.length === 0);
      try {
        const res = await fetch("/api/places?q=" + encodeURIComponent(term));
        const data = await res.json();
        if (Array.isArray(data?.results) && data.results.length > 0) {
          // Server pehle se saaf karta hai; yahan dobara saaf karna
          // safety net hai — pickPlace jo display store karta hai woh
          // bhi hamesha saaf rahe (form value + saved birth-place).
          setPlaces(
            data.results.map((p: Place) => ({
              ...p,
              display: cleanPlaceDisplay(p.display),
            }))
          );
        }
        // /api/places khaali/fail ho to local fallback hi rehne do —
        // list khaali nahi hoti, aur manual row hamesha rehta hai.
      } catch {
        // Local fallback hi rehne do.
      }
      setIsLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const pickPlace = (place: Place) => {
    const fullName = place.display;
    setQuery(fullName);
    onChange(fullName);
    if (onSelect) {
      onSelect({
        name: fullName,
        lat: place.lat,
        lon: place.lon,
        tz: place.tz,
      });
    }
    setShowDropdown(false);
  };

  // Manual entry: typed naam hi jagah hai. Coordinates best match se
  // (user ne jo sabse upar dekha wahi), warna null — server save ke
  // waqt resolvePlace se nikaal lega (Open-Meteo, phir Nominatim).
  const pickManual = () => {
    const typed = query.trim();
    if (!typed) return;
    const best = places[0] ?? null;
    setQuery(typed);
    onChange(typed);
    if (onSelect) {
      onSelect({
        name: typed,
        lat: best ? best.lat : null,
        lon: best ? best.lon : null,
        tz: best ? best.tz : null,
        manual: true,
      });
    }
    setShowDropdown(false);
  };

  const showManual = showDropdown && query.trim().length >= 3;

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => {
          setQuery(e.target.value);
          onChange(e.target.value);
          setShowDropdown(true);
        }}
        onFocus={() => setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
        placeholder={placeholder}
        className={className}
      />
      {showDropdown && query.trim().length >= 3 && (
        <ul className={`absolute z-50 w-full mt-1 border rounded-xl max-h-52 overflow-y-auto shadow-2xl ${isDark ? "bg-[#1e1e2d] border-slate-700" : "bg-white border-gray-200"}`}>
          {isLoading ? (
            <li className="p-3 text-gray-400 text-sm">Searching...</li>
          ) : places.length > 0 ? (
            places.map((place, i) => (
              <li
                key={i}
                onClick={() => pickPlace(place)}
                className={`p-3 text-sm cursor-pointer border-b last:border-0 ${isDark ? "text-white hover:bg-slate-700 border-slate-800" : "text-gray-900 hover:bg-orange-50 border-gray-100"}`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span>📍 {place.display}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${isDark ? "bg-[#ff6b00]/15 text-orange-300" : "bg-orange-50 text-[#ff6b00]"}`}>
                    {kindLabel(place.kind, uiLang)}
                  </span>
                </span>
              </li>
            ))
          ) : (
            <li className="p-3 text-gray-500 text-sm">{NO_MATCH_TEXT[uiLang] || NO_MATCH_TEXT.en}</li>
          )}
          {/* Manual entry — hamesha dikhta hai, taaki user kabhi atke nahi. */}
          {showManual && (
            <li
              onClick={pickManual}
              className={`p-3 text-sm cursor-pointer border-t-2 border-dashed font-bold ${isDark ? "text-orange-300 hover:bg-slate-700 border-[#ff6b00]/40" : "text-[#ff6b00] hover:bg-orange-50 border-orange-200"}`}
            >
              ✏️ &ldquo;{query.trim()}&rdquo; — {MANUAL_TEXT[uiLang] || MANUAL_TEXT.en}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
