// app/[lang]/chat/page.tsx — localized wrapper: /en/chat (etc.) renders the same
// chat page as /chat. Same UI, no design change; only metadata is added.
// (Previously /en/chat was a 404 because no [lang]/chat route existed.)
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/localized-meta";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMetadata({
    lang: params.lang,
    route: "chat",
    title: "Chat with Astrologer — First Chat FREE",
    description:
      "Chat live with expert astrologers on GitaTalk — love, marriage, career and more. First chat free.",
  });
}

export { default } from "../../chat/page";
