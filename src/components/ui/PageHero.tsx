import { Breadcrumbs } from './Breadcrumbs';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';

type Props = {
  title: string;
  lead?: string;
  crumbs?: { href?: string; label: string }[];
  children?: React.ReactNode;
};

/**
 * Inner-page opening on a soft ice ground: a confident title, one lead sentence,
 * over a quiet fingerprint field.
 */
export function PageHero({ title, lead, crumbs = [], children }: Props) {
  return (
    <section className="ground-ice relative isolate overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-16 md:pt-[calc(var(--header-h)+3.5rem)]">
      <PrintField variant="corner" tone="light" className="absolute inset-0 -z-10" delay={0.2} />
      <div className="wrap relative">
        {crumbs.length > 0 && <Breadcrumbs items={crumbs} />}
        <RevealText as="h1" text={title} immediate className="mt-8 max-w-[18ch] text-h1 tracking-display text-navy" />
        {lead && <p className="mt-8 max-w-[54ch] text-lead text-ink-soft">{lead}</p>}
        {children}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
    </section>
  );
}
