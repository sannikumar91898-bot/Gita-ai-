import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import { redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // /horoscope redirect karta hai /daily par — canonical bhi /daily par ho.
  return localizedMeta(params.lang, "daily", { canonicalPath: "/daily" });
}

// Root /horoscope is itself just redirect("/daily") and its inferred return
// type is void, so it cannot be rendered as a JSX component. Redirect here
// instead — identical runtime behaviour: /en/horoscope → /en/daily
// (locale barkarar rakho — pehle bare /daily par bhejta tha, jo /en par le jata tha).
export default function HoroscopeLangPage({
  params,
}: {
  params: { lang: string };
}) {
  redirect(`/${params.lang}/daily`);
}
