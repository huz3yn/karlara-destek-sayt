import Link from '@/i18n/link';
import { ChevronRight } from 'lucide-react';
import { getLocale, getT } from '@/i18n/server';
import { localePath } from '@/i18n';
import { getSite } from '@/lib/content';
import { JsonLd } from '@/components/seo/JsonLd';
import { StableT } from './StableT';
import type { DictKey } from '@/i18n/stable';

/**
 * k: the label's dictionary path, so a linked crumb keeps one width in every language (the crumbs after it stay put).
 * Also emits a schema.org BreadcrumbList, so search results can show the page's place in the site.
 */
export async function Breadcrumbs({ items }: { items: { href?: string; label: string; k?: DictKey }[] }) {
  const t = getT();
  const locale = getLocale();
  const site = await getSite(locale);
  const abs = (href: string) => new URL(localePath(locale, href), site.url).toString();
  const trail = [{ label: t.nav.home, href: '/' as string | undefined }, ...items];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, ...(c.href ? { item: abs(c.href) } : {}) })),
  };
  return (
    <>
    <JsonLd data={jsonLd} />
    <nav aria-label={t.breadcrumbs} className="text-body-sm">
      <ol className="flex flex-wrap items-center gap-1 text-ink-mute">
        <li><Link href="/" className="inline-flex min-h-[32px] items-center hover:text-ocean"><StableT k="nav.home" align="start" /></Link></li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={14} aria-hidden />
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-[32px] items-center hover:text-ocean">{item.k ? <StableT k={item.k} align="start" /> : item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink-soft">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
    </>
  );
}
