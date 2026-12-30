// lib/naam-rashi.test.ts — A-Z quick filter test.
import { NAAM_RASHI_ROWS, findNaamRashi, naamRashiByFirstLetter } from "./naam-rashi";

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean) {
  if (ok) pass++;
  else { fail++; console.log("FAIL:", name); }
}

check("12 rashi rows", NAAM_RASHI_ROWS.length === 12);
check("Rahul -> Tula", findNaamRashi("Rahul")?.slug === "libra");

const r = naamRashiByFirstLetter("R");
check("R -> sirf Tula", r.length === 1 && r[0].row.slug === "libra");
check("R ke akshar Ra/Ri/Ru/Re/Ro", r[0]?.syllables.join(",") === "ra,ri,ru,re,ro");

const k = naamRashiByFirstLetter("k");
check("K -> Mithun aur Makar dono", k.map((m) => m.row.slug).join(",") === "gemini,capricorn");
check("K Mithun akshar", k[0]?.syllables.join(",") === "ka,ki,ku,ke,ko");
check("K Makar akshar", k[1]?.syllables.join(",") === "kha,khi,khu,khe,kho");

const a = naamRashiByFirstLetter("A");
check("A -> Mesh", a.length === 1 && a[0].row.slug === "aries");

check("Z -> koi seedha match nahi", naamRashiByFirstLetter("Z").length === 0);
check("khaali -> khaali list", naamRashiByFirstLetter("").length === 0);
check("ank -> khaali list", naamRashiByFirstLetter("7").length === 0);

// Har A-Z akshar bina error ke chale, match wale akshar asal row se hon.
for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
  const matches = naamRashiByFirstLetter(letter);
  check(
    `${letter}: match sahi`,
    matches.every((m) => m.syllables.every((s) => s.startsWith(letter.toLowerCase()))),
  );
}


// Poori 12x9 paramparik table (2026-12-30): har rashi ke 9 akshar.
for (const row of NAAM_RASHI_ROWS) {
  check(`${row.slug}: 9 Roman akshar`, row.syllables.length === 9);
  check(`${row.slug}: 9 Devanagari akshar`, row.syllablesHi.length === 9);
}
// Pehle fail hone wale aam naam ab milne chahiye.
check("दीपक -> Meen", findNaamRashi("दीपक")?.slug === "pisces");
check("दिव्या -> Meen", findNaamRashi("दिव्या")?.slug === "pisces");
check("तरुण -> Tula", findNaamRashi("तरुण")?.slug === "libra");
check("धर्मेंद्र -> Dhanu", findNaamRashi("धर्मेंद्र")?.slug === "sagittarius");
check("प्रिया -> Kanya", findNaamRashi("प्रिया")?.slug === "virgo");
check("सन्नी -> Kumbh", findNaamRashi("सन्नी")?.slug === "aquarius");
check("राहुल -> Tula", findNaamRashi("राहुल")?.slug === "libra");
check("Deepak -> Meen", findNaamRashi("Deepak")?.slug === "pisces");
check("Tarun -> Tula", findNaamRashi("Tarun")?.slug === "libra");
check("Dharmendra -> Dhanu", findNaamRashi("Dharmendra")?.slug === "sagittarius");
check("Priya -> Kanya", findNaamRashi("Priya")?.slug === "virgo");
check("Sanni -> Kumbh", findNaamRashi("Sanni")?.slug === "aquarius");

console.log(`naam-rashi test: ${pass} pass, ${fail} fail`);
if (fail > 0) process.exit(1);
