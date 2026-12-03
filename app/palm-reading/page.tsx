// app/palm-reading/page.tsx — /palm-reading is an old alias for Palmistry.
// There used to be a stale duplicate file here named "page.tsx " (trailing
// space) that Next.js never recognised, so /palm-reading 404'd. Send it to
// the canonical /palmistry page instead of keeping a second copy.
import { redirect } from "next/navigation";

export default function PalmReadingPage() {
  redirect("/palmistry");
}
