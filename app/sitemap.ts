import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in';
  const currentDate = new Date();

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  // SEO: hinglish पहले hreflang से गायब था — अब सभी 10 भाषाएँ हैं।
  const hreflangLocales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  const mainRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    { path: '/chat', changeFreq: 'always' as const, priority: 0.95 },
    { path: '/kundli', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/matching', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/daily', changeFreq: 'daily' as const, priority: 0.9 },
    { path: '/remedies', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/palmistry', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/face-reading', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/panchang', changeFreq: 'daily' as const, priority: 0.8 },
  ];

  // SEO: ये पेज पहले sitemap में थे ही नहीं (या सिर्फ bare URL थे)।
  // हर एक का app/[lang]/<page> wrapper मौजूद है, इसलिए 10-भाषा versions।
  // /premium का wrapper /wallet पर redirect करता है — फिर भी यहाँ है, क्योंकि
  // वह एक असली route है; अगर redirect वाले URL sitemap से हटाने हों तो यह
  // entry हटाई जा सकती है।
  const infoRoutes = [
    { path: '/compatibility', changeFreq: 'weekly' as const, priority: 0.7 },
    { path: '/career', changeFreq: 'weekly' as const, priority: 0.6 },
    { path: '/family', changeFreq: 'weekly' as const, priority: 0.6 },
    { path: '/health', changeFreq: 'weekly' as const, priority: 0.6 },
    { path: '/help', changeFreq: 'monthly' as const, priority: 0.6 },
    { path: '/contact', changeFreq: 'monthly' as const, priority: 0.5 },
    { path: '/support', changeFreq: 'monthly' as const, priority: 0.5 },
    { path: '/premium', changeFreq: 'monthly' as const, priority: 0.5 },
    { path: '/privacy-policy', changeFreq: 'yearly' as const, priority: 0.3 },
    { path: '/refund', changeFreq: 'yearly' as const, priority: 0.3 },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // 1. Main + Info Routes (सभी 10 भाषाओं में, hreflang के साथ)
  [...mainRoutes, ...infoRoutes].forEach((route) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[l] = `${baseUrl}/${l}${route.path}`;
      });
      languages['x-default'] = `${baseUrl}/en${route.path}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: currentDate,
        changeFrequency: route.changeFreq,
        priority: route.priority,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  // 2. कानूनी पेज — /en/privacy हटा दिया गया (अब /privacy-policy redirect
  // है; उसके 10 locale versions ऊपर infoRoutes में हैं, इसलिए यहाँ दोबारा
  // /en/privacy-policy लिखने से duplicate entry बनती)।
  sitemapEntries.push(
    { url: `${baseUrl}/en/terms`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 }
  );

  return sitemapEntries;
}
