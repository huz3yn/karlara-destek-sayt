import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { GestureLine } from '@/components/motion/GestureLine';
import { RevealText } from '@/components/motion/RevealText';
import { Reveal } from '@/components/motion/Reveal';
import { AlphabetExplorer } from '@/components/sign/AlphabetExplorer';
import { aboutSignLanguage, jestdiliLinks, signLanguageFaq, videos } from '@/content/sign-language';
import { getFlagshipProject } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';
import { M } from '@/content/media';
import type { GestureName } from '@/components/motion/gestures';

export const metadata = pageMetadata({
  title: 'İşarət dili',
  description: 'Azərbaycan İşarət Dili haqqında əsas məlumat, barmaq əlifbası və Birliyin yaratdığı pulsuz onlayn lüğət Jestdili.az.',
  path: '/isaret-dili',
});

const partGestures: GestureName[] = ['converse', 'flow', 'greet'];
const ext = <span className="sr-only">(yeni pəncərədə açılır)</span>;

export default async function SignLanguagePage() {
  const flagship = await getFlagshipProject();

  return (
    <>
      <PageHero title="İşarət dili" lead={aboutSignLanguage.lead} crumbs={[{ label: 'İşarət dili' }]} gesture="converse">
        <p className="mt-6 max-w-[60ch] text-body-sm text-ink-mute">
          Bu səhifədəki xətt animasiyaları dekorativdir və real işarələri göstərmir. Hər işarəni Jestdili.az-ın video lüğətində görə bilərsiniz.
        </p>
      </PageHero>

      <section aria-labelledby="parts" className="section border-t border-line">
        <div className="wrap">
          <h2 id="parts" className="sr-only">İşarət dili necə işləyir</h2>
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {aboutSignLanguage.parts.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08}>
                  <div className="aspect-[2/1] rounded-lg bg-ice p-4">
                    <GestureLine name={partGestures[i]} className="h-full w-full text-ocean" strokeWidth={3} />
                  </div>
                  <h3 className="mt-6 text-h3 tracking-display">{p.title}</h3>
                  <p className="mt-3 text-body text-ink-soft">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Jestdili.az resource panel, in the platform's own navy */}
      <section aria-labelledby="jd" className="ground-deep text-white">
        <div className="wrap section grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="text-body-sm font-semibold text-electric">Birliyin layihəsi</p>
            <RevealText as="h2" id="jd" text="Jestdili.az: pulsuz onlayn lüğət" className="mt-4 text-h1 tracking-display text-white" />
            <p className="mt-6 max-w-[50ch] text-lead text-white/85">
              Azərbaycan işarət dilinin ilk onlayn video lüğəti. Sözü axtarın, kateqoriyaya baxın, Azərbaycan və beynəlxalq işarələri müqayisə edin.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
              {flagship?.facts.slice(0, 3).map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd><span className="block font-display font-semibold text-h2 leading-none">{f.value}</span><span className="mt-2 block text-body-sm text-white/75">{f.label}</span></dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={jestdiliLinks.dictionary} target="_blank" rel="noopener noreferrer" className="btn btn-light px-6">Lüğəti açın <ArrowUpRight size={18} aria-hidden />{ext}</a>
              <a href={jestdiliLinks.compare} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-6">Müqayisə bölməsi <ArrowUpRight size={18} aria-hidden />{ext}</a>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <h3 className="font-sans text-body font-semibold text-white">Kateqoriyalardan başlayın</h3>
            <ul className="mt-4 divide-y divide-white/15 border-y border-white/15">
              {jestdiliLinks.categories.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-body hover:text-electric">
                    {c.label}
                    <ArrowUpRight size={18} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    {ext}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-body-sm text-white/70">Kateqoriyalar Jestdili.az-dan götürülüb. Bu sayt lüğətin məlumatlarını saxlamır, sizi birbaşa platformaya aparır.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="alpha" className="section">
        <div className="wrap">
          <RevealText as="h2" id="alpha" text="Barmaq əlifbası" className="text-h2 tracking-display" />
          <p className="mt-4 max-w-[56ch] text-body text-ink-soft">
            Daktilologiyada hər hərfin öz barmaq işarəsi var. Adlar və xüsusi terminlər çox vaxt hərf-hərf göstərilir.
          </p>
          <div className="mt-12"><AlphabetExplorer /></div>
        </div>
      </section>

      <section aria-labelledby="rights" className="section bg-ice">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="rights" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">Hüquq və tanınma</h2>
          <ul className="col-span-4 space-y-10 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {aboutSignLanguage.rights.map((r) => (
              <li key={r.text} className="border-l-2 border-ocean pl-6">
                <p className="font-display font-semibold text-h4 leading-snug">{r.text}</p>
                <a href={r.source.url} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-[32px] items-center text-body-sm text-ink-soft">
                  Mənbə: {r.source.label}{ext}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="videos" className="section">
        <div className="wrap">
          <h2 id="videos" className="text-h2 tracking-display">Videolar</h2>
          <p className="mt-4 max-w-[56ch] text-body text-ink-soft">Birliyin Instagram səhifəsində dərc olunmuş videolar. Hər birinin qısa yazılı xülasəsi var.</p>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {videos.map((v, i) => {
              const cover = [M.jestdiliNar, M.itvInterview, M.dostTv][i];
              return (
                <li key={v.href} className="group relative flex flex-col">
                  <div className="img-zoom relative aspect-video overflow-hidden rounded-lg bg-ice">
                    <Image src={cover.src} alt="" fill sizes="(min-width: 820px) 30vw, 100vw" className="object-cover" />
                    <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-pill bg-cloud text-ocean" aria-hidden><Play size={18} fill="currentColor" /></span>
                  </div>
                  <p className="mt-5 text-body-sm text-ink-mute"><time dateTime={v.date}>{formatDate(v.date)}</time></p>
                  <h3 className="mt-2 text-h4">
                    <a href={v.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                      <span className="draw-line pb-0.5">{v.title}</span>
                      <span className="sr-only"> (Instagram-da videonu açır, yeni pəncərədə)</span>
                    </a>
                  </h3>
                  <p className="mt-3 text-body-sm text-ink-soft">{v.summary}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq" className="section border-t border-line">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="faq" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">Tez-tez verilən suallar</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6"><Accordion items={signLanguageFaq} /></div>
        </div>
      </section>
    </>
  );
}
