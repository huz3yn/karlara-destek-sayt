'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { switcherLocales } from '@/i18n/config';
import { localePath, stripLocale } from '@/i18n';
import { useLocale, useT } from '@/i18n/client';
import { cx } from '@/lib/format';

type Props = { tone?: 'light' | 'dark'; size?: 'compact' | 'large'; className?: string };

/**
 * Links to the same page in each language. Shown only when more than one language is offered.
 * Each name is written in its own language (lang attribute), so screen readers pronounce it right;
 * the compact header form shows the code and keeps the full name for assistive technology.
 */
export function LanguageSwitcher({ tone = 'dark', size = 'compact', className }: Props) {
  const t = useT();
  const current = useLocale();
  const path = stripLocale(usePathname());
  if (switcherLocales.length < 2) return null;

  return (
    <div role="group" aria-label={t.language.label} className={cx('flex items-center', size === 'compact' ? 'gap-0.5' : 'gap-2', className)}>
      {switcherLocales.map((l) => {
        const active = l.code === current;
        return (
          <NextLink
            key={l.code}
            href={localePath(l.code, path)}
            hrefLang={l.code}
            lang={l.code}
            aria-current={active ? 'true' : undefined}
            className={cx(
              'inline-flex min-h-[44px] items-center justify-center rounded-pill font-semibold transition-colors',
              size === 'compact' ? 'w-11 text-[0.8125rem] tracking-wide' : 'px-4 text-body',
              tone === 'light'
                ? active ? 'bg-white/15 text-white' : 'text-white/70 hover:text-white'
                : active ? 'bg-ice text-navy' : 'text-ink-soft hover:text-ink',
            )}
          >
            {size === 'compact' ? (
              <>
                <span aria-hidden translate="no">{l.code.toUpperCase()}</span>
                <span className="sr-only">{l.label}</span>
              </>
            ) : (
              l.label
            )}
          </NextLink>
        );
      })}
    </div>
  );
}
