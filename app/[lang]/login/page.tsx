import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import LoginPage from "../../login/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "login", { noindex: true, nofollow: true });
}

export default function LoginLangPage() {
  return <LoginPage />;
}
