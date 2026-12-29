// app/panchang/page.tsx
// Dedupe (2026-12-03 tools fix): this was a full duplicate of
// app/[lang]/panchang/PanchangClient.tsx with the same fake values.
// One source of truth now — the [lang] client, which computes the real
// Panchang from /api/panchang.
import PanchangClient from "@/app/[lang]/panchang/PanchangClient";
import { ToolPageFooter } from "@/components/ToolGuideSection";

export default function PanchangPage() {
  return (<><PanchangClient /><ToolPageFooter lang="en" /></>);
}
