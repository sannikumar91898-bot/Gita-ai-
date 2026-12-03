// app/[lang]/palm-reading/page.tsx — locale version of the old
// /palm-reading alias: send it to the canonical /{lang}/palmistry page.
import { redirect } from "next/navigation";

export default function PalmReadingLangPage({
  params,
}: {
  params: { lang: string };
}) {
  redirect(`/${params.lang}/palmistry`);
}
