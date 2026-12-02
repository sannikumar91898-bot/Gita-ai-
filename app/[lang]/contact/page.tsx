// app/[lang]/contact/page.tsx — localized wrapper: /contact redirects (via
// middleware) to /en/contact, which renders the same contact page as /contact.
// Same UI, no design change; only metadata is added.
// (Previously /en/contact was a 404 because no [lang]/contact route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "contact",
    title: "Contact Us",
    description:
      "Contact GitaTalk support for help with your account, orders or readings.",
  });
}

export { default } from "../../contact/page";
