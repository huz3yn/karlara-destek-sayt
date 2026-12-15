import type { Media } from '@/content/types';
import { cx } from '@/lib/format';
import { getT } from '@/i18n/server';

/** Says where a large photo was taken, so a festival picture never reads as a picture of another project. */
export function PhotoNote({ media, className }: { media: Media; className?: string }) {
  if (!media.context) return null;
  const t = getT();
  return <p className={cx('mt-3 text-body-sm text-ink-mute', className)}>{t.common.photo}: {media.context}</p>;
}
