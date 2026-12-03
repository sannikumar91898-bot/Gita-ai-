import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ProfileEditPage from "../../../profile/edit/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "profile-edit", { noindex: true, nofollow: true });
}

export default function ProfileEditLangPage() {
  return <ProfileEditPage />;
}
