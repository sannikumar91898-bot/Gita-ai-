// app/[lang]/health/page.tsx — localized wrapper: /health redirects (via
// middleware) to /en/health, which renders the same health page as /health.
// Same UI, no design change; only metadata is added.
// (Previously /en/health was a 404 because no [lang]/health route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "health",
    title: "Health Astrology",
    description:
      "Health astrology guidance — sleep, rest, breathing and daily wellbeing.",
  });
}

export { default } from "../../health/page";
