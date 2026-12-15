import type { Metadata, Viewport } from 'next';
import { SiteShell } from '@/components/layout/SiteShell';
import { resolveLocale } from '@/i18n/server';
import { locales } from '@/i18n/config';
import { siteMetadata, siteViewport } from '@/lib/seo';

type LayoutProps = { children: React.ReactNode; params: Promise<{ locale: string }> };

/** Every locale is built ahead of time; Azerbaijani is served without a prefix (see src/middleware.ts). */
export function generateStaticParams() {
  return locales.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({ params }: Omit<LayoutProps, 'children'>): Promise<Metadata> {
  return siteMetadata(await resolveLocale(params));
}

export const viewport: Viewport = siteViewport;

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = await resolveLocale(params);
  return <SiteShell locale={locale}>{children}</SiteShell>;
}
