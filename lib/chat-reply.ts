// lib/chat-reply.ts
// Chat reply lambai ka server-side bandobast (SANNI 2026-12-30).
// Prompt me "2-4 line" likha tha, phir bhi Step 1-4 report aa raha tha —
// kamzor model prompt bhool sakta hai, isliye asal reply yahin bandhta hai.

const STEP_HEADING =
  /^\s*(?:step\s*[1-9]\b.*|empathy|astrological insight|practical(?:\s+business)?(?:\s*\/\s*life)?\s+mindset(?:\s*\+\s*actionable step)?|follow[-\s]?up question|key houses?\s*&.*)\s*[:\-–—]?\s*$/i;

const DETAIL_ASK =
  /(detail|vistaar|vistar|poori kundli|puri kundli|पूरी कुंडली|विस्तार|सब कुछ बताओ|sab kuch batao|full reading)/i;

export function wantsDetailReply(userMessage: string): boolean {
  return DETAIL_ASK.test(userMessage || "");
}

/** Model ko bhejne se pehle purane lambe/Step wale assistant jawab chhote
 *  karo, warna model wahi format copy karta rehta hai. */
export function sanitizeHistoryContent(role: string, content: string): string {
  if (role !== "assistant") return content;
  return enforceShortReply(content, false);
}

function sentencesOf(text: string): string[] {
  const parts = text.match(/[^.!?।\n]+[.!?।]?/g) || [];
  return parts.map((s) => s.trim()).filter(Boolean);
}

/** Reply ko 2-4 chhoti line (lagbhag 80 shabd) me bandho.
 *  Detail maanga ho to sirf Step heading/list saaf hota hai, lambai nahi kat-ti. */
export function enforceShortReply(raw: string, detail: boolean): string {
  const lines = (raw || "")
    .replace(/[\*#]/g, "")
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-•]|\d+[.)])\s+/, "").trim())
    .filter((line) => line && !STEP_HEADING.test(line));

  // "Step 1 – Empathy" jaisi heading ke saath chipki line se heading hatao.
  const cleaned = lines
    .map((line) =>
      line.replace(
        /^\s*step\s*[1-9]\s*[-–—:]\s*[^:]{0,40}:\s*/i,
        "",
      ),
    )
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  if (detail) return cleaned;

  const picked: string[] = [];
  let words = 0;
  for (const sentence of sentencesOf(cleaned)) {
    const count = sentence.split(/\s+/).filter(Boolean).length;
    if (picked.length >= 4) break;
    if (picked.length >= 2 && words + count > 80) break;
    picked.push(sentence);
    words += count;
    if (words >= 70) break;
  }
  return (picked.length ? picked.join(" ") : cleaned).trim();
}
