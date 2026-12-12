import { Breadcrumbs } from './Breadcrumbs';
import { RevealText } from '@/components/motion/RevealText';
import { GestureLine } from '@/components/motion/GestureLine';
import type { GestureName } from '@/components/motion/gestures';

type Props = {
  title: string;
  lead?: string;
  crumbs?: { href?: string; label: string }[];
  gesture?: GestureName;
  children?: React.ReactNode;
};

/** Inner-page opening: oversized title, one lead sentence, a gesture trace drawn once. */
export function PageHero({ title, lead, crumbs = [], gesture = 'sweep', children }: Props) {
  return (
    <section className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]">
      <GestureLine
        name={gesture}
        className="pointer-events-none absolute -right-10 top-24 w-[min(56vw,720px)] text-aqua md:top-16"
        strokeWidth={2.5}
        delay={0.3}
      />
      <div className="wrap relative">
        {crumbs.length > 0 && <Breadcrumbs items={crumbs} />}
        <RevealText as="h1" text={title} immediate className="mt-8 max-w-[14ch] text-h1 tracking-display" />
        {lead && <p className="mt-8 max-w-[52ch] text-lead text-ink-soft">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
