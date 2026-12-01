import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in';
  const currentDate = new Date();

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  const hreflangLocales = ['en', 'hi', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  const mainRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    { path: '/chat', changeFreq: 'always' as const, priority: 0.95 },
    { path: '/kundli', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/matching', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/palmistry', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/face-reading', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/panchang', changeFreq: 'daily' as const, priority: 0.8 },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // 1. Main Routes (सभी 10 भाषाओं में)
  mainRoutes.forEach((route) => {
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

  // 2. Daily Horoscope & AI Gemstone Recommendation
  sitemapEntries.push(
    {
      url: `${baseUrl}/daily`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/remedies`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    }
  );

  // 3. कानूनी पेज (सिर्फ English में)
  sitemapEntries.push(
    { url: `${baseUrl}/en/privacy`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/en/terms`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 }
  );

  return sitemapEntries;
}
