import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:chat-pdf
import {
  CHAT_PDF_BOUNDARY,
  buildChatPdfTranscript,
  chatPdfFilename,
} from "./chat-pdf";

test("boundary forbids promising a PDF and points at the real button", () => {
  assert.match(CHAT_PDF_BOUNDARY, /cannot create, download, attach or send files or PDFs/i);
  assert.match(CHAT_PDF_BOUNDARY, /Never promise a PDF/i);
  assert.match(CHAT_PDF_BOUNDARY, /PDF Download' button/i);
  assert.match(CHAT_PDF_BOUNDARY, /Kundli page/i);
  // 2026-12-07: model invented https://example.com/...Checklist.pdf
  assert.match(CHAT_PDF_BOUNDARY, /Never invent a download link or URL/i);
  assert.match(CHAT_PDF_BOUNDARY, /example\.com/i);
});

test("filename is safe, dated, and defaults to gita", () => {
  assert.equal(chatPdfFilename("gita", new Date("2026-12-07T08:00:00Z")), "GitaTalk-Chat-gita-2026-12-07.pdf");
  assert.equal(
    chatPdfFilename("Dr. Devaki Shastri", new Date("2026-12-07T08:00:00Z")),
    "GitaTalk-Chat-dr-devaki-shastri-2026-12-07.pdf",
  );
  assert.equal(chatPdfFilename("", new Date("2026-12-07T08:00:00Z")), "GitaTalk-Chat-gita-2026-12-07.pdf");
  assert.match(chatPdfFilename("kriti"), /^GitaTalk-Chat-kriti-\d{4}-\d{2}-\d{2}\.pdf$/);
});

test("transcript keeps order, labels speakers, drops empties, keeps text verbatim", () => {
  const lines = buildChatPdfTranscript(
    [
      { role: "user", content: "Meri shaadi kab hogi?" },
      { role: "assistant", content: "  " },
      { role: "assistant", content: "Aapki kundli me Guru balwan hai." },
      { role: "user", content: "Aur kya?" },
    ],
    "Aap",
    "Gita",
  );
  assert.deepEqual(lines, [
    { speaker: "user", label: "Aap", text: "Meri shaadi kab hogi?" },
    { speaker: "assistant", label: "Gita", text: "Aapki kundli me Guru balwan hai." },
    { speaker: "user", label: "Aap", text: "Aur kya?" },
  ]);
});

test("transcript of an empty chat is empty (button stays disabled)", () => {
  assert.deepEqual(buildChatPdfTranscript([], "Aap", "Gita"), []);
});
