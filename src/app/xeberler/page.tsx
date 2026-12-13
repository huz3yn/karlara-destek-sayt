import Link from 'next/link';
import { CalendarDays, MapPin } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { NewsCard } from '@/components/ui/NewsCard';
import { NewsExplorer } from '@/components/news/NewsExplorer';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { getEvents, getNews, getNewsCategories } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Xəbərlər və tədbirlər',
  description: 'Karlara Dəstək İctimai Birliyinin layihələri, tədbirləri, media çıxışları və Jestdili.az yenilikləri.',
  path: '/xeberler',
});

export default async function NewsPage() {
  const [all, events] = await Promise.all([getNews(), getEvents()]);
  const featured = all.filter((n) => n.featured).slice(0, 2);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.date >= today);
  const past = events.filter((e) => e.date < today);

  return (
    <>
      <PageHero
        title="Xəbərlər"
        lead="Layihələrimiz, səhnədəki və ekrandakı çıxışlarımız, Jestdili.az-ın inkişafı. 2019-cu ildən bu günə."
        crumbs={[{ label: 'Xəbərlər' }]}
        gesture="greet"
      />

      <section aria-labelledby="featured-title" className="pb-section">
        <div className="wrap">
          <h2 id="featured-title" className="sr-only">Seçilmiş xəbərlər</h2>
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {featured.map((n) => (
              <NewsCard key={n.slug} item={n} size="lg" />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-title" className="section border-t border-line">
        <div className="wrap">
          <h2 id="archive-title" className="text-h2 tracking-display">Arxiv</h2>
          <div className="mt-10">
            <NewsExplorer items={all} categories={getNewsCategories()} />
          </div>
        </div>
      </section>

      <section aria-labelledby="events-title" className="section bg-ice">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="events-title" className="text-h2 tracking-display">Tədbirlər</h2>
            <p className="mt-5 max-w-[40ch] text-body text-ink-soft">Birliyin təşkil etdiyi və iştirak etdiyi tədbirlər.</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <h3 className="font-sans text-body-sm font-semibold text-ink">Yaxın tədbirlər</h3>
            {upcoming.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-line-strong bg-surface p-6">
                <p className="text-body text-ink">Hazırda elan olunmuş yeni tədbir yoxdur.</p>
                <p className="mt-2 text-body-sm text-ink-soft">Yeni tədbirlər ilk olaraq Instagram səhifəmizdə elan olunur.</p>
                <a href="https://www.instagram.com/karlaradestek.az/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-5 px-5">
                  <InstagramIcon size={18} /> Instagram-da izləyin
                  <span className="sr-only">(yeni pəncərədə açılır)</span>
                </a>
              </div>
            ) : null}

            <h3 className="mt-12 font-sans text-body-sm font-semibold text-ink">Keçirilmiş tədbirlər</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {[...upcoming, ...past].map((e) => (
                <li key={e.slug} className="grid gap-4 py-7 md:grid-cols-[10rem_1fr]">
                  <p className="font-display font-semibold text-h3 text-ocean">
                    <time dateTime={e.date}>{formatDate(e.date)}</time>
                  </p>
                  <div>
                    <h4 className="font-display font-semibold text-h4">{e.title}</h4>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-body-sm text-ink-mute">
                      <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden /> {e.place}</span>
                      <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} aria-hidden /> Təşkilatçı: {e.organizer}</span>
                    </p>
                    <p className="mt-3 max-w-[60ch] text-body-sm text-ink-soft">{e.text}</p>
                    {e.newsSlug && (
                      <Link href={`/xeberler/${e.newsSlug}`} className="link mt-3 inline-flex min-h-[40px] items-center text-body-sm font-semibold">
                        Fotoreportaja baxın
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
