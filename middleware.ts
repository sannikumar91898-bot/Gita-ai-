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
// Gemstone alias (404 fix, 2026-12-06, PR #140): koi /gemstone route hai hi
// nahi — Gemstone tool /remedies par hai, isliye /gemstone, /gemstones aur
// /<locale>/gemstone(s) sab 404 dete the. Ye entries unhe seedha Remedies
// par bhejti hain (bare path 1 hop me /en/remedies, locale path apni locale).
// Muhurat alias (404 fix, 2026-12-08): Muhurat ka koi alag page/tool nahi
// hai — Panchang page me hi Rahu Kaal + Abhijit Muhurat ki info hai, isliye
// /muhurat aur /shubh-muhurat (bare aur locale dono) 404 dete the.
const ALIAS_TO_CANONICAL: Record<string, string> = {
  '/palm': '/palmistry',
  '/horoscope': '/daily',
  '/palm-reading': '/palmistry',
  '/premium': '/wallet',
  '/privacy': '/privacy-policy',
  '/gemstone': '/remedies',
  '/gemstones': '/remedies',
  '/muhurat': '/panchang',
  '/shubh-muhurat': '/panchang',
};

// Purana dated pattern -> naya canonical pattern (404 fix, 2026-12-08).
// PR #150 me dated pages /weekly/ aur /monthly/ se /weekly-dated/ aur
// /monthly-dated/ par gaye the (Next.js slug clash), lekin purane URLs
// 404 dete the. Ye regex unhe seedha naye pattern par 308 bhejta hai.
const DATED_PATTERNS: { pattern: RegExp; replacement: string }[] = [
  { pattern: /^\/weekly\/(\d{4}-w\d{2})\/([a-z-]+)$/, replacement: '/weekly-dated/$1/$2' },
  { pattern: /^\/monthly\/(\d{4}-\d{2})\/([a-z-]+)$/, replacement: '/monthly-dated/$1/$2' },
];

// Fake locale link (404 fix, 2026-12-08): DeepSeek ke galat links /en/h,
// /hi/h, /en/e 404 dete the — locale ke neeche ek akshar ka path locale
// home par 308 jata hai.
const FAKE_LOCALE_SUBPATH = /^\/[a-z]$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static files ko middleware se bypass karo
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) {
    return NextResponse.next();
  }

  // Trailing slash ho to pehle hata do — /en/gemstone/ aur /daily/ bhi
  // alias/locale rule se hi guzren, 404 ya alag URL na bane.
  const path =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  // Uppercase locale fix (404 fix, 2026-12-08): /EN/daily/aries pehle
  // /en/EN/daily/aries par 308 hokar 404 deta tha — pehla segment
  // lowercase locale ho to usi ko lowercase karke seedha sahi URL par bhejo.
  const firstSegment = path.split('/')[1] ?? '';
  if (
    firstSegment &&
    firstSegment !== firstSegment.toLowerCase() &&
    locales.includes(firstSegment.toLowerCase())
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/' + firstSegment.toLowerCase() + path.slice(firstSegment.length + 1);
    return NextResponse.redirect(url, 308);
  }

  // Locale already hai? Alias ho to seedha canonical par 308 bhejo.
  for (const locale of locales) {
    if (path === '/' + locale || path.startsWith('/' + locale + '/')) {
      const rest = path.slice(locale.length + 1);
      const target = ALIAS_TO_CANONICAL[rest];
      if (target) {
        const url = request.nextUrl.clone();
        url.pathname = '/' + locale + target;
        return NextResponse.redirect(url, 308);
      }
      // Purana dated pattern -> naya canonical pattern (308).
      for (const { pattern, replacement } of DATED_PATTERNS) {
        if (pattern.test(rest)) {
          const url = request.nextUrl.clone();
          url.pathname = '/' + locale + rest.replace(pattern, replacement);
          return NextResponse.redirect(url, 308);
        }
      }
      // Fake single-letter subpath -> locale home (308).
      if (FAKE_LOCALE_SUBPATH.test(rest)) {
        const url = request.nextUrl.clone();
        url.pathname = '/' + locale;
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
  const aliasTarget = ALIAS_TO_CANONICAL[path];
  url.pathname = aliasTarget
    ? '/' + defaultLocale + aliasTarget
    : '/' + defaultLocale + (path === '/' ? '' : path);

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:png|jpg|jpeg|webp|svg|ico|gif|avif|bmp|tif|tiff|woff|woff2|ttf|otf|eot|css|js|map|txt|xml|pdf|mp4|webm|mp3|wav|ogg)$).*)',
  ],
};
