// app/[lang]/help/page.tsx — localized wrapper: /help redirects (via middleware)
// to /en/help, which renders the same help page as /help. Same UI, no design
// change; only metadata is added.
// (Previously /en/help was a 404 because no [lang]/help route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "help",
    title: "Help Center",
    description:
      "Help and FAQs for GitaTalk — login, wallet, kundli, chat and more.",
  });
}

export { default } from "../../help/page";
