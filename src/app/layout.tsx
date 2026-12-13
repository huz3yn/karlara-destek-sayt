import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import '@/styles/globals.css';
import { A11yProvider } from '@/components/a11y/A11yProvider';
import { A11yToolbar } from '@/components/a11y/A11yToolbar';
import { prefsScript } from '@/components/a11y/prefs';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { site } from '@/content/site';
import { t } from '@/i18n/az';

// Headings: Plus Jakarta Sans 600/700/800. Text and interface: Inter 400/500/600.
// Both cover every Azerbaijani letter (Ə ə Ğ ğ İ ı Ö ö Ş ş Ç ç Ü ü), checked against the
// Google Fonts files on 2026-12-13. Manrope was tested and rejected: it has no capital Ə.
const display = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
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
  themeColor: '#102B55',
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
