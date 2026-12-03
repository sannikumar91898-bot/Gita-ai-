// components/CitySearchInput.tsx
"use client";
import { useState, useEffect } from "react";
import { useApp } from "@/app/Providers";
import { searchIndianCities } from "@/lib/indian-cities";

interface City {
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

function labelOf(city: City): string {
  return city.name + ", " + (city.admin1 ? city.admin1 + ", " : "") + city.country;
}

export default function CitySearchInput({ value, onChange, onSelect, placeholder, className, autoFocus }: any) {
  // Dropdown follows the page theme — it was hardcoded dark, which
  // clashed on the light-theme Kundli / Matching pages.
  const { theme } = useApp();
  const isDark = theme !== "light";
  const [query, setQuery] = useState(value || "");
  const [cities, setCities] = useState<City[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Parent se value badle (reset ya restore) to input bhi badle
  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    const term = query.split(",")[0].trim();
    if (term.length < 3) {
      setCities([]);
      return;
    }
    // Local fallback TURANT dikhao — slow network par "No city found" flash nahi hoga.
    // Delhi/Mumbai jaise bade sheher bina internet wait ke mil jaate hain.
    const local = searchIndianCities(term, 5).map((c) => ({
      name: c.display,
      admin1: undefined as string | undefined,
      country: "India",
      latitude: c.lat,
      longitude: c.lng,
      timezone: c.timeZone,
    }));
    setCities(local);

    const timer = setTimeout(async () => {
      setIsLoading(local.length === 0);
      try {
        const res = await fetch(
          "https://geocoding-api.open-meteo.com/v1/search?count=5&format=json&name=" + encodeURIComponent(term)
        );
        const data = await res.json();
        if (data.results && data.results.length > 0) {
          setCities(data.results);
        }
        // Open-Meteo khaali/fail ho to local fallback hi rehne do — list khaali nahi hoti.
      } catch {
        // Local fallback hi rehne do.
      }
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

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
          ) : cities.length > 0 ? (
            cities.map((city, i) => (
              <li
                key={i}
                onClick={() => {
                  const fullName = labelOf(city);
                  setQuery(fullName);
                  onChange(fullName);
                  if (onSelect) {
                    onSelect({
                      name: fullName,
                      lat: city.latitude,
                      lon: city.longitude,
                      tz: city.timezone,
                    });
                  }
                  setShowDropdown(false);
                }}
                className={`p-3 text-sm cursor-pointer border-b last:border-0 ${isDark ? "text-white hover:bg-slate-700 border-slate-800" : "text-gray-900 hover:bg-orange-50 border-gray-100"}`}
              >
                📍 {labelOf(city)}
              </li>
            ))
          ) : (
            <li className="p-3 text-gray-500 text-sm">No city found</li>
          )}
        </ul>
      )}
    </div>
  );
}