import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, LOCALE_HEADER, locales } from '@/i18n/config';

/**
 * Two jobs:
 *
 * 1. Hidden admin panel. When ADMIN_PATH is set (Vercel → Environment Variables, never in the code: the
 *    repository is public), the panel lives at /<ADMIN_PATH>/… (payload.config routes.admin) and is served
 *    from app/(payload)/admin by a rewrite; /admin itself always answers the site's ordinary 404, for
 *    everyone. Opening a page at the secret address sets a gate cookie (when missing), and Payload's API
 *    (/api/*, which the panel calls) answers only browsers holding it. The site's own form endpoint
 *    (/api/forms) and the photos (/api/media/file/…, excluded by the matcher) stay public. The gate only
 *    hides; signing in still needs the account and password.
 *
 * 2. Language in the address. Azerbaijani has no prefix: /haqqimizda is served from app/[locale] as
 *    /az/haqqimizda. Other languages carry theirs (/ru/haqqimizda). A typed /az/... address redirects to the
 *    unprefixed one. The locale comes only from the address, never from cookies or Accept-Language.
 *
 * The admin panel's own interface language: Payload takes it from its "payload-lng" cookie (set when someone
 * picks a language under Account), else from the browser's Accept-Language. The panel is meant to open in
 * Azerbaijani for everyone, so without that cookie the panel and its API see Accept-Language "az".
 */
const GATE_COOKIE = 'kd-gate';
const GATE_DAYS = 180;

function withLocale(req: NextRequest, locale: string) {
  const headers = new Headers(req.headers);
  headers.set(LOCALE_HEADER, locale);
  return { request: { headers } };
}

/** Request headers for the panel and its API: Azerbaijani interface unless a language was picked under Account */
function panelRequest(req: NextRequest) {
  if (req.cookies.has('payload-lng')) return undefined;
  const headers = new Headers(req.headers);
  headers.set('accept-language', 'az');
  return { request: { headers } };
}

/** The gate cookie's value: a hash of the secret address and PAYLOAD_SECRET, so it cannot be guessed */
async function gateToken(path: string) {
  const data = new TextEncoder().encode(`${path}:${process.env.PAYLOAD_SECRET ?? ''}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

const isAdmin = (p: string) => p === '/admin' || p.startsWith('/admin/');
/** Payload's API, behind the gate cookie; the site's form endpoint stays open */
const gatedApi = (p: string) => p.startsWith('/api/') && !p.startsWith('/api/forms');

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secret = process.env.ADMIN_PATH?.replace(/^\/+|\/+$/g, '');

  if (secret) {
    const base = `/${secret}`;
    if (pathname === base || pathname.startsWith(`${base}/`)) {
      // The panel itself, served from app/(payload)/admin; the address bar keeps the secret path
      const url = req.nextUrl.clone();
      url.pathname = `/admin${pathname.slice(base.length)}`;
      const res = NextResponse.rewrite(url, panelRequest(req));
      res.headers.set('X-Robots-Tag', 'noindex, nofollow');
      // Set the gate cookie only on a page load that lacks it. Setting a cookie on the panel's own server
      // actions (every keystroke in a form) makes Next.js refresh the page, which emptied new-item forms.
      const token = await gateToken(secret);
      const pageLoad = req.method === 'GET' && !req.headers.has('next-action') && !req.headers.has('rsc');
      if (pageLoad && req.cookies.get(GATE_COOKIE)?.value !== token) res.cookies.set(GATE_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: GATE_DAYS * 24 * 60 * 60,
      });
      return res;
    }
    if (isAdmin(pathname) || (gatedApi(pathname) && req.cookies.get(GATE_COOKIE)?.value !== (await gateToken(secret)))) {
      // Answer like any other unknown address: the site's own 404 page ("Bu səhifə tapılmadı")
      const url = req.nextUrl.clone();
      url.pathname = `/${defaultLocale}/__yoxdur`;
      return NextResponse.rewrite(url, withLocale(req, defaultLocale));
    }
  }
  if (isAdmin(pathname) || pathname.startsWith('/api/')) return NextResponse.next(panelRequest(req));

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
  // Every page, the admin panel and the API, but not Next.js assets or files such as /media/x.jpg,
  // /api/media/file/x.jpg (photos), /sitemap.xml and /robots.txt (anything with a dot).
  matcher: ['/((?!_next|.*\\..*).*)'],
};
