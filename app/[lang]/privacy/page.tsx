// app/[lang]/privacy/page.tsx — locale version of the old /privacy alias:
// send it to the canonical /{lang}/privacy-policy page (same pattern as
// app/[lang]/palm-reading/page.tsx). The page content lives in
// components/PrivacyContent and is rendered by
// app/[lang]/privacy-policy/page.tsx.
import { redirect } from "next/navigation";

export default function PrivacyLangPage({
  params,
}: {
  params: { lang: string };
}) {
  redirect(`/${params.lang}/privacy-policy`);
}
