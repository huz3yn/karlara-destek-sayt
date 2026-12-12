import type { Source } from '@/content/types';
import { t } from '@/i18n/az';

export function SourceList({ sources, className }: { sources: Source[]; className?: string }) {
  if (!sources.length) return null;
  const unique = sources.filter((s, i) => sources.findIndex((x) => x.url === s.url) === i);
  return (
    <div className={className}>
      <h2 className="font-sans text-body-sm font-semibold text-ink">{unique.length > 1 ? t.common.sources : t.common.source}</h2>
      <ul className="mt-2 space-y-1">
        {unique.map((s) => (
          <li key={s.url} className="text-body-sm">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[32px] items-center">
              {s.label}
              <span className="sr-only"> ({t.common.externalLink})</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
