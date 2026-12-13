import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { Project } from '@/content/types';
import { Timeline } from './Timeline';
import { RevealText } from '@/components/motion/RevealText';
import { GestureLine } from '@/components/motion/GestureLine';
import { SignalField } from '@/components/motion/SignalField';

/** Sticky editorial story: the project stays pinned on the left while its history scrolls on the right. */
export function FlagshipStory({ project }: { project: Project }) {
  return (
    <section aria-labelledby="flagship-title" className="ground-deep relative isolate overflow-hidden">
      <SignalField variant="corner" className="absolute -right-10 bottom-10 -z-10 w-[min(50vw,640px)] opacity-60" />
      <GestureLine name="greet" scrub className="pointer-events-none absolute -left-20 top-10 w-[900px] max-w-none text-sky/[0.12]" strokeWidth={1.5} tip={false} />
      <div className="wrap section relative">
        <div className="grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <p className="eyebrow on-dark">Əsas layihəmiz</p>
              <RevealText as="h2" id="flagship-title" text={project.title} className="mt-6 text-h1 tracking-display text-white" />
              <p className="mt-6 font-display font-semibold text-h4 text-sky">{project.subtitle}</p>
              <p className="mt-6 max-w-[46ch] text-body text-white/80">{project.summary}</p>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8">
                {project.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block font-display font-semibold text-[clamp(2.25rem,1.5rem+2vw,3.25rem)] leading-none text-white">{f.value}</span>
                      <span className="mt-2 block text-body-sm text-sky">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href={`/layiheler/${project.slug}`} className="btn btn-light px-6">
                  Layihənin hekayəsi
                  <ArrowRight size={18} aria-hidden className="btn-icon" />
                </Link>
                {project.externalUrl && (
                  <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-6">
                    Jestdili.az-a keçin
                    <ArrowUpRight size={18} aria-hidden />
                    <span className="sr-only">(yeni pəncərədə açılır)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:pt-24">
            <Timeline items={project.milestones} />
          </div>
        </div>
      </div>
    </section>
  );
}
