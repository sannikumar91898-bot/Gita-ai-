import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CHAT_CONTEXT_KEY,
  buildChatSummary,
  chatRouteForTool,
  chatContextChipLabel,
  clearChatContext,
  readChatContext,
  resolveChatLang,
  saveChatContext,
} from "./chat-context";

const KUNDLI_FULL = {
  name: "Rahul Sharma",
  dob: "1998-05-12",
  time: "10:30",
  place: "Patna, Bihar",
  lagna: "Mesha",
  lagnaDegree: 12.34,
  moonSign: "Dhanu",
  nakshatra: "Purvashadha",
  nakshatraPada: 2,
  dashaMaha: "Shani",
  dashaMahaUntil: "2031-04-01",
  dashaAntar: "Budh",
  planets: [
    { planet: "Surya", rashi: "Mesha", house: 1, degree: 12.34 },
    { planet: "Chandra", rashi: "Dhanu", house: 9, degree: 3.5 },
    { planet: "Shani", rashi: "Makara", house: 10, degree: 21.0, retrograde: true },
  ],
};

test("kundli: full Mesha / Purvashadha example in Hinglish", () => {
  const text = buildChatSummary("kundli", KUNDLI_FULL, "hinglish");
  assert.ok(text.includes("Lagna: Mesha (12.34°)"), text);
  assert.ok(text.includes("Chandra Rashi: Dhanu"), text);
  assert.ok(text.includes("Nakshatra: Purvashadha, Pada 2"), text);
  assert.ok(text.includes("Vartaman Dasha: Shani (2031-04-01)"), text);
  assert.ok(text.includes("Antardasha: Budh"), text);
  assert.ok(text.includes("Surya — Mesha, Bhav 1, 12.34°"), text);
  assert.ok(text.includes("Shani — Makara, Bhav 10, 21.00° (Vakri)"), text);
  assert.ok(text.includes("Rahul Sharma"), text);
  // Never invents or leaks placeholders.
  assert.ok(!text.includes("N/A") && !text.includes("undefined") && !text.includes("null"), text);
});

test("kundli: same example in Hindi and English uses that language's labels", () => {
  const hi = buildChatSummary("kundli", KUNDLI_FULL, "hi");
  assert.ok(hi.includes("लग्न: Mesha"), hi);
  assert.ok(hi.includes("नक्षत्र: Purvashadha"), hi);
  assert.ok(hi.includes("वर्तमान दशा: Shani"), hi);
  const en = buildChatSummary("kundli", KUNDLI_FULL, "en");
  assert.ok(en.includes("Lagna: Mesha"), en);
  assert.ok(en.includes("Current Dasha: Shani"), en);
  assert.ok(en.includes("House 1"), en);
});

test("kundli: missing fields are omitted, never guessed", () => {
  const text = buildChatSummary("kundli", { lagna: "Mesha" }, "hinglish");
  assert.ok(text.includes("Lagna: Mesha"), text);
  assert.ok(!text.includes("Chandra Rashi"), text);
  assert.ok(!text.includes("Nakshatra"), text);
  assert.ok(!text.includes("Dasha"), text);
  assert.ok(!text.includes("Grah Sthiti"), text);
  assert.ok(!text.includes("N/A"), text);
});

test("kundli: empty input builds nothing", () => {
  assert.equal(buildChatSummary("kundli", {}, "en"), "");
  assert.equal(buildChatSummary("kundli", { planets: [] }, "en"), "");
  assert.equal(buildChatSummary("kundli", { name: "   " }, "en"), "");
});

test("matching: 36-gun score, label, dosha notes and guna details", () => {
  const text = buildChatSummary(
    "matching",
    {
      boyName: "Rahul",
      girlName: "Priya",
      boyDob: "1998-05-12",
      girlDob: "2000-01-20",
      totalScore: 28.5,
      label: "very-good",
      boyRashi: "Mesha",
      boyNakshatra: "Ashwini",
      girlRashi: "Karka",
      girlNakshatra: "Pushya",
      details: [
        { name: "Varna", score: 1, max: 1 },
        { name: "Nadi", score: 8, max: 8 },
      ],
      doshaNotes: ["Manglik Dosh: Koi dosh nahi", "Nadi Dosh: Koi dosh nahi"],
    },
    "hinglish",
  );
  assert.ok(text.includes("Milan Score: 28.5/36 (very-good)"), text);
  assert.ok(text.includes("Boy: Rahul (1998-05-12) — Mesha, Ashwini"), text);
  assert.ok(text.includes("Girl: Priya (2000-01-20) — Karka, Pushya"), text);
  assert.ok(text.includes("Guna Milan: Varna 1/1, Nadi 8/8"), text);
  assert.ok(text.includes("Manglik Dosh: Koi dosh nahi"), text);
});

