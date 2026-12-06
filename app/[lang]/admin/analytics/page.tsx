// app/[lang]/admin/analytics/page.tsx
// PRIVATE dashboard — sirf SANNI ke liye. Google isko index nahi karta
// (robots.ts me /admin/ disallow + yahan noindex), sitemap me nahi hai,
// aur bina login ke khulta hi nahi. Login ke baad bhi sirf wohi account
// dekh sakta hai jiski email ANALYTICS_ADMIN_EMAIL (Vercel env var) se
// match kare. Koi user data yahan nahi dikhta — sirf anonymous counts.
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/auth";
import { getFunnelSummary } from "@/lib/analytics-summary";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Analytics — GitaTalk (Private)",
  robots: { index: false, follow: false },
};

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams?: { days?: string };
}) {
  const user = await getUser();
  if (!user) redirect("/login");
  const adminEmail = process.env.ANALYTICS_ADMIN_EMAIL;
  if (!adminEmail || user.email !== adminEmail) notFound();

  const days = searchParams?.days === "30" ? 30 : 7;
  const s = await getFunnelSummary(days);
  const sinceText = new Date(s.since).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 text-slate-100">
      <h1 className="text-2xl font-black">GitaTalk Analytics (Private)</h1>
      <p className="mt-1 text-sm text-slate-400">
        Sirf aap dekh sakte hain — site par kisi user ko kuch nahi dikhta.
      </p>

      <div className="mt-4 flex gap-2 text-sm">
        <Link
          href="/en/admin/analytics?days=7"
          className={`rounded-full px-4 py-1.5 ${days === 7 ? "bg-orange-500 font-bold text-white" : "bg-slate-800 text-slate-300"}`}
        >
          Pichle 7 din
        </Link>
        <Link
          href="/en/admin/analytics?days=30"
          className={`rounded-full px-4 py-1.5 ${days === 30 ? "bg-orange-500 font-bold text-white" : "bg-slate-800 text-slate-300"}`}
        >
          Pichle 30 din
        </Link>
        <span className="ml-2 self-center text-slate-400">({sinceText} se)</span>
      </div>

      {!s.funnelAvailable && (
        <div className="mt-4 rounded-xl border border-yellow-500/50 bg-yellow-500/10 p-4 text-sm text-yellow-200">
          Migration 0008 abhi production DB par nahi lagi — naya funnel data
          (views / starts / drops) tab se milega jab migration lagegi. Neeche
          pehle ka hisaab phir bhi dikh raha hai.
        </div>
      )}

      <h2 className="mt-8 text-lg font-bold">Har tool — kaun use kar raha hai, kaun nahi</h2>
      <p className="text-sm text-slate-400">
        Aaye = page khula &nbsp;•&nbsp; Start = form/API start hua &nbsp;•&nbsp; Poora = kaam poora hua &nbsp;•&nbsp; Chhoda = Start − Poora. Zero wala tool bhi dikhta hai, chhupta nahi.
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-700">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-4 py-2">Tool</th>
              <th className="px-4 py-2">Aaye</th>
              <th className="px-4 py-2">Start kiya</th>
              <th className="px-4 py-2">Poora kiya</th>
              <th className="px-4 py-2">Chhoda</th>
            </tr>
          </thead>
          <tbody>
            {s.tools.map((t) => (
              <tr key={t.tool} className="border-t border-slate-800">
                <td className="px-4 py-2 font-semibold">{t.label}</td>
                <td className="px-4 py-2">{t.views}</td>
                <td className="px-4 py-2">{t.starts}</td>
                <td className="px-4 py-2">{t.completes}</td>
                <td className={`px-4 py-2 ${t.dropped > 0 ? "font-bold text-orange-300" : ""}`}>{t.dropped}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        Daily Rashifal, Panchang aur Remedies padhne wale tools hain — inme kholna hi start + poora hona hai. Kundli / Matching / Palmistry / Face Reading / Chat me &ldquo;Poora&rdquo; me naya events + pehle ka dated hisaab dono jude hain.
      </p>

      <h2 className="mt-8 text-lg font-bold">Wallet aur Premium</h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-700">
        <table className="w-full text-left text-sm">
          <tbody>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Wallet page khula</td><td className="px-4 py-2 font-bold">{s.walletViews}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Recharge button daba</td><td className="px-4 py-2 font-bold">{s.rechargeClicks}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Premium button daba (click = iraada, mandate nahi)</td><td className="px-4 py-2 font-bold">{s.premiumClicks}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Payment safal (is period me)</td><td className="px-4 py-2 font-bold text-green-300">{s.payments.success}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Payment fail (is period me)</td><td className="px-4 py-2 font-bold text-red-300">{s.payments.failed}</td></tr>
            <tr><td className="px-4 py-2">Premium subscriptions — active / kul</td><td className="px-4 py-2 font-bold">{s.premium.active} / {s.premium.total}</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-lg font-bold">Pehle ka hisaab (is tracking se pehle ka)</h2>
      <p className="text-sm text-slate-400">
        Ye numbers pehle se maujood DB tables se hain — isliye inme sirf poora hua kaam dikhta hai, views / starts / drops ka pehle ka koi record nahi hai, woh wapas nahi aayega. Naya funnel data is feature ke live hone ke din se milega.
      </p>
      <div className="mt-3 overflow-x-auto rounded-xl border border-slate-700">
        <table className="w-full text-left text-sm">
          <tbody>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Kundli poori bani (is period me, charts table)</td><td className="px-4 py-2 font-bold">{s.backfill.kundliCompleted}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Chat shuru hui (is period me, nayi conversations)</td><td className="px-4 py-2 font-bold">{s.backfill.chatStarted}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Matching — paid (is period me)</td><td className="px-4 py-2 font-bold">{s.backfill.matchingPaid}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Palmistry — paid (is period me)</td><td className="px-4 py-2 font-bold">{s.backfill.palmistryPaid}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Face Reading — paid (is period me)</td><td className="px-4 py-2 font-bold">{s.backfill.facePaid}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Kul free Kundli use (shuru se, sab users)</td><td className="px-4 py-2 font-bold">{s.backfill.totals.freeKundliUsed}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Kul Matching use (shuru se)</td><td className="px-4 py-2 font-bold">{s.backfill.totals.matchingCount}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Kul Palmistry scans (shuru se)</td><td className="px-4 py-2 font-bold">{s.backfill.totals.freePalmScansUsed}</td></tr>
            <tr className="border-b border-slate-800"><td className="px-4 py-2">Kul Face scans (shuru se)</td><td className="px-4 py-2 font-bold">{s.backfill.totals.freeFaceScansUsed}</td></tr>
            <tr><td className="px-4 py-2">Kul free chat messages (shuru se)</td><td className="px-4 py-2 font-bold">{s.backfill.totals.freeMessagesUsed}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        Note: free Palmistry / Matching / Face scans ki date kahin likhi hi nahi (sirf kul total hai), isliye unka &ldquo;is period&rdquo; wala hisaab sirf paid wala dikhta hai. Google Search Console me pehle ke clicks / impressions / queries alag se milte hain — woh site ke andar ka hisaab nahi, search ka hisaab hai.
      </p>
    </main>
  );
}
