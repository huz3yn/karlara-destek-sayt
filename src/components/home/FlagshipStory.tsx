import Link from '@/i18n/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { Project } from '@/content/types';
import type { getJestdiliLinks } from '@/lib/content';
import { JestdiliPreview } from './JestdiliPreview';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';
import { StableT } from '@/components/ui/StableT';
import { getT } from '@/i18n/server';

/**
 * First-impression teaser for the flagship project: what it is, two headline numbers, two ways in.
 * Right column: a small window onto the dictionary (real links into jestdili.az) above the numbers.
 * Phones read top to bottom: text, window, numbers, then the buttons (see it first, then go). On wide screens the
 * buttons stay under the text: the grid places them in the left column's second row.
 * The full history (Timeline) and all facts live on /layiheler/[slug].
 */
export function FlagshipStory({ project, links }: { project: Project; links: Awaited<ReturnType<typeof getJestdiliLinks>> }) {
  const t = getT();
  const facts = project.facts.slice(0, 2);
  return (
    <section aria-labelledby="flagship-title" className="ground-deep relative isolate overflow-hidden">
      <PrintField variant="corner" className="absolute inset-0 -z-10 opacity-60" />
      <div className="wrap section relative">
        <div className="grid-12 gap-y-12 lg:gap-y-0">
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:row-start-1 lg:self-end">
            <p className="eyebrow on-dark">{t.home.flagshipEyebrow}</p>
            <RevealText as="h2" id="flagship-title" text={project.title} className="mt-6 text-h1 tracking-display text-white" />
            <p className="mt-6 font-display font-semibold text-h4 text-sky">{project.subtitle}</p>
            <p className="mt-6 max-w-[46ch] text-body text-white/80">{project.summary}</p>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
          <JestdiliPreview links={links} />
          <dl className="mt-10 grid grid-cols-2 gap-x-8 border-t border-white/15 pt-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display font-semibold text-[clamp(2.5rem,1.8rem+2.4vw,4rem)] leading-none text-white">{f.value}</span>
                  <span className="mt-3 block max-w-[18ch] text-[clamp(1.125rem,0.95rem+0.6vw,1.5rem)] font-medium leading-snug text-sky">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start lg:pt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`/layiheler/${project.slug}`} className="btn btn-light px-6">
                <StableT k="home.projectStory" />
                <ArrowRight size={18} aria-hidden className="btn-icon" />
              </Link>
              {project.externalUrl && (
                <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-6">
                  <StableT k="home.goJestdili" />
                  <ArrowUpRight size={18} aria-hidden />
                  <span className="sr-only">{t.common.newWindow}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
