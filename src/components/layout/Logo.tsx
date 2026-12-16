'use client';

import Image from 'next/image';
import Link from '@/i18n/link';
import { cx } from '@/lib/format';
import { useT, useVariants } from '@/i18n/client';
import { Stable } from '@/components/ui/Stable';

/**
 * The organization's own logo (Instagram profile image, 150 px).
 * Replace public/brand/karlara-destek-logo-ig.png with the original vector file when it is supplied.
 */
export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const t = useT();
  const variants = useVariants();
  return (
    <Link href="/" className={cx('group inline-flex items-center gap-3 rounded-pill', className)} aria-label={t.brand.homeLabel}>
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-pill bg-white ring-2 ring-white/80 shadow-[0_0_0_1px_rgb(var(--c-line))] transition-transform duration-500 ease-out group-hover:rotate-[-8deg]">
        <Image src="/brand/karlara-destek-logo-ig.png" alt="" width={88} height={88} className="h-full w-full object-cover" priority />
      </span>
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className={cx('kd-logo-name font-display text-[1.125rem] font-bold tracking-tightish', tone === 'light' ? 'text-white' : 'text-navy')}>{t.brand.name}</span>
        <span className={cx('kd-logo-type mt-1 text-[0.75rem] font-medium', tone === 'light' ? 'text-sky' : 'text-ink-mute')}>
          <Stable text={t.brand.type} variants={variants['brand.type']} align="start" />
        </span>
      </span>
    </Link>
  );
}
