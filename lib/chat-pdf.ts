/**
 * Chat PDF export — pure helpers + the capability boundary for chat prompts.
 *
 * BUG (2026-12-07, SANNI live check): the astrologer in homepage chat said
 * "main PDF bana deta hun", but chat had NO PDF feature at all — no button,
 * no download, nothing. `grep -i pdf` over app/chat, app/[lang]/chat,
 * app/api/chat and the chat components returns zero matches. Kundli and
 * Matching DO have PDF download; chat never did.
 *
 * Why the model promised it: neither system prompt said what the
 * astrologer CANNOT do. app/api/chat/route.ts builds its own prompt and
 * lib/chat-prompts.ts CORE_INSTRUCTIONS tells the model to sound
 * absolutely confident and human — with no capability boundary, the model
 * invents one (it also sees the user's Kundli JSON in context, and the
 * Kundli PAGE offers a PDF, so it conflates the two).
 *
 * 2026-12-07 live incident: the model went further and invented a whole
 * download URL — https://example.com/Shashi_Raushan_Auspicious_Plan_Checklist.pdf
 * — which opens nothing. `grep example.com` over app/lib/components finds
 * zero matches: no code ever made that link, the model fabricated it.
 * That is why the boundary also bans inventing links outright.
 *
 * Fix, two parts, both in this PR:
 *  1. CHAT_PDF_BOUNDARY — one sentence, used verbatim in BOTH prompts
 *     (route.ts inline prompt + chat-prompts.ts CORE_INSTRUCTIONS, which
 *     covers the lib/chat-service.ts Gemini path). The astrologer must
 *     never promise a PDF/file again; if asked, it points at the real
 *     button instead.
 *  2. A real "PDF Download" button in app/chat/page.tsx (header, next to
 *     the wallet pill), built on html2pdf.js — the same library Matching
 *     already uses. Client-side only: no API call, no wallet charge, no
 *     free-count change. The PDF is the chat transcript only (text
 *     messages, in order) — never nav, header, wallet pill or footer:
 *     it renders from a dedicated off-screen container, never from the
 *     visible screen, so the old Kundli-PDF nav-leak bug cannot recur
 *     here (Kundli PDF is window.print() with print CSS; chat PDF does
 *     not use window.print() at all).
 */

export type ChatPdfMessage = {
  role: "user" | "assistant";
  content: string;
};

/**
 * One sentence, shared verbatim by every chat system prompt. Kept in a
 * single constant so the two prompt sites cannot drift apart again.
 */
export const CHAT_PDF_BOUNDARY =
  "CAPABILITY BOUNDARY: You cannot create, download, attach or send files or PDFs. " +
  "Never promise a PDF, a file, or a download. " +
  "Never invent a download link or URL — never write a link like example.com or any made-up .pdf address; " +
  "there is no link to give. " +
  "If the user asks for a PDF of this chat, tell them to use the 'PDF Download' button at the top of the chat screen. " +
  "If they want their Kundli as a PDF, tell them it is on the Kundli page, not in chat.";

/** "GitaTalk-Chat-gita-2026-12-07.pdf" — persona slug + date, safe for files. */
export function chatPdfFilename(persona: string, now: Date = new Date()): string {
  const safe =
    persona
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "gita";
  return `GitaTalk-Chat-${safe}-${now.toISOString().slice(0, 10)}.pdf`;
}

export type ChatPdfLine = {
  speaker: "user" | "assistant";
  /** Display label, e.g. "Aap" / persona name — the caller localises it. */
  label: string;
  text: string;
};

/**
 * Transcript lines for the PDF, in chat order. Empty messages are dropped;
 * images are never included (a chat PDF is text only — photo data-URLs
 * would bloat it and html2canvas cannot reliably render them).
 */
export function buildChatPdfTranscript(
  messages: ChatPdfMessage[],
  userLabel: string,
  assistantLabel: string,
): ChatPdfLine[] {
  return messages
    .filter((m) => m.content.trim().length > 0)
    .map((m) => ({
      speaker: m.role,
      label: m.role === "user" ? userLabel : assistantLabel,
      text: m.content.trim(),
    }));
}
