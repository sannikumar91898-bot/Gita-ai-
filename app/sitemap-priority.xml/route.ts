// app/sitemap-priority.xml/route.ts — sirf ~246 sabse mazboot evergreen
// page ka sitemap. Search Console me pehle ye submit karna hai taaki Google
// pehle inhi page ko index kare. Bada 15,050 wala sitemap (/sitemap.xml)
// waise ka waisa hai — koi page delete/noindex nahi hua.
import { priorityPageEntries } from "@/lib/priority-pages";

// Daily page ka lastmod roz sahi rahe, isliye ghante bhar me refresh.
export const revalidate = 3600;

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const body = priorityPageEntries(today)
    .map(
      ({ url, lastmod }) =>
        `  <url>\n    <loc>${url}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
