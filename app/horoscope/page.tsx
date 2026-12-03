// app/horoscope/page.tsx
// Dedupe (2026-12-03 tools fix): this was a third Daily copy with fake
// setTimeout loading and no data source. /daily is the canonical page
// now — redirect here so old links/bookmarks keep working.
import { redirect } from "next/navigation";

export default function HoroscopePage() {
  redirect("/daily");
}
