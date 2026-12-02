// app/[lang]/remedies/page.tsx — localized wrapper: /en/remedies (etc.) renders
// the same gemstone page as /remedies, with the same metadata (canonical stays
// on the primary /remedies URL). Same UI, no design change.
// (Previously /en/remedies was a 404 because no [lang]/remedies route existed.)
export { default, metadata } from "../../remedies/page";
