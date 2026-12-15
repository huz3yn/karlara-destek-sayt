'use client';

import { Stable } from './Stable';
import { useT, useVariants } from '@/i18n/client';
import { getPath, type DictKey } from '@/i18n/stable';

/**
 * Client components: a dictionary label that keeps one width in every switchable language.
 * The key (or a pattern matching it) must be listed in clientStableKeys (i18n/stable.ts), or it renders plain.
 */
export function StableK({ k, className, align }: { k: DictKey; className?: string; align?: 'center' | 'start' }) {
  const t = useT();
  const variants = useVariants();
  return <Stable text={String(getPath(t, k))} variants={variants[k]} className={className} align={align} />;
}
