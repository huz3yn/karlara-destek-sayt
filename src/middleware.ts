import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, LOCALE_HEADER, locales } from '@/i18n/config';

/**
 * Language in the address. Azerbaijani has no prefix: /haqqimizda is served from app/[locale] as /az/haqqimizda.
 * Other languages carry theirs (/ru/haqqimizda). A typed /az/... address redirects to the unprefixed one.
 * The locale comes only from the address, never from cookies or Accept-Language, so pages stay static.
 */
function withLocale(req: NextRequest, locale: string) {
  const headers = new Headers(req.headers);
  headers.set(LOCALE_HEADER, locale);
  return { request: { headers } };
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split('/')[1];

  if (first === defaultLocale) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }
  if (locales.some((l) => l.code === first)) return NextResponse.next(withLocale(req, first));

  const url = req.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url, withLocale(req, defaultLocale));
}

export const config = {
  // Pages only: not the API, Next.js assets, or files such as /media/x.jpg, /sitemap.xml and /robots.txt.
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
