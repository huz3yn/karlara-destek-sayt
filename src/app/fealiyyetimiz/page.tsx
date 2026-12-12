import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { ActivitiesIndex } from '@/components/home/ActivitiesIndex';
import { RevealText } from '@/components/motion/RevealText';
import { Reveal } from '@/components/motion/Reveal';
import { getActivities } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMetadata({
  title: 'Fəaliyyətimiz',
  description: 'İşarət dili, təlim, sosial layihələr və maarifləndirmə: Karlara Dəstək İctimai Birliyinin dörd fəaliyyət istiqaməti.',
  path: '/fealiyyetimiz',
});

const audiences = [
  { title: 'Eşitmə məhdudiyyətli insanlar', text: 'Öz dilində məlumat almaq, öyrənmək və ictimai həyatda iştirak etmək üçün.' },
  { title: 'Ailələr və yaxınlar', text: 'Uşağı, valideyni və ya dostu ilə işarət dilində danışmağı öyrənmək istəyənlər.' },
  { title: 'Peşəkarlar', text: 'Surdotərcüməçilər, müəllimlər, surdoloq və loqopedlər üçün etibarlı lüğət.' },
  { title: 'Təşkilatlar', text: 'Xidmətini, tədbirini və ya kollektivini daha əlçatan etmək istəyən qurumlar.' },
];

export default async function ActivitiesPage() {
  const activities = await getActivities();
  return (
    <>
      <PageHero
        title="Fəaliyyətimiz"
        lead={`${site.mission}. Bunu dörd istiqamətdə edirik; hər biri ayrıca səhifədə ətraflı izah olunur.`}
        crumbs={[{ label: 'Fəaliyyətimiz' }]}
        gesture="converse"
      />
      <section aria-label="Fəaliyyət istiqamətləri" className="pb-section">
        <div className="wrap">
          <ActivitiesIndex activities={activities} headingLevel={2} />
        </div>
      </section>

      <section aria-labelledby="audience-title" className="section bg-petrol-900 text-white">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <RevealText as="h2" id="audience-title" text="Kimlər üçün işləyirik" className="text-h2 tracking-display text-white" />
            <p className="mt-6 max-w-[42ch] text-body text-aqua">Ünsiyyət iki tərəflidir. Ona görə də işimiz həm eşitmə məhdudiyyətli insanlara, həm də onların ətrafındakılara yönəlib.</p>
          </div>
          <ul className="col-span-4 grid gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-2 md:col-span-8 lg:col-span-7">
            {audiences.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.08} className="bg-petrol-900 p-7">
                <h3 className="font-display text-h4 text-white">{a.title}</h3>
                <p className="mt-3 text-body-sm text-aqua">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="next-title" className="section">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="next-title" className="max-w-[18ch] text-h2 tracking-display">Fəaliyyətlərimizdən birinə qoşulmaq istəyirsiniz?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/qosul?forma=istirak" className="btn btn-primary px-7">Marağınızı bildirin <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
            <Link href="/elaqe" className="btn btn-secondary px-7">Sual verin</Link>
          </div>
        </div>
      </section>
    </>
  );
}