test("matching: worry goes first in the chat draft, before the score", () => {
  const text = buildChatSummary(
    "matching",
    {
      boyName: "Rahul",
      girlName: "Priya",
      totalScore: 27,
      label: "very-good",
      worry: "Shaadi me deri",
    },
    "hinglish",
  );
  assert.ok(text.includes("Meri chinta: Shaadi me deri"), text);
  assert.ok(
    text.indexOf("Meri chinta: Shaadi me deri") < text.indexOf("Milan Score: 27/36"),
    "worry must come before the score: " + text,
  );
});

test("matching: score without label, and no dosha notes, still builds", () => {
  const text = buildChatSummary("matching", { totalScore: 18 }, "en");
  assert.ok(text.includes("Match Score: 18/36"), text);
  assert.ok(!text.includes("Dosha"), text);
});

test("horoscope: sign, date, focus, lucky colour/number, affirmation", () => {
  const text = buildChatSummary(
    "horoscope",
    {
      sign: "Mesha",
      date: "2 December 2026",
      focus: "Aaj kaam mein dhyaan dein.",
      luckyColour: "Yellow",
      luckyNumber: 7,
      affirmation: "Main shaant hoon.",
    },
    "hinglish",
  );
  assert.ok(text.includes("Rashi: Mesha"), text);
  assert.ok(text.includes("Date: 2 December 2026"), text);
  assert.ok(text.includes("Aaj ka Guidance: Aaj kaam mein dhyaan dein."), text);
  assert.ok(text.includes("Lucky Colour: Yellow"), text);
  assert.ok(text.includes("Lucky Number: 7"), text);
  assert.ok(text.includes("Aaj ka Positive Thought: Main shaant hoon."), text);
});

test("horoscope: only a focus still builds; missing lucky fields are omitted", () => {
  const text = buildChatSummary("horoscope", { focus: "Shaant rahein." }, "en");
  assert.ok(text.includes("Today's Guidance: Shaant rahein."), text);
  assert.ok(!text.includes("Lucky"), text);
});

test("panchang: date, real tithi + paksha, nakshatra, yoga, karan, sunrise — and worry first", () => {
  const text = buildChatSummary(
    "panchang",
    {
      date: "3 December 2026",
      worry: "Shaadi",
      tithi: "Dashami",
      paksha: "Krishna",
      nakshatra: "Uttara Phalguni",
      yoga: "Priti",
      karan: "Vanija",
      sunrise: "06:57",
      rahuKaal: "13:29 – 14:47",
      shubhMuhurat: "11:48 – 12:36",
      sunset: "17:23",
    },
    "hinglish",
  );
  // Worry goes first, before the date and the values.
  assert.ok(text.indexOf("Meri chinta: Shaadi") < text.indexOf("Date: 3 December 2026"), text);
  assert.ok(text.includes("Tithi: Dashami (Krishna)"), text);
  assert.ok(text.includes("Nakshatra: Uttara Phalguni"), text);
  assert.ok(text.includes("Yoga: Priti"), text);
  assert.ok(text.includes("Karan: Vanija"), text);
  assert.ok(text.includes("Sunrise: 06:57"), text);
  assert.ok(text.includes("Rahu Kaal: 13:29 – 14:47"), text);
  assert.ok(text.includes("Sunset: 17:23"), text);
  // Never a paksha passed off as a tithi.
  assert.ok(!text.includes("Tithi: Shukla Paksha"), text);
});

test("panchang: missing nakshatra/yoga/karan are omitted, never guessed", () => {
  const text = buildChatSummary(
    "panchang",
    { date: "3 December 2026", tithi: "Dashami" },
    "en",
  );
  assert.ok(text.includes("Tithi: Dashami"), text);
  assert.ok(!text.includes("Nakshatra"), text);
  assert.ok(!text.includes("Yoga"), text);
  assert.ok(!text.includes("Karan"), text);
});

