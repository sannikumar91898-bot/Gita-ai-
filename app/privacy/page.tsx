// app/privacy/page.tsx — /privacy is an old alias for the Privacy Policy.
// The canonical page is /privacy-policy (per locale: /{lang}/privacy-policy,
// rendered by app/[lang]/privacy-policy/page.tsx from
// components/PrivacyContent). Send this alias there instead of keeping a
// second copy of the page — same pattern as app/palm-reading/page.tsx.
import { redirect } from "next/navigation";

export default function PrivacyPage() {
  redirect("/privacy-policy");
}
