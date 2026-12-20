import type { NextConfig } from 'next';
import { withPayload } from '@payloadcms/next/withPayload';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // HTTPS only from now on, for this site and its subdomains (production)
  ...(process.env.NODE_ENV === 'production' ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }] : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A second dev server (e.g. with the local database) can build into its own folder while `next start` runs
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  // app/global-not-found.tsx: the root layout sits under [locale], so unknown addresses need their own document.
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    // Photos uploaded in the admin panel are served from Vercel Blob in production
    remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
  },
  async redirects() {
    // The sign-language guide page was removed: lessons live on jestdili.az.
    // Old links land on the Association's sign-language activity page.
    return [{ source: '/isaret-dili', destination: '/fealiyyetimiz/isaret-dili', permanent: true }];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The admin panel and the API never appear in search engines
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
};

// withPayload: the admin panel and API of Payload CMS (src/payload.config.ts)
export default withPayload(nextConfig);
