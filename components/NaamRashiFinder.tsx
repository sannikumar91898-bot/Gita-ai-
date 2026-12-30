// components/NaamRashiFinder.tsx — Naam Rashi article ke upar:
// naam dalte hi rashi batane wala chhota finder + 12 rashi akshar table.
// Design (2026-12-29): Panchang jaisi shubh theme — sunhera finder box,
// zebra table, har rashi ke saamne uska chinh.
"use client";

import { useState } from "react";
import Link from "next/link";
import { NAAM_RASHI_ROWS, findNaamRashi, naamRashiByFirstLetter } from "@/lib/naam-rashi";

const AZ_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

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
  const [letter, setLetter] = useState("");
  const result = name.trim() ? findNaamRashi(name) : null;
  const letterMatches = letter ? naamRashiByFirstLetter(letter) : [];
  const visibleRows = letter
    ? NAAM_RASHI_ROWS.filter((row) => letterMatches.some((m) => m.row.slug === row.slug))
    : NAAM_RASHI_ROWS;

  return (
    <section aria-label={isHi ? "नाम राशि खोजें" : "Find your Naam Rashi"}>
      <div className="rounded-3xl border-2 border-amber-400 bg-[#FFF7ED] p-5 shadow-sm sm:p-6">
        <h2 className="!mt-0">
          {isHi ? "नाम के पहले अक्षर से अपनी राशि जानें" : "Find your rashi from the first letter of your name"}
        </h2>
        <div className="mb-5 rounded-2xl border border-[#FED7AA] bg-[#FFFBF5] p-4">
          <p className="!mb-1 font-semibold text-[#9A3412]">
            {isHi ? "अपना नाम अक्षर चुनें (A to Z)" : "Choose your name letter (A to Z)"}
          </p>
          <p className="!mb-3 text-sm text-[#1F2937]">
            {isHi
              ? "अपने नाम का पहला अक्षर दबाएं, राशि और स्वभाव तुरंत दिखेगा।"
              : "Tap the first letter of your name to see the rashi and nature at once."}
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={isHi ? "नाम अक्षर चुनें" : "Choose name letter"}>
            {AZ_LETTERS.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={letter === l}
                onClick={() => setLetter(letter === l ? "" : l)}
                className={
                  letter === l
                    ? "min-h-[44px] min-w-[44px] rounded-full bg-[#EA580C] px-3 py-2 font-bold text-white shadow-sm"
                    : "min-h-[44px] min-w-[44px] rounded-full border border-orange-300 bg-white px-3 py-2 font-semibold text-[#9A3412]"
                }
              >
                {l}
              </button>
            ))}
            {letter && (
              <button
                type="button"
                onClick={() => setLetter("")}
                className="min-h-[44px] rounded-full border border-[#9A3412] bg-white px-4 py-2 font-semibold text-[#9A3412]"
              >
                {isHi ? "सभी राशियां दिखाएं" : "Show all rashis"}
              </button>
            )}
          </div>
          {letter &&
            (letterMatches.length > 0 ? (
              <ul className="!mb-0 mt-4 space-y-2">
                {letterMatches.map(({ row, syllables }) => (
                  <li key={row.slug} className="rounded-xl border border-[#FED7AA] bg-white px-4 py-3">
                    <Link href={`/${lang}/daily/${row.slug}`} className="font-semibold text-[#9A3412]">
                      <span aria-hidden="true">{RASHI_SYMBOL[row.slug]} </span>
                      {isHi ? `${row.nameHi} (${row.nameEn})` : `${row.nameEn} (${row.nameHi})`}
                    </Link>{" "}
                    <span className="text-[#1F2937]">
                      — {syllables.map((x) => x[0].toUpperCase() + x.slice(1)).join(", ")} ·{" "}
                      {isHi ? row.natureHi : row.natureEn}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p role="status" className="!mb-0 mt-4 rounded-xl border border-[#FED7AA] bg-white px-4 py-3 text-[#1F2937]">
                {isHi
                  ? `"${letter}" अक्षर से शुरू होने वाला पारंपरिक नाम-अक्षर तालिका में नहीं है। नीचे पूरा नाम लिखकर देखें, या दूसरा अक्षर चुनें।`
                  : `No traditional name syllable in the table starts with "${letter}". Type your full name below, or choose another letter.`}
              </p>
            ))}
        </div>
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
            {visibleRows.length === 0 && (
              <tr className="bg-white">
                <td colSpan={3} className="border-t border-orange-100 px-3 py-3 sm:px-4">
                  {isHi ? "इस अक्षर की राशि नहीं मिली — ऊपर से सभी राशियां दिखाएं दबाएं।" : "No rashi found for this letter — tap Show all rashis above."}
                </td>
              </tr>
            )}
            {visibleRows.map((row, i) => (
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
      <div className="mt-6 rounded-2xl border border-[#FED7AA] bg-white p-4 shadow-sm sm:p-5">
        <h2 className="!mt-0">{isHi ? "उदाहरण नाम — किस नाम की कौन सी राशि?" : "Example names — which name belongs to which rashi?"}</h2>
        <p className="text-[#1F2937]">
          {isHi
            ? "नाम के पहले अक्षर से राशि ऐसे मिलती है — जैसे राहुल का 'रा' तुला राशि में आता है और दीपक का 'दी' मीन राशि में। अपने नाम का पहला अक्षर ऊपर वाली तालिका में देखें, या ऊपर खोज बॉक्स में पूरा नाम लिखें।"
            : "Your rashi comes from the first syllable of your name — for example, Rahul starts with 'Ra' (Libra) and Deepak starts with 'Di' (Pisces). Check your first syllable in the table above, or type your full name in the finder."}
        </p>
        <ul className="!mb-0 grid gap-2 text-[#1F2937] sm:grid-cols-2">
          {(isHi
            ? [
                "अर्जुन (अ) — मेष राशि",
                "मीरा (मी) — सिंह राशि",
                "प्रिया (पी) — कन्या राशि",
                "राहुल (रा) — तुला राशि",
                "तरुण (ता) — तुला राशि",
                "धर्मेंद्र (धा) — धनु राशि",
                "सन्नी (सा) — कुंभ राशि",
                "दीपक (दी) — मीन राशि",
              ]
            : [
                "Arjun (A) — Aries",
                "Meera (Mi) — Leo",
                "Priya (Pi) — Virgo",
                "Rahul (Ra) — Libra",
                "Tarun (Ta) — Libra",
                "Dharmendra (Dha) — Sagittarius",
                "Sanni (Sa) — Aquarius",
                "Deepak (Di) — Pisces",
              ]
          ).map((line) => (
            <li key={line} className="rounded-xl border border-[#FED7AA] bg-[#FFFBF5] px-4 py-2">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
