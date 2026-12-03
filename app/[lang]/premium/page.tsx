// app/[lang]/premium/page.tsx — /premium redirects (via middleware) to
// /en/premium. There is no separate Premium landing page: Premium (₹49/week)
// is bought from the wallet, so this route sends the user there instead of
// showing a 404. No new UI, no price change.
// (Previously /en/premium was a 404 because no [lang]/premium route existed.)
import { redirect } from "next/navigation";

export default function PremiumPage({ params }: { params: { lang: string } }) {
  // Locale barkarar rakho — pehle bare /wallet par bhejta tha.
  redirect(`/${params.lang}/wallet`);
}
