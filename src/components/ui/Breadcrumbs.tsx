import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Səhifə yolu" className="text-body-sm">
      <ol className="flex flex-wrap items-center gap-1 text-ink-mute">
        <li><Link href="/" className="inline-flex min-h-[32px] items-center hover:text-petrol">Ana səhifə</Link></li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            <ChevronRight size={14} aria-hidden />
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-[32px] items-center hover:text-petrol">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink-soft">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
