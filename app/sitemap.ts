import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in';
  const currentDate = new Date();

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  // SEO: hinglish पहले hreflang से गायब था — अब सभी 10 भाषाएँ हैं।
  // hreflang tag: hinglish का Google code नहीं होता, इसलिए key "hi-Latn"
  // है — URL में /hinglish ही रहता है।
  const hreflangLocales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  const hreflangTag = (l: string) => (l === 'hinglish' ? 'hi-Latn' : l);
  // lastModified: रोज़ बदलने वाले पेज (home/daily/panchang) ही आज की तारीख
  // दिखाते हैं; बाकी पेजों की तारीख fixed रहती है, वरना Google को लगता है
  // हर पेज रोज़ बदला है और वह lastModified पर भरोसा छोड़ देता है।
  const fixedDate = new Date('2026-12-03');
  const isDailyPage = (path: string) => path === '' || path === '/daily' || path === '/panchang';

  const mainRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    // /chat login-gated है (noindex) — sitemap में priority कम रखी है।
    { path: '/chat', changeFreq: 'monthly' as const, priority: 0.3 },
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
    { path: '/terms', changeFreq: 'yearly' as const, priority: 0.3 },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // 1. Main + Info Routes (सभी 10 भाषाओं में, hreflang के साथ)
  [...mainRoutes, ...infoRoutes].forEach((route) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}${route.path}`;
      });
      languages['x-default'] = `${baseUrl}/en${route.path}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: isDailyPage(route.path) ? currentDate : fixedDate,
        changeFrequency: route.changeFreq,
        priority: route.priority,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  // 2. /terms अब 10-locale versions में ऊपर infoRoutes में है — bare
  // /en/terms entry हटाई गई (duplicate entry बनती थी)।

  return sitemapEntries;
}
