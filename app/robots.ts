// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.gitatalk.in"; // 🔥 यहाँ www जोड़ दिया है

  return {
    rules: {
      userAgent: '*',
      // '/' डालने से आपकी सभी 10 भाषाएं और सारे पब्लिक पेज (daily, horoscope, panchang) अपने आप Allow हो जाते हैं
      allow: '/', 
      disallow: [
        '/api/',       // बैकएंड API (सुरक्षा के लिए)
        '/settings/',  // प्राइवेट सेटिंग्स
        '/wallet/',    // वॉलेट (प्राइवेट)
        '/admin/',     // एडमिन पैनल
        '/orders/',    // ऑर्डर्स (प्राइवेट)
        '/profile/',   // प्रोफाइल (प्राइवेट)
        '/login/',     // लॉगिन पेज
        '/search',     // सर्च पेज (जो बेकार है)
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}