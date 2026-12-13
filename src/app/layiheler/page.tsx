import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Parallax } from '@/components/motion/Parallax';
import { RevealText } from '@/components/motion/RevealText';
import { getProjects } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { M } from '@/content/media';

export const metadata = pageMetadata({
  title: 'Layihələr',
  description: 'Doğma Jest Dili və Jestdili.az, II Mədəniyyət Festivalı: Karlara Dəstək İctimai Birliyinin layihələri və iştirak etdiyi təşəbbüslər.',
  path: '/layiheler',
});

const statusLabel = { 'davam edir': 'Davam edir', 'başa çatıb': 'Başa çatıb', 'iştirak': 'İştirak' } as const;

export default async function ProjectsPage() {
  const projects = await getProjects();
  const flagship = projects.find((p) => p.flagship)!;
  const others = projects.filter((p) => !p.flagship);

  return (
    <>
      <PageHero
        title="Layihələr"
        lead="Lüğətdən səhnəyə: eşitmə məhdudiyyətli insanların gündəlik ünsiyyətini və ictimai həyatda görünməsini dəyişən işlər."
        crumbs={[{ label: 'Layihələr' }]}
        gesture="flow"
      />

      <section aria-labelledby="flagship-p" className="pb-section">
        <div className="wrap">
          <article className="grid-12 gap-y-10 overflow-hidden rounded-xl ground-deep text-white">
            <div className="col-span-4 p-8 md:col-span-8 md:p-12 lg:col-span-6 lg:p-16">
              <div className="flex flex-wrap items-center gap-3 text-body-sm">
                <span className="rounded-pill bg-electric px-3 py-1 font-semibold text-ink">Əsas layihə</span>
                <span className="text-white/75">{flagship.period}</span>
                <span className="text-white/75">{statusLabel[flagship.projectStatus]}</span>
              </div>
              <h2 id="flagship-p" className="mt-8 text-h1 tracking-display text-white">{flagship.title}</h2>
              <p className="mt-4 font-display font-semibold text-h4 text-sky">{flagship.subtitle}</p>
              <p className="mt-6 max-w-[48ch] text-body text-white/85">{flagship.summary}</p>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-8">
                {flagship.facts.slice(0, 2).map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd><span className="block font-display font-semibold text-h2 leading-none">{f.value}</span><span className="mt-2 block text-body-sm text-white/75">{f.label}</span></dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href={`/layiheler/${flagship.slug}`} className="btn btn-light px-6">Layihənin hekayəsi <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
                <a href={flagship.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-6">Jestdili.az <ArrowUpRight size={18} aria-hidden /><span className="sr-only">(yeni pəncərədə açılır)</span></a>
              </div>
            </div>
            <div className="relative col-span-4 min-h-[320px] md:col-span-8 lg:col-span-6">
              <div className="absolute inset-0"><Parallax className="h-full" amount={30}>
                <Image src={M.festivalApplause.src} alt={M.festivalApplause.alt} fill sizes="(min-width: 1080px) 50vw, 100vw" className="object-cover" style={{ objectPosition: '50% 40%' }} />
              </Parallax></div>
              <p className="absolute bottom-4 left-4 rounded-pill bg-ink/70 px-3 py-1 text-body-sm text-white">Foto: {M.festivalApplause.context}</p>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="participation" className="section border-t border-line">
        <div className="wrap">
          <RevealText as="h2" id="participation" text="İştirak etdiyimiz təşəbbüslər" className="max-w-[18ch] text-h2 tracking-display" />
          <ul className="mt-12 space-y-16">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/layiheler/${p.slug}`} className="group grid-12 items-center gap-y-6">
                  <span className="img-zoom relative col-span-4 block aspect-[16/10] overflow-hidden rounded-lg bg-ice md:col-span-4 lg:col-span-6">
                    <Image src={p.cover.src} alt="" fill sizes="(min-width: 1080px) 45vw, 100vw" className="object-cover" style={{ objectPosition: p.cover.focus }} />
                  </span>
                  <span className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
                    <span className="flex flex-wrap gap-3 text-body-sm text-ink-mute">
                      <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{statusLabel[p.projectStatus]}</span>
                      <span>{p.period}</span>
                    </span>
                    <span className="mt-4 block font-display font-semibold text-h2 tracking-display"><span className="draw-line pb-1">{p.title}</span></span>
                    <span className="mt-4 block text-body text-ink-soft">{p.summary}</span>
                    <span className="mt-4 block text-body-sm text-ink-mute">Rolumuz: {p.role}</span>
                    <span className="mt-6 inline-flex items-center gap-2 text-body-sm font-semibold text-ocean">Ətraflı <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="propose" className="section bg-ice">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 id="propose" className="max-w-[18ch] text-h2 tracking-display">Birgə layihə ideyanız var?</h2>
            <p className="mt-4 max-w-[48ch] text-body text-ink-soft">Jestdili.az “Nar”, ADA Universiteti və Regional İnkişaf İB ilə tərəfdaşlıqda böyüdü. Növbəti layihə sizinlə ola bilər.</p>
          </div>
          <Link href="/qosul?forma=terefdas" className="btn btn-primary px-7">Tərəfdaşlıq təklif edin <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
        </div>
      </section>
    </>
  );
}
