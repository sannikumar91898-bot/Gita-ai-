// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gitatalk.in'; // 🔥 Fix 1: www हटा दिया
  const currentDate = new Date(); // 🔥 Fix 2: आज की तारीख (Future date की गलती सुधरी)

  // सभी 10 भाषाएं (URL बनाने के लिए)
  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  
  // 🔥 Fix 3: Google Hreflang के लिए सिर्फ वैध भाषाएं (hinglish हटा दिया)
  const hreflangLocales = ['en', 'hi', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  // मुख्य पेज (सभी 10 भाषाओं में)
  const mainRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    { path: '/chat', changeFreq: 'always' as const, priority: 0.95 },
    { path: '/kundli', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/matching', changeFreq: 'weekly' as const, priority: 0.9 },
    { path: '/palmistry', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/face-reading', changeFreq: 'monthly' as const, priority: 0.8 },
    { path: '/panchang', changeFreq: 'daily' as const, priority: 0.8 },
    { path: '/daily', changeFreq: 'daily' as const, priority: 0.8 }, // 🔥 Fix 4: राशिफल (Horoscope) जोड़ दिया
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
      
      // Hreflang में सिर्फ valid भाषाएं डालेंगे
      hreflangLocales.forEach((l) => {
        languages[l] = `${baseUrl}/${l}${route.path}`;
      });
      languages['x-default'] = `${baseUrl}/en${route.path}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route.path}`, // URL में hinglish भी शामिल रहेगा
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