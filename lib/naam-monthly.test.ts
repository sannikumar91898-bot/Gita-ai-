// lib/naam-monthly.test.ts — Naam Rashi finder + monthly sections test.
import { NAAM_RASHI_ROWS, findNaamRashi } from "./naam-rashi";
import { monthlyDatedSections } from "./monthly-sections";

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean) {
  if (ok) pass++;
  else { fail++; console.log("FAIL:", name); }
}

check("12 rashi rows", NAAM_RASHI_ROWS.length === 12);
check("Rahul -> Tula", findNaamRashi("Rahul")?.slug === "libra");
check("राहुल -> Tula", findNaamRashi("राहुल")?.slug === "libra");
check("Priya -> Kanya", findNaamRashi("Priya")?.slug === "virgo");
check("Sanni -> Kumbh", findNaamRashi("Sanni")?.slug === "aquarius");
check("Kiran -> Mithun", findNaamRashi("Kiran")?.slug === "gemini");
check("Kha wala naam -> Makar (lamba akshar pehle)", findNaamRashi("Khanak")?.slug === "capricorn");
check("khaali naam -> null", findNaamRashi("  ") === null);
check("ajnabi akshar -> null", findNaamRashi("Zoya") === null);

for (const lang of ["en", "hi", "hinglish"]) {
  const sections = monthlyDatedSections(lang, lang === "hi" ? "कुंभ" : "Kumbh", "January 2027");
  check(`${lang}: 5 section`, sections.length === 5);
  check(`${lang}: har section 60+ shabd`, sections.every((s) => s.body.split(/\s+/).length >= 60));
  check(`${lang}: achuk shabd nahi`, sections.every((s) => !/achuk|अचूक/i.test(s.heading + s.body)));
}
const hinglish = monthlyDatedSections("hinglish", "Kumbh", "January 2027");
check("hinglish heading Roman Hindi", hinglish[0].heading === "Naukri aur Vyapaar");
check("hinglish body me English margdarshan line nahi", hinglish.every((s) => !s.body.includes("guidance")));
const hi = monthlyDatedSections("hi", "कुंभ", "जनवरी 2027");
check("hi heading shudh Hindi", hi[0].heading === "नौकरी और व्यापार");

console.log(`naam-monthly test: ${pass} pass, ${fail} fail`);
if (fail > 0) process.exit(1);
