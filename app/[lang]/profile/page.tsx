import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ProfileDashboardPage from "../../profile/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "profile", { noindex: true, nofollow: true });
}

export default function ProfileLangPage() {
  return <ProfileDashboardPage />;
}
