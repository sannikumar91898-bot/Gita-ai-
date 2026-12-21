import { test } from "node:test";
import assert from "node:assert/strict";
import { getPersonaHandoffMessage, PERSONA_HANDOFF_ORDER } from "./persona-handoff";

test("handoff order: har persona dusre bucket wale personas ko pehle probe karta hai", () => {
  assert.deepEqual(PERSONA_HANDOFF_ORDER.gita, ["kriti", "gargi"]);
  assert.deepEqual(PERSONA_HANDOFF_ORDER.devaki, ["kriti", "gargi"]);
  assert.deepEqual(PERSONA_HANDOFF_ORDER.kriti, ["devaki", "gita"]);
  assert.deepEqual(PERSONA_HANDOFF_ORDER.gargi, ["devaki", "gita"]);
  for (const [from, list] of Object.entries(PERSONA_HANDOFF_ORDER)) {
    assert.ok(!list.includes(from as never), `${from} khud ko probe nahi karta`);
    assert.equal(list.length, 2);
  }
});

test("handoff message: 10 locales, dono naam, ummeed bhara tone, koi dar nahi", () => {
  for (const lang of ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"]) {
    const msg = getPersonaHandoffMessage("Gita", "Acharya Kriti", lang);
    assert.ok(msg.includes("Gita"), lang);
    assert.ok(msg.includes("Acharya Kriti"), lang);
    assert.ok(!msg.toLowerCase().includes("server is currently busy"), lang);
    assert.ok(!msg.includes("100%"), lang);
  }
  assert.ok(getPersonaHandoffMessage("Gita", "Gargi Maa", "xx").includes("Gita"));
});
