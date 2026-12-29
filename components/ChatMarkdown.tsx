// components/ChatMarkdown.tsx
// Assistant ke jawab me aane wali markdown table (graha-sthiti jaisi) ko
// asli table ki tarah dikhata hai. Koi nayi library nahi — sirf table,
// **bold**, heading aur list ki halki parsing hai. Baaki text jaisa hai
// waisa hi rehta hai (line breaks ke saath).
"use client";

import type { ReactNode } from "react";

// **bold** aur [Title](URL) ko render karo. Link sirf apni site
// (gitatalk.in / relative path) ka clickable banta hai — model ka banaya
// nakli link (example.com, .pdf) kabhi clickable nahi hoga, sirf shabd dikhega.
function isSafeLink(url: string): boolean {
  return url.startsWith("/") || /^https:\/\/(www\.)?gitatalk\.in(\/|$)/.test(url);
}
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      if (!isSafeLink(link[2])) return <span key={`${keyPrefix}-${i}`}>{link[1]}</span>;
      return (
        <a key={`${keyPrefix}-${i}`} href={link[2]} className="font-semibold text-orange-500 underline underline-offset-2">
          {link[1]}
        </a>
      );
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
}

export default function ChatMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Markdown table: header line + separator line (|---|---|) + rows
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const header = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const key = `table-${blockKey++}`;
      blocks.push(
        <div key={key} className="my-2 overflow-x-auto">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr>
                {header.map((cell, ci) => (
                  <th
                    key={ci}
                    className="border border-slate-300/40 bg-slate-500/10 px-2.5 py-1.5 text-left font-semibold"
                  >
                    {renderInline(cell, `${key}-h${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {header.map((_, ci) => (
                    <td
                      key={ci}
                      className="border border-slate-300/40 px-2.5 py-1.5 align-top"
                    >
                      {renderInline(row[ci] ?? "", `${key}-r${ri}c${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Heading (## / ###)
    const heading = line.match(/^#{1,4}\s+(.*)$/);
    if (heading) {
      const key = `h-${blockKey++}`;
      blocks.push(
        <div key={key} className="mt-2 font-semibold">
          {renderInline(heading[1], key)}
        </div>
      );
      i += 1;
      continue;
    }

    // Aam line — khaali line par chhota gap, baaki text waise ka waisa
    const key = `p-${blockKey++}`;
    if (line.trim() === "") {
      blocks.push(<div key={key} className="h-2" />);
    } else {
      blocks.push(
        <div key={key} className="whitespace-pre-wrap break-words">
          {renderInline(line, key)}
        </div>
      );
    }
    i += 1;
  }

  return <div>{blocks}</div>;
}
