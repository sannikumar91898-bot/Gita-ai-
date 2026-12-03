import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import SettingsPage from "../../settings/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "settings", { noindex: true, nofollow: true });
}

export default function SettingsLangPage() {
  return <SettingsPage />;
}
