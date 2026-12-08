// app/sitemap.xml/route.ts — Sitemap index (/sitemap.xml).
// Next.js ka generateSitemaps sirf chunk files banata hai (/sitemap/0.xml,
// /sitemap/1.xml, /sitemap/2.xml, /sitemap/3.xml) — parent index khud NAHI
// banata, isliye /sitemap.xml 404 hota tha (PR #151 ke baad live check me
// mila). Ye route handler index XML deta hai jo chunk files ko list karta
// hai — Google / robots.txt dono isi /sitemap.xml ko dekhte hain.
// Chunk count lib se nahi, yahan fixed hai: app/sitemap.ts ka
// generateSitemaps 4 ids (0, 1, 2, 3) deta hai; agar chunk count badle to
// yahan bhi badalna hoga (nahi to aakhri chunk index se chhoot jayega —
// PR #154 me yahi bug tha: sirf 0, 1, 2 list the, /sitemap/3.xml ke
// 8 blog URLs index me nahi aate the).
export const dynamic = "force-static";

const SITEMAP_CHUNK_IDS = [0, 1, 2, 3];
const BASE_URL = "https://www.gitatalk.in";

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    SITEMAP_CHUNK_IDS.map(
      (id) =>
        `  <sitemap>\n    <loc>${BASE_URL}/sitemap/${id}.xml</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`,
    ).join("\n") +
    `\n</sitemapindex>`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
}
