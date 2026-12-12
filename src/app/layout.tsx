import type { Metadata, Viewport } from 'next';
import { Fraunces, Onest } from 'next/font/google';
import '@/styles/globals.css';
import { A11yProvider } from '@/components/a11y/A11yProvider';
import { A11yToolbar } from '@/components/a11y/A11yToolbar';
import { prefsScript } from '@/components/a11y/prefs';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { site } from '@/content/site';
import { t } from '@/i18n/az';

// Both faces cover every Azerbaijani letter (Ə ə Ğ ğ İ ı Ö ö Ş ş Ç ç Ü ü), checked 2026-12-12.
// Manrope was rejected: it has no capital Ə.
const display = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  axes: ['opsz', 'SOFT', 'WONK'],
  display: 'swap',
});
const sans = Onest({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.legalName}`, template: `%s | ${site.name}` },
  description: `${site.mission}. İşarət dili, təlim, sosial layihələr və maarifləndirmə.`,
  applicationName: site.name,
  openGraph: { siteName: site.legalName, locale: 'az_AZ', type: 'website' },
  icons: { icon: '/brand/karlara-destek-logo-ig.png', apple: '/brand/karlara-destek-logo-ig.png' },
};

export const viewport: Viewport = {
  themeColor: '#025B69',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <A11yProvider>
          <a href="#main" className="skip-link">
            {t.skipToContent}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <A11yToolbar />
        </A11yProvider>
      </body>
    </html>
  );
}
