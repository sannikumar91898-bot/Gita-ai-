import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import ReviewsPage from "../../reviews/page";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "reviews");
}

export default function ReviewsLangPage() {
  return <ReviewsPage />;
}
