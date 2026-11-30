// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in'; 
  const currentDate = new Date('2026-11-30'); 

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  // मुख्य पेज (सभी 10 भाषाओं में)
  const mainRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    { path: '/chat', changeFreq: 'always' as const, priority: 0.95 },
    { path: '/kundli', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/matching', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/palmistry', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/face-reading', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/panchang', changeFreq: 'daily' as const, priority: 0.8 },
  ];

  // कानूनी पेज (सिर्फ English में, ताकि Crawl Budget बचे)
  const legalRoutes = [
    { path: '/privacy', changeFreq: 'yearly' as const, priority: 0.3 },
    { path: '/terms', changeFreq: 'yearly' as const, priority: 0.3 },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // 1. Main Routes के लिए (सभी भाषाएं + Hreflang)
  mainRoutes.forEach((route) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};
      locales.forEach((l) => {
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

  // 2. Legal Routes के लिए (सिर्फ English में)
  legalRoutes.forEach((route) => {
    sitemapEntries.push({
      url: `${baseUrl}/en${route.path}`,
      lastModified: currentDate,
      changeFrequency: route.changeFreq,
      priority: route.priority,
    });
  });

  return sitemapEntries;
}