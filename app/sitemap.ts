import { MetadataRoute } from 'next';
import { ZODIAC_SIGNS, ASTROLOGERS } from '@/lib/seo-index-data';
import { YEARLY_YEARS } from '@/lib/yearly-rashifal';
import { GEMSTONE_SLUGS } from '@/lib/gemstone-signs';
import { WEEKS } from '@/lib/weekly-dated';
import { MONTHS } from '@/lib/monthly-dated';
import { PAIR_SLUGS } from '@/lib/matching-pairs';
import { DAYS } from '@/lib/daily-dated';
import { PANCHANG_CITIES } from '@/lib/panchang-cities';
import { FESTIVAL_SLUGS } from '@/lib/festivals-2027';
import { CHALISA_SLUGS } from '@/lib/chalisa-aarti';

/** Saari entries ek jagah banata hai — neeche chunked default export isko slice karta hai. */
function buildSitemapEntries(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gitatalk.in';
  const currentDate = new Date();

  const locales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  // SEO: hinglish पहले hreflang से गायब था — अब सभी 10 भाषाएँ हैं।
  // hreflang tag: hinglish का Google code नहीं होता, इसलिए key "hi-Latn"
  // है — URL में /hinglish ही रहता है।
  const hreflangLocales = ['en', 'hi', 'hinglish', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];
  const hreflangTag = (l: string) => (l === 'hinglish' ? 'hi-Latn' : l);
  // lastModified: रोज़ बदलने वाले पेज (home/daily/panchang/rashi) ही आज की तारीख
  // दिखाते हैं; बाकी पेजों की तारीख fixed रहती है, वरना Google को लगता है
  // हर पेज रोज़ बदला है और वह lastModified पर भरोसा छोड़ देता है।
  const fixedDate = new Date('2026-12-03');
  const isDailyPage = (path: string) => path === '' || path === '/daily' || path.startsWith('/panchang');

  // About Us (PR #85, SANNI FINAL 2026-12-05): sirf 9 real languages —
  // en, hi, te, ta, kn, bn, mr, gu, ml. Hinglish koi language nahi hai,
  // isliye /hinglish/about sitemap/hreflang me nahi aata — /hinglish/about
  // fallback (English content) se khulta hai, par Google ko nahi batana.
  const aboutLocales = ['en', 'hi', 'te', 'ta', 'kn', 'bn', 'mr', 'gu', 'ml'];

  type SitemapRoute = {
    path: string;
    changeFreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
    priority: number;
    // Kuch routes sabhi 10 locales me nahi hote (jaise /about sirf 9 me) —
    // diya ho to URL + hreflang dono sirf in locales me bante hain.
    locales?: string[];
    // Asli content-update date (YYYY-MM-DD) — sirf jab page sach me badla ho.
    lastModified?: string;
  };

  const mainRoutes: SitemapRoute[] = [
    { path: '', changeFreq: 'daily', priority: 1.0 },
    // /chat hata diya (SEO Phase 1): login-gated + noindex page sitemap me
    // nahi hona chahiye — Google use crawl karke bhi index nahi karega.
    { path: '/kundli', changeFreq: 'weekly', priority: 0.9 },
    { path: '/matching', changeFreq: 'weekly', priority: 0.9, lastModified: '2026-12-31' }, // duplicate FAQ hata + links (PR #249)
    { path: '/daily', changeFreq: 'daily', priority: 0.9 },
    // Rashifal periods (Issue #7) — Weekly/Monthly/Love/Finance index
    // pages: app/[lang]/{weekly,monthly,love,finance}/page.tsx.
    { path: '/weekly', changeFreq: 'weekly', priority: 0.8 },
    { path: '/monthly', changeFreq: 'monthly', priority: 0.8 },
    { path: '/love', changeFreq: 'weekly', priority: 0.7 },
    { path: '/finance', changeFreq: 'weekly', priority: 0.7 },
    { path: '/remedies', changeFreq: 'weekly', priority: 0.9 },
    { path: '/palmistry', changeFreq: 'monthly', priority: 0.8, lastModified: '2027-01-02' }, // bn/te guide (PR #258)
    { path: '/face-reading', changeFreq: 'monthly', priority: 0.8, lastModified: '2027-01-02' }, // guide gehra (PR #259)
    { path: '/panchang', changeFreq: 'daily', priority: 0.8 },
    // City Panchang: 50 sheher x 10 bhasha = 500 URL
    ...PANCHANG_CITIES.map((c) => ({ path: `/panchang/${c.slug}`, changeFreq: 'daily' as const, priority: 0.7 })),
  ];

  // SEO: ये पेज पहले sitemap में थे ही नहीं (या सिर्फ bare URL थे)।
  // हर एक का app/[lang]/<page> wrapper मौजूद है, इसलिए 10-भाषा versions।
  const infoRoutes: SitemapRoute[] = [
    { path: '/compatibility', changeFreq: 'weekly', priority: 0.7 },
    { path: '/career', changeFreq: 'weekly', priority: 0.6 },
    { path: '/family', changeFreq: 'weekly', priority: 0.6 },
    { path: '/health', changeFreq: 'weekly', priority: 0.6 },
    { path: '/help', changeFreq: 'monthly', priority: 0.6 },
    { path: '/contact', changeFreq: 'monthly', priority: 0.5 },
    { path: '/about', changeFreq: 'monthly', priority: 0.5, locales: aboutLocales },
    { path: '/support', changeFreq: 'monthly', priority: 0.5 },
    // /premium hata diya (SEO Phase 1): /{lang}/premium, /{lang}/wallet par
    // redirect karta hai — redirect wala URL sitemap me nahi hona chahiye।
    { path: '/privacy-policy', changeFreq: 'yearly', priority: 0.3 },
    { path: '/refund', changeFreq: 'yearly', priority: 0.3 },
    { path: '/terms', changeFreq: 'yearly', priority: 0.3 },
    // /reviews (2026-12-05): real user reviews page — app/[lang]/reviews
    // wrapper hai, isliye 10-भाषा versions. Page approved reviews ke
    // bina khaali shuru hota hai — ye sahi hai, koi fake content nahi.
    { path: '/reviews', changeFreq: 'monthly', priority: 0.6 },
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // 1. Main + Info Routes (hreflang के साथ; /about sirf 9 locales me)
  // 12 main + 11 info = 23 routes x 10 = 230 URLs, /about 1 kam = 229 URLs
  [...mainRoutes, ...infoRoutes].forEach((route) => {
    const routeLocales = route.locales ?? locales;
    routeLocales.forEach((locale) => {
      const languages: Record<string, string> = {};

      routeLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}${route.path}`;
      });
      languages['x-default'] = `${baseUrl}/en${route.path}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: isDailyPage(route.path) ? currentDate : route.lastModified ? new Date(route.lastModified) : fixedDate,
        changeFrequency: route.changeFreq,
        priority: route.priority,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  // 4. Blog list (SEO Phase 1, blog) — /blog, 10 locales = 10 URLs.
  // Article sirf en + hi me hai, isliye list ki hreflang 10 locales ki hai.
  const blogListPath = "/blog";
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};
    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}${blogListPath}`;
    });
    languages["x-default"] = `${baseUrl}/en${blogListPath}`;
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogListPath}`,
      lastModified: new Date("2027-01-02"),
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages },
    });
  });

  // 5. Blog post: free-ai-kundli-online — sirf en + hi = 2 URLs.
  // hreflang me sirf maujood versions (en, hi) + x-default — aisi locale
  // kabhi mat likho jiska article page hai hi nahi.
  const blogPostPath = "/blog/free-ai-kundli-online";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogPostPath}`,
          hi: `${baseUrl}/hi${blogPostPath}`,
          "x-default": `${baseUrl}/en${blogPostPath}`,
        },
      },
    });
  });

  // 6. Blog post: talk-to-astrologer-for-free (PR #8, Free Astrologer Chat)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogChatPostPath = "/blog/talk-to-astrologer-for-free";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogChatPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogChatPostPath}`,
          hi: `${baseUrl}/hi${blogChatPostPath}`,
          "x-default": `${baseUrl}/en${blogChatPostPath}`,
        },
      },
    });
  });

  // 7. Blog post: how-to-read-your-kundli (Article #1)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogReadKundliPath = "/blog/how-to-read-your-kundli";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogReadKundliPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogReadKundliPath}`,
          hi: `${baseUrl}/hi${blogReadKundliPath}`,
          "x-default": `${baseUrl}/en${blogReadKundliPath}`,
        },
      },
    });
  });

  // 8. Blog post: kundli-matching-guna-milan-explained (Article #2)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogMatchingPostPath = "/blog/kundli-matching-guna-milan-explained";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogMatchingPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogMatchingPostPath}`,
          hi: `${baseUrl}/hi${blogMatchingPostPath}`,
          "x-default": `${baseUrl}/en${blogMatchingPostPath}`,
        },
      },
    });
  });


  // 9. Blog post: shani-transit-2026 (Shani Transit 2026)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogShaniTransitPath = "/blog/shani-transit-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogShaniTransitPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogShaniTransitPath}`,
          hi: `${baseUrl}/hi${blogShaniTransitPath}`,
          "x-default": `${baseUrl}/en${blogShaniTransitPath}`,
        },
      },
    });
  });

  // 10. Blog post: navagraha-simple-guide
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogNavagrahaPostPath = "/blog/navagraha-simple-guide";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogNavagrahaPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogNavagrahaPostPath}`,
          hi: `${baseUrl}/hi${blogNavagrahaPostPath}`,
          "x-default": `${baseUrl}/en${blogNavagrahaPostPath}`,
        },
      },
    });
  });

  // 11. Blog post: grahan-2026 (Grahan 2026 article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGrahanPostPath = "/blog/grahan-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGrahanPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGrahanPostPath}`,
          hi: `${baseUrl}/hi${blogGrahanPostPath}`,
          "x-default": `${baseUrl}/en${blogGrahanPostPath}`,
        },
      },
    });
  });

  // 12. Blog post: rashifal-2026 (2026 Rashifal article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRashifalPostPath = "/blog/rashifal-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRashifalPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRashifalPostPath}`,
          hi: `${baseUrl}/hi${blogRashifalPostPath}`,
          "x-default": `${baseUrl}/en${blogRashifalPostPath}`,
        },
      },
    });
  });

  // 13. Blog post: ekadashi (Ekadashi article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogEkadashiPostPath = "/blog/ekadashi";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogEkadashiPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogEkadashiPostPath}`,
          hi: `${baseUrl}/hi${blogEkadashiPostPath}`,
          "x-default": `${baseUrl}/en${blogEkadashiPostPath}`,
        },
      },
    });
  });

  // 14. Blog post: rishta-tootne-ke-baad (Rishta Tootne Ke Baad / Life After a Breakup)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRishtaPostPath = "/blog/rishta-tootne-ke-baad";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRishtaPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRishtaPostPath}`,
          hi: `${baseUrl}/hi${blogRishtaPostPath}`,
          "x-default": `${baseUrl}/en${blogRishtaPostPath}`,
        },
      },
    });
  });

  // 15. Blog post: santan-yog (Santan Yog article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogSantanPostPath = "/blog/santan-yog";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogSantanPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogSantanPostPath}`,
          hi: `${baseUrl}/hi${blogSantanPostPath}`,
          "x-default": `${baseUrl}/en${blogSantanPostPath}`,
        },
      },
    });
  });

  // 16. Blog post: rajyog (Rajyog article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRajyogPostPath = "/blog/rajyog";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRajyogPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRajyogPostPath}`,
          hi: `${baseUrl}/hi${blogRajyogPostPath}`,
          "x-default": `${baseUrl}/en${blogRajyogPostPath}`,
        },
      },
    });
  });

  // 17. Blog post: budh-vakri-2026 (Budh Vakri 2026 article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogBudhVakriPostPath = "/blog/budh-vakri-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogBudhVakriPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogBudhVakriPostPath}`,
          hi: `${baseUrl}/hi${blogBudhVakriPostPath}`,
          "x-default": `${baseUrl}/en${blogBudhVakriPostPath}`,
        },
      },
    });
  });

  // 18. Blog post: videsh-yog (Foreign Travel & Settlement Yog)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogVideshYogPath = "/blog/videsh-yog";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogVideshYogPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogVideshYogPath}`,
          hi: `${baseUrl}/hi${blogVideshYogPath}`,
          "x-default": `${baseUrl}/en${blogVideshYogPath}`,
        },
      },
    });
  });

  // 19. Blog post: bachche-ki-kundli (Child's Horoscope)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogBachchePostPath = "/blog/bachche-ki-kundli";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogBachchePostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogBachchePostPath}`,
          hi: `${baseUrl}/hi${blogBachchePostPath}`,
          "x-default": `${baseUrl}/en${blogBachchePostPath}`,
        },
      },
    });
  });

  // 20. Blog post: padhai-me-safalta (Padhai Me Safalta article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogPadhaiPostPath = "/blog/padhai-me-safalta";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogPadhaiPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogPadhaiPostPath}`,
          hi: `${baseUrl}/hi${blogPadhaiPostPath}`,
          "x-default": `${baseUrl}/en${blogPadhaiPostPath}`,
        },
      },
    });
  });

  // 21. Blog post: pitra-dosh — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogPitraDoshPath = "/blog/pitra-dosh";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogPitraDoshPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogPitraDoshPath}`,
          hi: `${baseUrl}/hi${blogPitraDoshPath}`,
          "x-default": `${baseUrl}/en${blogPitraDoshPath}`,
        },
      },
    });
  });

  // 22. Blog post: business-me-safalta (Success in Business article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogBusinessPostPath = "/blog/business-me-safalta";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogBusinessPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogBusinessPostPath}`,
          hi: `${baseUrl}/hi${blogBusinessPostPath}`,
          "x-default": `${baseUrl}/en${blogBusinessPostPath}`,
        },
      },
    });
  });

  // 23. Blog post: rudraksha (Rudraksha article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRudrakshaPostPath = "/blog/rudraksha";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRudrakshaPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRudrakshaPostPath}`,
          hi: `${baseUrl}/hi${blogRudrakshaPostPath}`,
          "x-default": `${baseUrl}/en${blogRudrakshaPostPath}`,
        },
      },
    });
  });

  // 24. Blog post: dhan-yog (Dhan Yog article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogDhanYogPostPath = "/blog/dhan-yog";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogDhanYogPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogDhanYogPostPath}`,
          hi: `${baseUrl}/hi${blogDhanYogPostPath}`,
          "x-default": `${baseUrl}/en${blogDhanYogPostPath}`,
        },
      },
    });
  });

  // 25. Blog post: ghar-ka-vastu (Ghar Ka Vastu article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogVastuPostPath = "/blog/ghar-ka-vastu";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogVastuPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogVastuPostPath}`,
          hi: `${baseUrl}/hi${blogVastuPostPath}`,
          "x-default": `${baseUrl}/en${blogVastuPostPath}`,
        },
      },
    });
  });

  // 26. Blog post: love-compatibility (Love Compatibility article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogLovePostPath = "/blog/love-compatibility";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogLovePostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogLovePostPath}`,
          hi: `${baseUrl}/hi${blogLovePostPath}`,
          "x-default": `${baseUrl}/en${blogLovePostPath}`,
        },
      },
    });
  });

  // 27. Blog post: karz-mukti (Karz Mukti / Debt Relief)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogKarzMuktiPath = "/blog/karz-mukti";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogKarzMuktiPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogKarzMuktiPath}`,
          hi: `${baseUrl}/hi${blogKarzMuktiPath}`,
          "x-default": `${baseUrl}/en${blogKarzMuktiPath}`,
        },
      },
    });
  });

  // 28. Blog post: naam-rashi (Naam Rashi article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogNaamRashiPostPath = "/blog/naam-rashi";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogNaamRashiPostPath}`,
      lastModified: new Date("2026-12-31"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogNaamRashiPostPath}`,
          hi: `${baseUrl}/hi${blogNaamRashiPostPath}`,
          "x-default": `${baseUrl}/en${blogNaamRashiPostPath}`,
        },
      },
    });
  });

  // 29. Blog post: mangal-dosh (Mangal Dosh article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogMangalPostPath = "/blog/mangal-dosh";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogMangalPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogMangalPostPath}`,
          hi: `${baseUrl}/hi${blogMangalPostPath}`,
          "x-default": `${baseUrl}/en${blogMangalPostPath}`,
        },
      },
    });
  });

  // 30. Blog post: job-change (Job Change article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogJobChangePostPath = "/blog/job-change";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogJobChangePostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogJobChangePostPath}`,
          hi: `${baseUrl}/hi${blogJobChangePostPath}`,
          "x-default": `${baseUrl}/en${blogJobChangePostPath}`,
        },
      },
    });
  });

  // 31. Blog post: gemstone (Gemstone Guide)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGemstonePath = "/blog/gemstone";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGemstonePath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGemstonePath}`,
          hi: `${baseUrl}/hi${blogGemstonePath}`,
          "x-default": `${baseUrl}/en${blogGemstonePath}`,
        },
      },
    });
  });

  // 32. Blog post: kundli-matching-guide (Kundli Matching Guide for Beginners)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogKundliMatchingGuidePostPath = "/blog/kundli-matching-guide";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogKundliMatchingGuidePostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogKundliMatchingGuidePostPath}`,
          hi: `${baseUrl}/hi${blogKundliMatchingGuidePostPath}`,
          "x-default": `${baseUrl}/en${blogKundliMatchingGuidePostPath}`,
        },
      },
    });
  });

  // 33. Blog post: vivah-muhurat-2026 (Vivah Muhurat 2026 article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogVivahMuhuratPath = "/blog/vivah-muhurat-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogVivahMuhuratPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogVivahMuhuratPath}`,
          hi: `${baseUrl}/hi${blogVivahMuhuratPath}`,
          "x-default": `${baseUrl}/en${blogVivahMuhuratPath}`,
        },
      },
    });
  });

  // 34. Blog post: griha-pravesh-muhurat-2026 (Griha Pravesh Muhurat 2026)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGrihaPraveshPostPath = "/blog/griha-pravesh-muhurat-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGrihaPraveshPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGrihaPraveshPostPath}`,
          hi: `${baseUrl}/hi${blogGrihaPraveshPostPath}`,
          "x-default": `${baseUrl}/en${blogGrihaPraveshPostPath}`,
        },
      },
    });
  });

  // 35. Blog post: shani-sade-sati (Shani Sade Sati guide)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogShaniPostPath = "/blog/shani-sade-sati";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogShaniPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogShaniPostPath}`,
          hi: `${baseUrl}/hi${blogShaniPostPath}`,
          "x-default": `${baseUrl}/en${blogShaniPostPath}`,
        },
      },
    });
  });

  // 36. Blog post: kaal-sarp-dosha (Kaal Sarp Dosha, no-fear guide)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogKaalSarpPath = "/blog/kaal-sarp-dosha";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogKaalSarpPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogKaalSarpPath}`,
          hi: `${baseUrl}/hi${blogKaalSarpPath}`,
          "x-default": `${baseUrl}/en${blogKaalSarpPath}`,
        },
      },
    });
  });

  // 37. Blog post: government-job-yog-in-kundli (Government Job Yog article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGovtJobPostPath = "/blog/government-job-yog-in-kundli";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGovtJobPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGovtJobPostPath}`,
          hi: `${baseUrl}/hi${blogGovtJobPostPath}`,
          "x-default": `${baseUrl}/en${blogGovtJobPostPath}`,
        },
      },
    });
  });

  // 38. Blog post: shani-transit-2027 (Shani Transit 2027)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogShaniTransit2027Path = "/blog/shani-transit-2027";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogShaniTransit2027Path}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogShaniTransit2027Path}`,
          hi: `${baseUrl}/hi${blogShaniTransit2027Path}`,
          "x-default": `${baseUrl}/en${blogShaniTransit2027Path}`,
        },
      },
    });
  });

  // 39. Blog post: shani-mahadasha (Shani Mahadasha article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogShaniMahadashaPath = "/blog/shani-mahadasha";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogShaniMahadashaPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogShaniMahadashaPath}`,
          hi: `${baseUrl}/hi${blogShaniMahadashaPath}`,
          "x-default": `${baseUrl}/en${blogShaniMahadashaPath}`,
        },
      },
    });
  });

  // 40. Blog post: love-marriage-yog (Love Marriage Yog article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogLoveMarriageYogPath = "/blog/love-marriage-yog";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogLoveMarriageYogPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogLoveMarriageYogPath}`,
          hi: `${baseUrl}/hi${blogLoveMarriageYogPath}`,
          "x-default": `${baseUrl}/en${blogLoveMarriageYogPath}`,
        },
      },
    });
  });

  // 41. Blog post: guru-transit-2026 (Guru Transit 2026)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGuruTransitPostPath = "/blog/guru-transit-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGuruTransitPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGuruTransitPostPath}`,
          hi: `${baseUrl}/hi${blogGuruTransitPostPath}`,
          "x-default": `${baseUrl}/en${blogGuruTransitPostPath}`,
        },
      },
    });
  });

  // 42. Blog post: when-will-i-get-married (Love & Marriage article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogMarriagePath = "/blog/when-will-i-get-married";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogMarriagePath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogMarriagePath}`,
          hi: `${baseUrl}/hi${blogMarriagePath}`,
          "x-default": `${baseUrl}/en${blogMarriagePath}`,
        },
      },
    });
  });

  // 43. Blog post: marriage-yog-right-timing (Marriage Yog & Right Timing article)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogMarriageYogPostPath = "/blog/marriage-yog-right-timing";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogMarriageYogPostPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogMarriageYogPostPath}`,
          hi: `${baseUrl}/hi${blogMarriageYogPostPath}`,
          "x-default": `${baseUrl}/en${blogMarriageYogPostPath}`,
        },
      },
    });
  });

  // 44. Blog post: daily-panchang (Daily Panchang guide)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogDailyPanchangPath = "/blog/daily-panchang";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogDailyPanchangPath}`,
      lastModified: new Date("2026-12-05"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogDailyPanchangPath}`,
          hi: `${baseUrl}/hi${blogDailyPanchangPath}`,
          "x-default": `${baseUrl}/en${blogDailyPanchangPath}`,
        },
      },
    });
  });

  // 45. Blog post: rahu-ketu-transit-2026
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRahuKetuPostPath = "/blog/rahu-ketu-transit-2026";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRahuKetuPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRahuKetuPostPath}`,
          hi: `${baseUrl}/hi${blogRahuKetuPostPath}`,
          "x-default": `${baseUrl}/en${blogRahuKetuPostPath}`,
        },
      },
    });
  });

  // 46. Blog post: palmistry-lines-explained (Palmistry article)
  // — sirf en + hi = 2 URLs.
  const blogPalmistryPath = "/blog/palmistry-lines-explained";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogPalmistryPath}`,
      lastModified: new Date("2027-01-02"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogPalmistryPath}`,
          hi: `${baseUrl}/hi${blogPalmistryPath}`,
          "x-default": `${baseUrl}/en${blogPalmistryPath}`,
        },
      },
    });
  });

  // 47. Blog post: face-reading-explained (Face Reading article)
  // — sirf en + hi = 2 URLs.
  const blogFaceReadingPath = "/blog/face-reading-explained";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogFaceReadingPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogFaceReadingPath}`,
          hi: `${baseUrl}/hi${blogFaceReadingPath}`,
          "x-default": `${baseUrl}/en${blogFaceReadingPath}`,
        },
      },
    });
  });

  // 48. Blog post: how-gitatalk-calculates-your-kundli (Show the Math page)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogShowMathPath = "/blog/how-gitatalk-calculates-your-kundli";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogShowMathPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogShowMathPath}`,
          hi: `${baseUrl}/hi${blogShowMathPath}`,
          "x-default": `${baseUrl}/en${blogShowMathPath}`,
        },
      },
    });
  });

  // 49. Blog post: when-will-i-get-a-job (Career article, Google draft)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogCareerPostPath = "/blog/when-will-i-get-a-job";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogCareerPostPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogCareerPostPath}`,
          hi: `${baseUrl}/hi${blogCareerPostPath}`,
          "x-default": `${baseUrl}/en${blogCareerPostPath}`,
        },
      },
    });
  });

  // 50. Blog post: aaj-ka-panchang (Panchang article, EN only for now)
  // — sirf en = 1 URL. Hindi version abhi aaya nahi hai; aate hi hi URL
  // chhota follow-up hoga. hreflang me sirf maujood version (en) + x-default.
  const blogPanchangPostPath = "/blog/aaj-ka-panchang";
  sitemapEntries.push({
    url: `${baseUrl}/en${blogPanchangPostPath}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "weekly",
    priority: 0.8,
    alternates: {
      languages: {
        en: `${baseUrl}/en${blogPanchangPostPath}`,
        "x-default": `${baseUrl}/en${blogPanchangPostPath}`,
      },
    },
  });

  // 51. Blog post: what-to-ask-astrologer-first-chat (Article #3)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogFirstChatPath = "/blog/what-to-ask-astrologer-first-chat";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogFirstChatPath}`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogFirstChatPath}`,
          hi: `${baseUrl}/hi${blogFirstChatPath}`,
          "x-default": `${baseUrl}/en${blogFirstChatPath}`,
        },
      },
    });
  });

  // 52. Blog post: rahu-mahadasha (Article, 2026-12-07)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogRahuMahadashaPath = "/blog/rahu-mahadasha";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogRahuMahadashaPath}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogRahuMahadashaPath}`,
          hi: `${baseUrl}/hi${blogRahuMahadashaPath}`,
          "x-default": `${baseUrl}/en${blogRahuMahadashaPath}`,
        },
      },
    });
  });

  // 53. Blog post: grahan-2027 (Article, 2026-12-07)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogGrahan2027Path = "/blog/grahan-2027";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogGrahan2027Path}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogGrahan2027Path}`,
          hi: `${baseUrl}/hi${blogGrahan2027Path}`,
          "x-default": `${baseUrl}/en${blogGrahan2027Path}`,
        },
      },
    });
  });

  // 54. Blog post: manglik-dosh-upay (Article, 2026-12-07)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogManglikUpayPath = "/blog/manglik-dosh-upay";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogManglikUpayPath}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogManglikUpayPath}`,
          hi: `${baseUrl}/hi${blogManglikUpayPath}`,
          "x-default": `${baseUrl}/en${blogManglikUpayPath}`,
        },
      },
    });
  });

  // 55. Blog post: office-shop-vastu (Article, 2026-12-07)
  // — sirf en + hi = 2 URLs. hreflang me sirf maujood versions (en, hi) +
  // x-default — aisi locale kabhi mat likho jiska article page hai hi nahi.
  const blogOfficeVastuPath = "/blog/office-shop-vastu";
  ["en", "hi"].forEach((locale) => {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}${blogOfficeVastuPath}`,
      lastModified: new Date("2026-12-07"),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${blogOfficeVastuPath}`,
          hi: `${baseUrl}/hi${blogOfficeVastuPath}`,
          "x-default": `${baseUrl}/en${blogOfficeVastuPath}`,
        },
      },
    });
  });

  // 2. Rashi sign pages (SEO Phase 1) — 12 signs x 10 locales = 120 URLs.
  // List lib/seo-index-data.ts se aati hai, taaki sitemap aur pages sync rahen.
  // Language rule: en + hi me poora asli content; baaki 8 locale me naam,
  // facts aur heading usi bhasha me + daily reading /api/daily se usi bhasha
  // me, guidance sections English fallback (page par saaf label ke saath)।
  // Punjabi (pa) locale hai hi nahi — uske liye locale + middleware +
  // seo-meta + sitemap me alag se add karna padega।
  ZODIAC_SIGNS.forEach((sign) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}/daily/${sign.slug}`;
      });
      languages['x-default'] = `${baseUrl}/en/daily/${sign.slug}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}/daily/${sign.slug}`,
        lastModified: currentDate,
        changeFrequency: 'daily',
        priority: 0.8,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  // 2b. Rashifal period sign pages (Issue #7) — 4 periods x 12 signs x
  // 10 locales = 480 URLs. List lib/seo-index-data.ts se aati hai, taaki
  // sitemap aur pages sync rahen. Content lib/rashifal-periods.ts me hai
  // (en + hi poora; baaki 8 locale me naam + facts usi bhasha me,
  // guidance English fallback — daily pages wala pattern).
  const RASHIFAL_PERIODS = [
    { path: "/weekly", changeFrequency: "weekly" as const },
    { path: "/monthly", changeFrequency: "monthly" as const },
    { path: "/love", changeFrequency: "weekly" as const },
    { path: "/finance", changeFrequency: "weekly" as const },
  ];
  RASHIFAL_PERIODS.forEach((period) => {
    ZODIAC_SIGNS.forEach((sign) => {
      locales.forEach((locale) => {
        const languages: Record<string, string> = {};

        hreflangLocales.forEach((l) => {
          languages[hreflangTag(l)] = `${baseUrl}/${l}${period.path}/${sign.slug}`;
        });
        languages['x-default'] = `${baseUrl}/en${period.path}/${sign.slug}`;

        sitemapEntries.push({
          url: `${baseUrl}/${locale}${period.path}/${sign.slug}`,
          lastModified: fixedDate,
          changeFrequency: period.changeFrequency,
          priority: 0.7,
          alternates: {
            languages: languages,
          },
        });
      });
    });
  });

  // 2c. Yearly Rashifal sign pages — 2 years x 12 signs x 10 locales = 240
  // URLs + 2 index pages x 10 locales = 20 URLs. Content
  // lib/yearly-rashifal.ts me hai (en + hi poora; baaki 8 locale me naam +
  // facts usi bhasha me, guidance English fallback — daily pages wala pattern).
  YEARLY_YEARS.forEach((year) => {
    ZODIAC_SIGNS.forEach((sign) => {
      locales.forEach((locale) => {
        const languages: Record<string, string> = {};

        hreflangLocales.forEach((l) => {
          languages[hreflangTag(l)] = `${baseUrl}/${l}/yearly-${year}/${sign.slug}`;
        });
        languages['x-default'] = `${baseUrl}/en/yearly-${year}/${sign.slug}`;

        sitemapEntries.push({
          url: `${baseUrl}/${locale}/yearly-${year}/${sign.slug}`,
          lastModified: fixedDate,
          changeFrequency: 'yearly',
          priority: 0.7,
          alternates: {
            languages: languages,
          },
        });
      });
    });
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}/yearly-${year}`;
      });
      languages['x-default'] = `${baseUrl}/en/yearly-${year}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}/yearly-${year}`,
        lastModified: fixedDate,
        changeFrequency: 'yearly',
        priority: 0.7,
        alternates: {
          languages: languages,
        },
      });
    });
  });

  // 2d. Gemstone per-rashi pages — 12 signs x 10 locales = 120 URLs + index
  // 10 URLs. Content lib/gemstone-signs.ts me hai (en + hi poora; baaki 8
  // locale me fallback pattern). Static info pages hain (remedies jaisi),
  // FREE, no login.
  GEMSTONE_SLUGS.forEach((slug) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}/gemstone/${slug}`;
      });
      languages['x-default'] = `${baseUrl}/en/gemstone/${slug}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}/gemstone/${slug}`,
        lastModified: fixedDate,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: languages,
        },
      });
    });
  });
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/gemstone`;
    });
    languages['x-default'] = `${baseUrl}/en/gemstone`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/gemstone`,
      lastModified: fixedDate,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: languages,
      },
    });
  });

  // 2e. Dated Weekly Rashifal sign pages — 104 weeks (2026–2027) x 12 signs x 10
  // locales = 12,480 URLs + index 10 URLs. Content lib/weekly-dated.ts me
  // hai: Moon phase code se compute hoti hai (synodic month), guidance sign
  // traits + Moon phase + theme rotation se banta hai — har hafte-sign ka
  // text alag hai. Existing /{lang}/weekly/{sign} (current week) ko chheda
  // nahi — ye alag dated route hai.
  WEEKS.forEach((week) => {
    ZODIAC_SIGNS.forEach((sign) => {
      locales.forEach((locale) => {
        const languages: Record<string, string> = {};

        hreflangLocales.forEach((l) => {
          languages[hreflangTag(l)] = `${baseUrl}/${l}/weekly-dated/${week.slug}/${sign.slug}`;
        });
        languages['x-default'] = `${baseUrl}/en/weekly-dated/${week.slug}/${sign.slug}`;

        sitemapEntries.push({
          url: `${baseUrl}/${locale}/weekly-dated/${week.slug}/${sign.slug}`,
          lastModified: fixedDate,
          changeFrequency: 'weekly',
          priority: 0.6,
          alternates: {
            languages: languages,
          },
        });
      });
    });
  });
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/weekly-dated`;
    });
    languages['x-default'] = `${baseUrl}/en/weekly-dated`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/weekly-dated`,
      lastModified: fixedDate,
      changeFrequency: 'weekly',
      priority: 0.6,
      alternates: {
        languages: languages,
      },
    });
  });

  // 2f. Dated Monthly Rashifal sign pages — 24 months (Jan 2026–Dec 2027) x
  // 12 signs x 10 locales = 2,880 URLs + index 10 URLs. Content
  // lib/monthly-dated.ts me hai: Full Moon cycle + Jupiter/Saturn backdrop
  // se banta hai — har mahine-sign ka text alag hai. Existing
  // /{lang}/monthly/{sign} (current month) ko chheda nahi.
  MONTHS.forEach((month) => {
    ZODIAC_SIGNS.forEach((sign) => {
      locales.forEach((locale) => {
        const languages: Record<string, string> = {};

        hreflangLocales.forEach((l) => {
          languages[hreflangTag(l)] = `${baseUrl}/${l}/monthly-dated/${month.slug}/${sign.slug}`;
        });
        languages['x-default'] = `${baseUrl}/en/monthly-dated/${month.slug}/${sign.slug}`;

        sitemapEntries.push({
          url: `${baseUrl}/${locale}/monthly-dated/${month.slug}/${sign.slug}`,
          lastModified: fixedDate,
          changeFrequency: 'monthly',
          priority: 0.6,
          alternates: {
            languages: languages,
          },
        });
      });
    });
  });
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/monthly-dated`;
    });
    languages['x-default'] = `${baseUrl}/en/monthly-dated`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/monthly-dated`,
      lastModified: fixedDate,
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: {
        languages: languages,
      },
    });
  });

  // 2g. Kundli Matching sign-pair pages — 144 ordered pairs (12x12,
  // var pehle kanya baad me) x 10 locales = 1,440 URLs + index 10 URLs.
  // Content lib/matching-pairs.ts + lib/matching-pair-sections.ts
  // (Ashtakoot/kram/Manglik/FAQ sab 10 bhasha). Existing
  // /{lang}/matching tool page ko chheda nahi.
  PAIR_SLUGS.forEach((pair) => {
    locales.forEach((locale) => {
      const languages: Record<string, string> = {};

      hreflangLocales.forEach((l) => {
        languages[hreflangTag(l)] = `${baseUrl}/${l}/matching/${pair}`;
      });
      languages['x-default'] = `${baseUrl}/en/matching/${pair}`;

      sitemapEntries.push({
        url: `${baseUrl}/${locale}/matching/${pair}`,
        lastModified: fixedDate,
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: languages,
        },
      });
    });
  });
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/matching-pairs`;
    });
    languages['x-default'] = `${baseUrl}/en/matching-pairs`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/matching-pairs`,
      lastModified: fixedDate,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: languages,
      },
    });
  });

  // 2h. Dated Daily Rashifal sign pages — 31 din (8 Dec 2026 – 7 Jan 2027)
  // x 12 signs x 10 locales = 3,720 URLs + index 10 URLs. Content
  // lib/daily-dated.ts me hai: tithi / nakshatra / yoga lib/panchang-calc.ts
  // se real compute hote hain (astronomy-engine ephemeris, Lahiri ayanamsa)
  // + Moon phase synodic month se — har din+sign ka text alag hai. Alag
  // prefix /daily-dated/ isliye hai taaki /daily/[sign] se koi dynamic slug
  // clash na ho (pichli baar monthly/weekly me monthSlug !== sign error aaya
  // tha). Existing /{lang}/daily/{sign} (aaj ka rashifal) ko chheda nahi.
  DAYS.forEach((day) => {
    ZODIAC_SIGNS.forEach((sign) => {
      locales.forEach((locale) => {
        const languages: Record<string, string> = {};

        hreflangLocales.forEach((l) => {
          languages[hreflangTag(l)] = `${baseUrl}/${l}/daily-dated/${day.slug}/${sign.slug}`;
        });
        languages['x-default'] = `${baseUrl}/en/daily-dated/${day.slug}/${sign.slug}`;

        sitemapEntries.push({
          url: `${baseUrl}/${locale}/daily-dated/${day.slug}/${sign.slug}`,
          lastModified: fixedDate,
          changeFrequency: 'daily',
          priority: 0.6,
          alternates: {
            languages: languages,
          },
        });
      });
    });
  });
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/daily-dated`;
    });
    languages['x-default'] = `${baseUrl}/en/daily-dated`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/daily-dated`,
      lastModified: fixedDate,
      changeFrequency: 'daily',
      priority: 0.6,
      alternates: {
        languages: languages,
      },
    });
  });

  // 3. Astrologer pages (SEO Phase 1, PR-2) — list 1 x 10 + profiles 4 x 10 = 50 URLs.
// Data lib/seo-index-data.ts (ASTROLOGERS) se aati hai, taaki sitemap aur
// pages sync rahen. Language rule PR-1 jaisa: en + hi me poora asli content;
// baaki 8 locale me naam + facts usi page par + English guidance (saaf
// fallback label ke saath). Profiles AI personas hain — koi fake review,
// rating ya count sitemap/page me nahi hai.
locales.forEach((locale) => {
  const languages: Record<string, string> = {};

  hreflangLocales.forEach((l) => {
    languages[hreflangTag(l)] = `${baseUrl}/${l}/astrologers`;
  });
  languages["x-default"] = `${baseUrl}/en/astrologers`;

  sitemapEntries.push({
    url: `${baseUrl}/${locale}/astrologers`,
    lastModified: fixedDate,
    changeFrequency: "monthly",
    priority: 0.7,
    alternates: {
      languages: languages,
    },
  });
});

ASTROLOGERS.forEach((a) => {
  locales.forEach((locale) => {
    const languages: Record<string, string> = {};

    hreflangLocales.forEach((l) => {
      languages[hreflangTag(l)] = `${baseUrl}/${l}/astrologers/${a.slug}`;
    });
    languages["x-default"] = `${baseUrl}/en/astrologers/${a.slug}`;

    sitemapEntries.push({
      url: `${baseUrl}/${locale}/astrologers/${a.slug}`,
      lastModified: fixedDate,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: languages,
      },
    });
  });
});

  // 7. /terms अब 10-locale versions में ऊपर infoRoutes में है — bare
  // /en/terms entry हटाई गई (duplicate entry बनती थी)।

  // Total (live ginati 2027-01-02): 20,056 URLs — 4 chunk x 5,014.
  // Bade cluster: weekly-dated 12,480 sign + monthly-dated 2,880 sign
  // + matching pairs 1,440 + daily-dated 3,720 sign, baaki tools/blog/
  // yearly/gemstone/festival/chalisa/city-panchang wagera.
  // Hinglish long-tail article #1 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain`,
    lastModified: new Date("2026-12-20"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain`,
        "x-default": `${baseUrl}/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain`,
      },
    },
  });
  // Hinglish long-tail article #2 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/manglik-dosh-kitne-saal-baad-khatam-hota-hai`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/manglik-dosh-kitne-saal-baad-khatam-hota-hai`,
        "x-default": `${baseUrl}/hinglish/blog/manglik-dosh-kitne-saal-baad-khatam-hota-hai`,
      },
    },
  });

  // Hinglish long-tail article #3 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/kundli-mein-sarkari-naukri-ke-yog`,
    lastModified: new Date("2026-12-21"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/kundli-mein-sarkari-naukri-ke-yog`,
        "x-default": `${baseUrl}/hinglish/blog/kundli-mein-sarkari-naukri-ke-yog`,
      },
    },
  });

  // Hinglish long-tail article #4 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/love-marriage-yog-by-dob`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/love-marriage-yog-by-dob`,
        "x-default": `${baseUrl}/hinglish/blog/love-marriage-yog-by-dob`,
      },
    },
  });

  // Hinglish long-tail article #5 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/18-guna-se-kam-nadi-dosh-shaadi`,
    lastModified: new Date("2026-12-26"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/18-guna-se-kam-nadi-dosh-shaadi`,
        "x-default": `${baseUrl}/hinglish/blog/18-guna-se-kam-nadi-dosh-shaadi`,
      },
    },
  });

  // Hinglish long-tail article #6 — sirf hinglish locale = 1 URL.
  sitemapEntries.push({
    url: `${baseUrl}/hinglish/blog/shadi-mein-deri-kyun-hoti-hai`,
    lastModified: new Date("2026-12-29"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: {
      languages: {
        "hi-Latn": `${baseUrl}/hinglish/blog/shadi-mein-deri-kyun-hoti-hai`,
        "x-default": `${baseUrl}/hinglish/blog/shadi-mein-deri-kyun-hoti-hai`,
      },
    },
  });

  // Makar Sankranti 2027 festival page — hi/hinglish/en = 3 URL.
  for (const locale of ["hi", "hinglish", "en"] as const) {
    sitemapEntries.push({
      url: `${baseUrl}/${locale}/makar-sankranti-2027`,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          hi: `${baseUrl}/hi/makar-sankranti-2027`,
          "hi-Latn": `${baseUrl}/hinglish/makar-sankranti-2027`,
          en: `${baseUrl}/en/makar-sankranti-2027`,
          "x-default": `${baseUrl}/en/makar-sankranti-2027`,
        },
      },
    });
  }

  // 2027 vrat/tyohar pages — 7 slug x 10 locale = 70 URL.
  FESTIVAL_SLUGS.forEach((slug) => {
    hreflangLocales.forEach((locale) => {
      const languages: Record<string, string> = {};
      hreflangLocales.forEach((l) => { languages[hreflangTag(l)] = `${baseUrl}/${l}/festivals-2027/${slug}`; });
      languages['x-default'] = `${baseUrl}/en/festivals-2027/${slug}`;
      sitemapEntries.push({ url: `${baseUrl}/${locale}/festivals-2027/${slug}`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly", priority: 0.9, alternates: { languages } });
    });
  });

  // Chalisa-Aarti sangrah — 10 slug x 10 locale = 100 URL.
  CHALISA_SLUGS.forEach((slug) => {
    hreflangLocales.forEach((locale) => {
      const languages: Record<string, string> = {};
      hreflangLocales.forEach((l) => { languages[hreflangTag(l)] = `${baseUrl}/${l}/chalisa-aarti/${slug}`; });
      languages['x-default'] = `${baseUrl}/en/chalisa-aarti/${slug}`;
      sitemapEntries.push({ url: `${baseUrl}/${locale}/chalisa-aarti/${slug}`, lastModified: new Date("2026-12-29"), changeFrequency: "monthly", priority: 0.9, alternates: { languages } });
    });
  });

  return sitemapEntries;
}

// Sitemap split (PR #151 fix): 15,042 URLs ek file me 20.61 MB ho jata
// hai — Vercel ISR page limit 20 MB se zyada, isliye preview deploy
// FALLBACK_BODY_TOO_LARGE par fail hua tha. Next.js 14.2+ ka
// generateSitemaps /sitemap.xml ko index banata hai aur entries ko 6 chunk
// files me baant ta hai (/sitemap/0.xml ... /sitemap/5.xml) —
// har chunk ~5,014 URLs, ~7 MB. Content bilkul wahi hai, sirf file banti hui hai.
// DHYAAN: chunk count x chunk size total se kam hua to aakhri entries
// chupchaap drop ho jati hain (slice) — naya cluster jodte time yahan
// chunk badhana mat bhoolo.
export function generateSitemaps() {
  return [{ id: 0 }, { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
}

const SITEMAP_CHUNK_SIZE = 5014;

export default function sitemap({ id }: { id: number }): MetadataRoute.Sitemap {
  const all = buildSitemapEntries();
  const start = id * SITEMAP_CHUNK_SIZE;
  return all.slice(start, start + SITEMAP_CHUNK_SIZE);
}
