import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import CareerPage from "../../career/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "career");
}

export default function CareerLangPage() {
  return <CareerPage />;
}
