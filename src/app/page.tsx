import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { MissionStatement } from '@/components/home/MissionStatement';
import { ActivitiesIndex } from '@/components/home/ActivitiesIndex';
import { FlagshipStory } from '@/components/home/FlagshipStory';
import { StageGallery } from '@/components/home/StageGallery';
import { JoinBand } from '@/components/home/JoinBand';
import { NewsCard } from '@/components/ui/NewsCard';
import { RevealText } from '@/components/motion/RevealText';
import { getActivities, getFlagshipProject, getNews, getProject } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';

export const metadata = pageMetadata({
  title: 'Eşitmə məhdudiyyətli insanlar üçün bərabər imkanlar',
  description: `${site.legalName}: ${site.mission.toLowerCase()}. İşarət dili, təlim, sosial layihələr, maarifləndirmə və Jestdili.az lüğəti.`,
  path: '/',
});

export default async function HomePage() {
  const [activities, flagship, festival, latest] = await Promise.all([
    getActivities(),
    getFlagshipProject(),
    getProject('ii-medeniyyet-festivali'),
    getNews({ limit: 3 }),
  ]);
  const [lead, ...rest] = latest;

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: site.legalName,
    alternateName: [site.name, site.englishName],
    description: site.mission,
    url: site.url,
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Hero />
      <MissionStatement />

      <section aria-labelledby="activities-title" className="section pt-0">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealText as="h2" id="activities-title" text="Dörd istiqamətdə işləyirik" className="max-w-[14ch] text-h2 tracking-display" />
            <Link href="/fealiyyetimiz" className="btn btn-secondary self-start px-6 md:self-auto">
              Bütün fəaliyyətlər
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
          </div>
          <div className="mt-14">
            <ActivitiesIndex activities={activities} />
          </div>
        </div>
      </section>

      <FlagshipStory project={flagship} />

      {festival && (
        <StageGallery
          images={festival.gallery}
          title="Səhnə hamı üçündür"
          text="Eşitmə Məhdudiyyətli Şəxslərin II Mədəniyyət Festivalı, 4 iyun 2026. 100-ə yaxın uşaq və gənc musiqi, rəqs və səhnə sənətində çıxış etdi."
          href="/xeberler/ii-medeniyyet-festivalindan-goruntuler"
        />
      )}

      <section aria-labelledby="news-title" className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <RevealText as="h2" id="news-title" text="Son xəbərlər" className="text-h2 tracking-display" />
            <Link href="/xeberler" className="btn btn-secondary self-start px-6 md:self-auto">
              Bütün xəbərlər
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-12">
            {lead && (
              <div className="lg:col-span-7">
                <NewsCard item={lead} size="lg" />
              </div>
            )}
            <div className="grid gap-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {rest.map((n) => (
                <NewsCard key={n.slug} item={n} size="sm" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <JoinBand />
    </>
  );
}
