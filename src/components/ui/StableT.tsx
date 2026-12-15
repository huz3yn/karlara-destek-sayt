import 'server-only';
import { Stable } from './Stable';
import { getT } from '@/i18n/server';
import { variantsOf } from '@/i18n/dictionaries';
import { getPath, type DictKey } from '@/i18n/stable';

/** Server components: a dictionary label that keeps one width in every switchable language. */
export function StableT({ k, className, align }: { k: DictKey; className?: string; align?: 'center' | 'start' }) {
  const text = String(getPath(getT(), k));
  return <Stable text={text} variants={variantsOf((t) => String(getPath(t, k)))} className={className} align={align} />;
}