test("kundli: worry goes first in the chat draft, before the chart", () => {
  const text = buildChatSummary(
    "kundli",
    {
      name: "Rahul Sharma",
      worry: "Shaadi",
      lagna: "Kanya (Virgo)",
      moonSign: "Makar (Capricorn)",
    },
    "hinglish",
  );
  assert.ok(text.indexOf("Meri chinta: Shaadi") < text.indexOf("Lagna: Kanya (Virgo)"), text);
  assert.ok(text.includes("Chandra Rashi: Makar (Capricorn)"), text);
});

test("palmistry + face-reading + horoscope: worry goes first", () => {
  const palm = buildChatSummary(
    "palmistry",
    { worry: "Career", hand: "Right", gender: "Male" },
    "en",
  );
  assert.ok(palm.indexOf("My worry: Career") < palm.indexOf("Hand: Right"), palm);
  const face = buildChatSummary(
    "face-reading",
    { worry: "Health", title: "Calm Face", insight: "You seem calm.", hook: "Stay calm." },
    "en",
  );
  assert.ok(face.indexOf("My worry: Health") < face.indexOf("Title: Calm Face"), face);
  const horo = buildChatSummary(
    "horoscope",
    { worry: "Paisa", sign: "Mesh (Aries)", focus: "Shaant rahein." },
    "hinglish",
  );
  assert.ok(horo.indexOf("Meri chinta: Paisa") < horo.indexOf("Rashi: Mesh (Aries)"), horo);
});

test("palmistry: scores and lines, empty lines omitted", () => {
  const text = buildChatSummary(
    "palmistry",
    {
      hand: "Right",
      gender: "Male",
      scores: { career: 75, love: 72, health: 80, luck: 78 },
      lines: { life: "Strong life line.", head: "", heart: "Deep heart line.", fate: "  " },
      freeUpay: "Subah surya ko jal dein.",
    },
    "en",
  );
  assert.ok(text.includes("Hand: Right"), text);
  assert.ok(text.includes("Scores: Career 75, Love 72, Health 80, Luck 78"), text);
  assert.ok(text.includes("Life Line: Strong life line."), text);
  assert.ok(text.includes("Heart Line: Deep heart line."), text);
  assert.ok(!text.includes("Head Line"), text);
  assert.ok(!text.includes("Fate Line"), text);
  assert.ok(text.includes("Remedy: Subah surya ko jal dein."), text);
});

test("face-reading: title, insight, hook only", () => {
  const text = buildChatSummary(
    "face-reading",
    {
      title: "Warm and steady",
      insight: "Your eyes show patience.",
      hook: "A good time to start something new.",
    },
    "en",
  );
  assert.ok(text.includes("Title: Warm and steady"), text);
  assert.ok(text.includes("Insight: Your eyes show patience."), text);
  assert.ok(text.includes("Key Point: A good time to start something new."), text);
});

test("locale: all 10 languages use their own labels — no English fallback", () => {
  const expected: Record<string, string> = {
    hi: "वर्तमान दशा: Shani",
    hinglish: "Vartaman Dasha: Shani",
    en: "Current Dasha: Shani",
    te: "ప్రస్తుత దశ: Shani",
    ta: "தற்போதைய தசை: Shani",
    kn: "ಪ್ರಸ್ತುತ ದಶಾ: Shani",
    bn: "বর্তমান দশা: Shani",
    mr: "सध्याची दशा: Shani",
    gu: "વર્તમાન દશા: Shani",
    ml: "നിലവിലെ ദശ: Shani",
  };
  for (const [lang, label] of Object.entries(expected)) {
    const text = buildChatSummary("kundli", KUNDLI_FULL, lang);
    assert.ok(text.includes(label), `${lang}: ${text}`);
    assert.equal(resolveChatLang(lang), lang, lang);
  }
  // Unknown / empty codes fall back to the app default ("en") — those
  // codes cannot come from the UI, which only offers the 10 languages.
  for (const lang of ["xx", "", "fr"]) {
    assert.equal(resolveChatLang(lang), "en", lang);
    assert.ok(
      buildChatSummary("kundli", KUNDLI_FULL, lang).includes("Current Dasha: Shani"),
      lang,
    );
  }
  assert.equal(resolveChatLang(null), "en");
  assert.equal(resolveChatLang(undefined), "en");
});

