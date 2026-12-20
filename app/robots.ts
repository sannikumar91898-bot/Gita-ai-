// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.gitatalk.in"; // 🔥 यहाँ www जोड़ दिया है

  // SANNI rule (2026-12-03): Google ko sirf PUBLIC jaankari do — user ki
  // private jaankari kabhi Google ko mat do. Private pages (login, wallet,
  // profile, settings, orders, admin, search) robots me band rahenge.
  // Bare path ("/login/") locale wale URL ("/en/login") ko rokta NAHI hai,
  // isliye "/*/login/" wale wildcard bhi chahiye — Google robots.txt me
  // "*" wildcard support karta hai.
  const privateDisallow = [
    '/api/',       // बैकएंड API (सुरक्षा के लिए)
    '/settings/',  // प्राइवेट सेटिंग्स
    '/wallet/',    // वॉलेट (प्राइवेट)
    '/admin/',     // एडमिन पैनल
    '/orders/',    // ऑर्डर्स (प्राइवेट)
    '/profile/',   // प्रोफाइल (प्राइवेट)
    '/login/',     // लॉगिन पेज
    '/search',     // सर्च पेज (जो बेकार है)
    '/*/settings/',
    '/*/wallet/',
    '/*/admin/',
    '/*/orders/',
    '/*/profile/',
    '/*/login/',
    '/*/search',
  ];

  return {
    rules: {
      userAgent: '*',
      // '/' डालने से आपकी सभी 10 भाषाएं और सारे पब्लिक पेज (daily, horoscope, panchang) अपने आप Allow हो जाते हैं
      allow: '/',
      disallow: privateDisallow,
    },
    sitemap: [`${baseUrl}/sitemap-priority.xml`, `${baseUrl}/sitemap.xml`],
  };
}