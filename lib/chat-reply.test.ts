import { test } from "node:test";
import assert from "node:assert/strict";
import {
  enforceShortReply,
  sanitizeHistoryContent,
  wantsDetailReply,
} from "./chat-reply";

const STEP_REPLY = `Step 1 – Empathy
Samajh sakti hoon, naukri ki chinta dil par bhaari hai.
Step 2 – Astrological Insight
- Lagna Cancer hai aur Moon Aries me hai.
- Saturn 10th house me hai, mehnat ka fal dheere milega.
- Venus antardasha chal rahi hai, logon se sambandh madad karega.
Step 3 – Practical Business/Life Mindset + Actionable Step
1. Roz ek ghanta nayi skill seekho.
2. Har Shukravaar kisi purane saathi ko message karo.
3. Subah paanch minute shaant baitho.
Step 4 – Follow-up Question
Aap kis kaam me aage badhna chahte hain?`;

test("Step 1-4 report chhota ho jata hai, heading gayab", () => {
  const out = enforceShortReply(STEP_REPLY, false);
  assert.ok(!/step\s*[1-4]/i.test(out), out);
  assert.ok(!/empathy|insight|mindset/i.test(out), out);
  assert.ok(out.split(/\s+/).length <= 85, out);
  assert.ok(out.includes("Samajh sakti hoon"), out);
});

test("pehle se chhota prem wala jawab waisa hi rehta hai", () => {
  const short =
    "Dil ki baat samajh sakti hoon. Aapki kundli me Shani mehnat ka fal deta hai, bas samay lagta hai. Shukravaar ko ek diya jalakar man shaant rakho.";
  assert.equal(enforceShortReply(short, false), short);
});

test("detail maanga ho to lambai nahi kat-ti, heading phir bhi nahi", () => {
  const out = enforceShortReply(STEP_REPLY, true);
  assert.ok(!/step\s*[1-4]/i.test(out), out);
  assert.ok(out.includes("Roz ek ghanta"), out);
  assert.ok(wantsDetailReply("detail me batao"));
  assert.ok(!wantsDetailReply("naukri kab milegi"));
});

test("history ka purana Step jawab model ko chhota milta hai", () => {
  const out = sanitizeHistoryContent("assistant", STEP_REPLY);
  assert.ok(!/step\s*[1-4]/i.test(out), out);
  assert.equal(sanitizeHistoryContent("user", STEP_REPLY), STEP_REPLY);
});
