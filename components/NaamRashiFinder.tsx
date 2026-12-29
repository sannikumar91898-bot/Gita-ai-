// components/NaamRashiFinder.tsx — Naam Rashi article ke upar:
// naam dalte hi rashi batane wala chhota finder + 12 rashi akshar table.
// Design (2026-12-29): Panchang jaisi shubh theme — sunhera finder box,
// zebra table, har rashi ke saamne uska chinh.
"use client";

import { useState } from "react";
import Link from "next/link";
import { NAAM_RASHI_ROWS, findNaamRashi } from "@/lib/naam-rashi";

const RASHI_SYMBOL: Record<string, string> = {
  aries: "♈",
  taurus: "♉",
  gemini: "♊",
  cancer: "♋",
  leo: "♌",
  virgo: "♍",
  libra: "♎",
  scorpio: "♏",
  sagittarius: "♐",
  capricorn: "♑",
  aquarius: "♒",
  pisces: "♓",
};

export default function NaamRashiFinder({ lang }: { lang: string }) {
  const isHi = lang === "hi";
  const [name, setName] = useState("");
  const result = name.trim() ? findNaamRashi(name) : null;

  return (
    <section aria-label={isHi ? "नाम राशि खोजें" : "Find your Naam Rashi"}>
      <div className="rounded-3xl border-2 border-amber-400 bg-[#FFF7ED] p-5 shadow-sm sm:p-6">
        <h2 className="!mt-0">
          {isHi ? "नाम के पहले अक्षर से अपनी राशि जानें" : "Find your rashi from the first letter of your name"}
        </h2>
        <label htmlFor="naam-rashi-input" className="font-semibold text-[#7F1D1D]">
          {isHi ? "अपना नाम लिखें (हिंदी या English में)" : "Type your name (Hindi or English)"}
        </label>
        <input
          id="naam-rashi-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={isHi ? "जैसे: राहुल, Priya" : "For example: Rahul, Priya"}
          autoComplete="off"
          className="mt-2 min-h-[52px] w-full rounded-xl border-2 border-orange-300 bg-white px-4 py-3 text-[16px] text-slate-900 outline-none focus:border-[#9A3412] focus:ring-2 focus:ring-orange-200"
        />
        {name.trim() &&
          (result ? (
            <p role="status" className="!mb-0 mt-4 rounded-2xl border border-[#FED7AA] bg-white px-4 py-3">
              {isHi ? (
                <>
                  आपकी नाम राशि है{" "}
                  <strong className="text-[#9A3412]">
                    <span aria-hidden="true">{RASHI_SYMBOL[result.slug]} </span>
                    {result.nameHi} ({result.nameEn})
                  </strong>{" "}
                  — {result.natureHi}।{" "}
                  <Link href={`/${lang}/daily/${result.slug}`}>{result.nameHi} राशिफल देखें</Link>
                </>
              ) : (
                <>
                  Your Naam Rashi is{" "}
                  <strong className="text-[#9A3412]">
                    <span aria-hidden="true">{RASHI_SYMBOL[result.slug]} </span>
                    {result.nameEn} ({result.nameHi})
                  </strong>{" "}
                  — {result.natureEn}.{" "}
                  <Link href={`/${lang}/daily/${result.slug}`}>See {result.nameEn} horoscope</Link>
                </>
              )}
            </p>
          ) : (
            <p role="status" className="!mb-0 mt-4 rounded-2xl border border-[#FED7AA] bg-white px-4 py-3">
              {isHi
                ? "इस नाम के पहले अक्षर की राशि नीचे वाली तालिका में देखें, या नाम की वर्तनी बदलकर फिर कोशिश करें।"
                : "Please check the table below for your first letter, or try another spelling of the name."}
            </p>
          ))}
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#FED7AA] bg-white shadow-sm">
        <table className="!mb-0 w-full border-collapse text-left text-[15px] leading-6 sm:text-base">
          <thead>
            <tr className="bg-[#9A3412] text-white">
              <th className="px-3 py-3 sm:px-4">{isHi ? "राशि" : "Rashi"}</th>
              <th className="px-3 py-3 sm:px-4">{isHi ? "नाम के पहले अक्षर" : "First letters of name"}</th>
              <th className="px-3 py-3 sm:px-4">{isHi ? "स्वभाव" : "Nature"}</th>
            </tr>
          </thead>
          <tbody>
            {NAAM_RASHI_ROWS.map((row, i) => (
              <tr key={row.slug} className={i % 2 === 0 ? "bg-white" : "bg-[#FFFBF5]"}>
                <td className="border-t border-orange-100 px-3 py-3 align-top sm:px-4">
                  <Link href={`/${lang}/daily/${row.slug}`} className="whitespace-nowrap">
                    <span aria-hidden="true" className="mr-1 text-lg text-[#9A3412]">
                      {RASHI_SYMBOL[row.slug]}
                    </span>
                    {isHi ? `${row.nameHi} (${row.nameEn})` : `${row.nameEn} (${row.nameHi})`}
                  </Link>
                </td>
                <td className="border-t border-orange-100 px-3 py-3 align-top sm:px-4">
                  {isHi ? row.syllablesHi.join(", ") : row.syllables.map((s) => s[0].toUpperCase() + s.slice(1)).join(", ")}
                </td>
                <td className="border-t border-orange-100 px-3 py-3 align-top sm:px-4">
                  {isHi ? row.natureHi : row.natureEn}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