test("kundli: explain line asks the astrologer to explain terms simply, in the user's language", () => {
  const hi = buildChatSummary("kundli", KUNDLI_FULL, "hi");
  assert.ok(
    hi.includes("कृपया हर ग्रह, राशि और दशा का मतलब आसान शब्दों में समझाएं"),
    hi,
  );
  const te = buildChatSummary("kundli", KUNDLI_FULL, "te");
  assert.ok(
    te.includes("దయచేసి ప్రతి గ్రహం, రాశి, దశ అంటే ఏమిటో సులభమైన పదాల్లో వివరించండి"),
    te,
  );
  // Other tools do not carry the Kundli explain line.
  assert.ok(
    !buildChatSummary("matching", { totalScore: 28 }, "hi").includes("आसान शब्दों में"),
    "matching",
  );
});

test("chip labels exist for every tool in all 10 languages", () => {
  const tools = ["kundli", "matching", "horoscope", "panchang", "palmistry", "face-reading", "other"] as const;
  const langs = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"] as const;
  for (const tool of tools) {
    for (const lang of langs) {
      const label = chatContextChipLabel(tool, lang);
      assert.ok(label.length > 2, `${tool}/${lang}`);
    }
  }
  assert.equal(chatContextChipLabel("kundli", "hi"), "कुंडली से");
  assert.equal(chatContextChipLabel("kundli", "hinglish"), "Kundli se");
  assert.equal(chatContextChipLabel("kundli", "en"), "From Kundli");
  assert.equal(chatContextChipLabel("kundli", "te"), "కుండలి నుండి");
  assert.equal(chatContextChipLabel("matching", "ta"), "பொருத்தத்திலிருந்து");
});

function installFakeSessionStorage() {
  const map = new Map<string, string>();
  const fake = {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
  (globalThis as unknown as { window: unknown }).window = { sessionStorage: fake };
  return { map, fake };
}

test("storage: save → read → clear round-trip, and malformed data is ignored", () => {
  const { map } = installFakeSessionStorage();
  assert.equal(readChatContext(), null);

  saveChatContext("kundli", "  Meri Kundli: Lagna — Mesha  ", "hi");
  const saved = JSON.parse(map.get(CHAT_CONTEXT_KEY) as string) as {
    version: number;
    tool: string;
    lang: string;
    text: string;
  };
  assert.equal(saved.version, 1);
  assert.equal(saved.tool, "kundli");
  assert.equal(saved.lang, "hi");
  assert.equal(saved.text, "Meri Kundli: Lagna — Mesha");

  const read = readChatContext();
  assert.ok(read);
  assert.equal(read.tool, "kundli");
  assert.equal(read.text, "Meri Kundli: Lagna — Mesha");
  assert.equal(read.lang, "hi");

  clearChatContext();
  assert.equal(readChatContext(), null);

  // Empty text is a no-op — nothing is stored.
  saveChatContext("kundli", "   ", "en");
  assert.equal(readChatContext(), null);

  // Malformed JSON, wrong version and unknown tool are all ignored.
  map.set(CHAT_CONTEXT_KEY, "{not json");
  assert.equal(readChatContext(), null);
  map.set(
    CHAT_CONTEXT_KEY,
    JSON.stringify({ version: 99, tool: "kundli", lang: "en", text: "x", savedAt: 0 }),
  );
  assert.equal(readChatContext(), null);
  map.set(
    CHAT_CONTEXT_KEY,
    JSON.stringify({ version: 1, tool: "unknown-tool", lang: "en", text: "x", savedAt: 0 }),
  );
  assert.equal(readChatContext(), null);
  map.set(
    CHAT_CONTEXT_KEY,
    JSON.stringify({ version: 1, tool: "kundli", lang: "en", text: "  ", savedAt: 0 }),
  );
  assert.equal(readChatContext(), null);
});

test("tool -> persona routing: har tool apne sahi astrologer ko jata hai", () => {
  assert.equal(chatRouteForTool("kundli"), "/chat/kriti");
  assert.equal(chatRouteForTool("matching"), "/chat/devaki");
  assert.equal(chatRouteForTool("horoscope"), "/chat/gita");
  assert.equal(chatRouteForTool("panchang"), "/chat/kriti");
  assert.equal(chatRouteForTool("palmistry"), "/chat/devaki");
  assert.equal(chatRouteForTool("face-reading"), "/chat/gargi");
});
