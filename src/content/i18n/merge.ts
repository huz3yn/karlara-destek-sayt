import type { ContentOverlay } from './types';

/** Joins the per-file overlays of one language (core.ts and news.ts); media maps are combined. */
export function join(...parts: ContentOverlay[]): ContentOverlay {
  return parts.reduce<ContentOverlay>((all, p) => ({ ...all, ...p, media: { ...all.media, ...p.media } }), {});
}
