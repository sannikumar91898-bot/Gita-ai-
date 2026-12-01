// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in'; // 🔥 www जोड़ दिया (क्योंकि आपकी साइट www पर है)
  const currentDate = new Date(); 

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  
  // Google Hreflang के लिए (hinglish हटा हुआ है)
  const hreflangLocales = ['en', 'hi', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  // मुख्य पेज (जो हर भाषा में अलग-अलग खुलते हैं)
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

  // 1. Main Routes जो Localized हैं (सभी 10 भाषाएं)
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

  // 2. Daily (राशिफल) - यह हर भाषा में नहीं है, सिर्फ 1 है
  sitemapEntries.push({
    url: `${baseUrl}/daily`,
  sitemapEntries.push({ url: `${baseUrl}/remedies`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 });
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.9,
  });

  // 3. कानूनी पेज (सिर्फ English में)
  sitemapEntries.push(
    { url: `${baseUrl}/en/privacy`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/en/terms`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 }
  );

  return sitemapEntries;
}