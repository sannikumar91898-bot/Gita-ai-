import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = [
  'en',
  'hi',
  'hinglish',
  'te',
  'ta',
  'kn',
  'bn',
  'mr',
  'gu',
  'ml',
];

const defaultLocale = 'en';

// SEO (Issue #2, 2026-12-06): alias -> canonical target (locale barkarar).
// Ye redirect pehle page-level `redirect()` (307, temporary) se hota tha —
// ab middleware se ek hi hop me 308 (permanent) milta hai, isliye Google ko
// redirect chain nahi dikhti aur alias page crawl nahi hota.
const ALIAS_TO_CANONICAL: Record<string, string> = {
  '/palm': '/palmistry',
  '/horoscope': '/daily',
  '/palm-reading': '/palmistry',
  '/premium': '/wallet',
  '/privacy': '/privacy-policy',
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static files ko middleware se bypass karo
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) {
    return NextResponse.next();
  }

  // Locale already hai? Alias ho to seedha canonical par 308 bhejo.
  for (const locale of locales) {
    if (pathname === '/' + locale || pathname.startsWith('/' + locale + '/')) {
      const rest = pathname.slice(locale.length + 1);
      const target = ALIAS_TO_CANONICAL[rest];
      if (target) {
        const url = request.nextUrl.clone();
        url.pathname = '/' + locale + target;
        return NextResponse.redirect(url, 308);
      }
      return NextResponse.next();
    }
  }

  // Bina locale: alias ho to seedha final /en/<canonical> par (ek hop) —
  // pehle /premium -> /en/premium -> /en/wallet jaisi 2-hop chain banti thi.
  // Baaki bare paths (/chat, /daily, /palmistry ...) pehle 200 par duplicate
  // content serve karte the (kabhi generic homepage title, kabhi self-
  // canonical) — ab wo bhi /en/<path> par 308 hote hain. Canonical URL
  // hamesha /<locale>/... hai, isliye bare URL index nahi hona chahiye.
  // Redirect permanent (308) hai — locale redirect temporary nahi hai.
  const url = request.nextUrl.clone();
  const aliasTarget = ALIAS_TO_CANONICAL[pathname];
  url.pathname = aliasTarget
    ? '/' + defaultLocale + aliasTarget
    : '/' + defaultLocale + (pathname === '/' ? '' : pathname);

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpg|jpeg|webp|svg|ico|gif|avif|bmp|tif|tiff|woff|woff2|ttf|otf|eot|css|js|map|txt|xml|pdf|mp4|webm|mp3|wav|ogg)$).*)',
  ],
};
