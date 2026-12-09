// app/[lang]/chat/[id]/page.tsx — localized wrapper: /en/chat/gita (etc.) renders
// the same astrologer chat page as /chat/gita. Same UI, no design change.
// Metadata + crawlable content is wahan ke layout.tsx me hai (is folder me).
export { default } from "../../../chat/[id]/page";
