import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ContactPage from "../../contact/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "contact");
}

export default function ContactLangPage() {
  return <ContactPage />;
}
