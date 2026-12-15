import type { Source } from '@/content/types';
import { getT } from '@/i18n/server';
import { cx } from '@/lib/format';

type Props = {
  sources: Source[];
  className?: string;
  /** dark: for deep navy grounds */
  tone?: 'light' | 'dark';
  /** Element for the "Sources" label; use 'p' inside lists that already have their own headings */
  labelAs?: 'h2' | 'h3' | 'p';
};

export function SourceList({ sources, className, tone = 'light', labelAs = 'h2' }: Props) {
  if (!sources.length) return null;
  const t = getT();
  const unique = sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i);
  const Label = labelAs;
  const dark = tone === 'dark';
  return (
    <div className={className}>
      <Label className={cx('font-sans text-body-sm font-semibold', dark ? 'text-white/90' : 'text-ink')}>
        {unique.length > 1 ? t.common.sources : t.common.source}
      </Label>
      <ul className="mt-2 space-y-1">
        {unique.map((s) => (
          <li key={s.url} className="text-body-sm">
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cx('inline-flex min-h-[32px] items-center', dark ? 'text-sky underline decoration-sky/40 underline-offset-4 hover:decoration-sky' : 'link')}
            >
              {s.label}
              <span className="sr-only"> ({t.common.externalLink})</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
