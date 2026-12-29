// components/NaamRashiFinder.tsx — Naam Rashi article ke upar:
// naam dalte hi rashi batane wala chhota finder + 12 rashi akshar table.
"use client";

import { useState } from "react";
import Link from "next/link";
import { NAAM_RASHI_ROWS, findNaamRashi } from "@/lib/naam-rashi";

export default function NaamRashiFinder({ lang }: { lang: string }) {
  const isHi = lang === "hi";
  const [name, setName] = useState("");
  const result = name.trim() ? findNaamRashi(name) : null;

  return (
    <section aria-label={isHi ? "नाम राशि खोजें" : "Find your Naam Rashi"}>
      <h2>{isHi ? "नाम के पहले अक्षर से अपनी राशि जानें" : "Find your rashi from the first letter of your name"}</h2>
      <label htmlFor="naam-rashi-input">
        {isHi ? "अपना नाम लिखें (हिंदी या English में)" : "Type your name (Hindi or English)"}
      </label>
      <input
        id="naam-rashi-input"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={isHi ? "जैसे: राहुल, Priya" : "For example: Rahul, Priya"}
        autoComplete="off"
        className="mt-2 w-full rounded-xl border border-orange-200 bg-white px-4 py-3 text-[16px] text-slate-900"
      />
      {name.trim() &&
        (result ? (
          <p role="status">
            {isHi ? (
              <>
                आपकी नाम राशि है <strong>{result.nameHi} ({result.nameEn})</strong> — {result.natureHi}।{" "}
                <Link href={`/${lang}/daily/${result.slug}`}>{result.nameHi} राशिफल देखें</Link>
              </>
            ) : (
              <>
                Your Naam Rashi is <strong>{result.nameEn} ({result.nameHi})</strong> — {result.natureEn}.{" "}
                <Link href={`/${lang}/daily/${result.slug}`}>See {result.nameEn} horoscope</Link>
              </>
            )}
          </p>
        ) : (
          <p role="status">
            {isHi
              ? "इस नाम के पहले अक्षर की राशि नीचे वाली तालिका में देखें, या नाम की वर्तनी बदलकर फिर कोशिश करें।"
              : "Please check the table below for your first letter, or try another spelling of the name."}
          </p>
        ))}
      <table>
        <thead>
          <tr>
            <th>{isHi ? "राशि" : "Rashi"}</th>
            <th>{isHi ? "नाम के पहले अक्षर" : "First letters of name"}</th>
            <th>{isHi ? "स्वभाव" : "Nature"}</th>
          </tr>
        </thead>
        <tbody>
          {NAAM_RASHI_ROWS.map((row) => (
            <tr key={row.slug}>
              <td>
                <Link href={`/${lang}/daily/${row.slug}`}>
                  {isHi ? `${row.nameHi} (${row.nameEn})` : `${row.nameEn} (${row.nameHi})`}
                </Link>
              </td>
              <td>{isHi ? row.syllablesHi.join(", ") : row.syllables.map((s) => s[0].toUpperCase() + s.slice(1)).join(", ")}</td>
              <td>{isHi ? row.natureHi : row.natureEn}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
