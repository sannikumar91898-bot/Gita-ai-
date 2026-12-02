// app/[lang]/settings/page.tsx — localized wrapper: /settings redirects (via
// middleware) to /en/settings, which renders the same settings page as
// /settings. Same UI, no design change; only metadata is added.
// (Previously /en/settings was a 404 because no [lang]/settings route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "settings",
    title: "Settings",
    description:
      "Manage your GitaTalk account settings, language, theme and notifications.",
  });
}

export { default } from "../../settings/page";
