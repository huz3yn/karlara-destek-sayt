import Image from 'next/image';
import Link from 'next/link';
import { cx } from '@/lib/format';

/**
 * The organization's own logo (Instagram profile image, 150 px).
 * Replace public/brand/karlara-destek-logo-ig.png with the original vector file when it is supplied.
 */
export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <Link href="/" className={cx('group inline-flex items-center gap-3 rounded-pill', className)} aria-label="Karlara Dəstək İctimai Birliyi, ana səhifə">
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-pill bg-white ring-1 ring-line transition-transform duration-500 ease-out group-hover:rotate-[-8deg]">
        <Image src="/brand/karlara-destek-logo-ig.png" alt="" width={88} height={88} className="h-full w-full object-cover" priority />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cx('font-display text-[1.25rem] tracking-tightish', tone === 'light' ? 'text-white' : 'text-ink')}>Karlara Dəstək</span>
        <span className={cx('mt-1 text-[0.75rem] font-medium', tone === 'light' ? 'text-aqua' : 'text-ink-mute')}>İctimai Birliyi</span>
      </span>
    </Link>
  );
}
