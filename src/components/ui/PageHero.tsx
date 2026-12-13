import { Breadcrumbs } from './Breadcrumbs';
import { RevealText } from '@/components/motion/RevealText';
import { GestureLine } from '@/components/motion/GestureLine';
import { SignalField } from '@/components/motion/SignalField';
import type { GestureName } from '@/components/motion/gestures';

type Props = {
  title: string;
  lead?: string;
  crumbs?: { href?: string; label: string }[];
  gesture?: GestureName;
  children?: React.ReactNode;
};

/**
 * Inner-page opening on a soft ice ground: a confident title, one lead sentence,
 * a small signal cluster and a gesture trace drawn once.
 */
export function PageHero({ title, lead, crumbs = [], gesture = 'sweep', children }: Props) {
  return (
    <section className="ground-ice relative isolate overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-16 md:pt-[calc(var(--header-h)+3.5rem)]">
      <SignalField variant="corner" tone="light" className="absolute -right-6 top-20 -z-10 hidden w-[min(44vw,600px)] md:block" delay={0.2} />
      <GestureLine
        name={gesture}
        className="pointer-events-none absolute -right-10 bottom-4 -z-10 w-[min(70vw,760px)] text-electric/35 md:bottom-0"
        strokeWidth={2}
        delay={0.4}
      />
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
