// app/[lang]/remedies/page.tsx — localized wrapper: /en/remedies (etc.) renders
// the same gemstone page as /remedies. Title/description are localized
// (hi/en); canonical stays on the primary /remedies URL, as before.
// (Previously /en/remedies was a 404 because no [lang]/remedies route existed.)
import type { Metadata } from "next";
import { hreflangForPath } from "@/lib/seo-meta";

export { default } from "../../remedies/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  const isHindi = params.lang === "hi";
  const title = isHindi
    ? "ग्रह के अनुसार रत्न — सामान्य जानकारी (मुफ्त) | GitaTalk"
    : "Gemstones by Planet — General Reference (Free) | GitaTalk";
  const description = isHindi
    ? "किस ग्रह से कौन सा रत्न जुड़ा है — सामान्य जानकारी: धातु, उंगली और पहनने का दिन। यह व्यक्तिगत सलाह नहीं है — इस पेज पर जन्म विवरण नहीं लिया जाता।"
    : "A general reference of which gemstone is traditionally linked to each planet, with metal, finger, and wearing day. Not a personal recommendation — no birth details are used on this page.";
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.gitatalk.in/${params.lang}/remedies`,
      languages: hreflangForPath("/remedies"),
    },
    openGraph: {
      title,
      description,
      url: "https://www.gitatalk.in/remedies",
      type: "website",
    },
  };
}
