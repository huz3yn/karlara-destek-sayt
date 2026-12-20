import type { Metadata } from 'next';
import Image from 'next/image';
import { ScrollRow } from '@/components/people/ScrollRow';
import { CenterRow } from '@/components/people/CenterRow';
import { getTeam } from '@/lib/content';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

/**
 * DESIGN SAMPLE (2026-12-18), not part of the site: leadership card designs for the client to choose.
 * The user chose a carousel (2026-12-18): the same snap row with arrows (ScrollRow) holds six card designs;
 * each shows 8 people (2 real + 6 "Ad Soyad" placeholders) because the board may grow past 10. Not linked, not indexed;
 * delete once a design is chosen. Heydər Rəhimli: AZƏRTAC interview photo supplied by the user.
 */
export const metadata: Metadata = { title: 'Nümunə: rəhbərlik kartları', robots: { index: false, follow: false } };

type P = { name: string; role: string; area: string; photo?: string };
const photos: Record<string, string> = { 'Heydər Rəhimli': '/media/rehberlik/heyder-rehimli-azertac.jpg' };
const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

function Photo({ p, className, sizes }: { p: P; className: string; sizes: string }) {
  return (
    <span className={`kd-person-photo block overflow-hidden ${/\babsolute\b/.test(className) ? '' : 'relative'} ${className}`}>
      {p.photo ? (
        <Image src={p.photo} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: '50% 28%' }} />
      ) : (
        <span aria-hidden className="absolute inset-0 grid place-items-center font-display font-bold text-white">{initials(p.name)}</span>
      )}
    </span>
  );
}

function Label({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="kd-sample-label inline-flex items-center gap-3 rounded-pill bg-navy py-2 pl-2 pr-5 text-body font-semibold text-white">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-display text-navy">{n}</span>
      {children}
    </p>
  );
}

export default async function Sample({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const team = (await getTeam(locale)).map<P>((m) => ({ name: m.name, role: m.role, area: m.note ?? '', photo: photos[m.name] }));
  const people: P[] = [...team, ...Array.from({ length: 6 }, () => ({ name: 'Ad Soyad', role: 'İdarə heyətinin üzvü', area: 'İş sahəsi' }))];
  const grid = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-4';

  const row = (n: number, title: string, cards: React.ReactNode, opts: { width?: string; className?: string } = {}) => (
    <section id={`v${n}`} className="space-y-8">
      <Label n={n}>{title}</Label>
      <ScrollRow prev={t.common.previous} next={t.common.next} className={opts.className}>
        {cards}
      </ScrollRow>
    </section>
  );
  const item = (w = 'w-[16.5rem] sm:w-[18rem]') => `${w} shrink-0 snap-start`;

  return (
    <div className="pb-24 pt-[calc(var(--header-h)+2.5rem)]">
      <div className="wrap space-y-24">
        {row(1, 'Karusel: şüşə lövhə', people.map((p, i) => (
          <li key={i} className={item()}>
            <div tabIndex={0} className="kd-person-reveal kd-photo relative block aspect-[4/5] overflow-hidden rounded-xl outline-none">
              <Photo p={p} className="kd-person-zoom absolute inset-0 text-[2.5rem]" sizes="288px" />
              <div className="kd-person-plate absolute inset-x-3 bottom-3 rounded-lg p-4">
                <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
                <p className="mt-0.5 text-body-sm font-semibold text-ocean">{p.role}</p>
                {p.area && <p className="kd-person-more text-body-sm text-ink-soft">{p.area}</p>}
              </div>
            </div>
          </li>
        )))}

        {row(2, 'Karusel: göy örtük', people.map((p, i) => (
          <li key={i} className={item()}>
            <div tabIndex={0} className="kd-person-cover kd-photo relative block aspect-[4/5] overflow-hidden rounded-xl outline-none">
              <Photo p={p} className="kd-person-zoom absolute inset-0 text-[2.5rem]" sizes="288px" />
              <div className="kd-person-cover__shade absolute inset-0 flex flex-col justify-end p-6 text-white">
                <h3 className="font-display text-h3 font-semibold !text-white">{p.name}</h3>
                <p className="mt-1 font-semibold text-sky">{p.role}</p>
                {p.area && <p className="kd-person-cover__more mt-3 border-t border-white/25 pt-3 text-body-sm text-white/85">{p.area}</p>}
              </div>
            </div>
          </li>
        )))}

        {row(3, 'Karusel: kartdan çıxan foto', people.map((p, i) => (
          <li key={i} className={item()}>
            <div tabIndex={0} className="kd-person-pop kd-panel relative h-full rounded-xl px-6 pb-7 pt-24 text-center outline-none">
              <Photo p={p} className="kd-person-pop__photo kd-person-ring absolute left-1/2 top-0 z-[3] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full text-[1.75rem]" sizes="128px" />
              <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
              <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
              {p.area && <p className="kd-chip mt-3 inline-flex rounded-pill bg-ice px-3 py-1 text-[0.8125rem] font-medium text-navy">{p.area}</p>}
            </div>
          </li>
        )), { className: 'pt-20' })}

        {row(4, 'Karusel: tünd kart, kursorun ardınca işıq', people.map((p, i) => (
          <li key={i} className={item()}>
            <div className="kd-tile kd-person-dark flex h-full flex-col items-center rounded-xl px-6 pb-7 pt-8 text-center">
              <Photo p={p} className="h-28 w-28 rounded-full text-[1.75rem] ring-2 ring-sky/60 ring-offset-4 ring-offset-navy-950" sizes="112px" />
              <h3 className="mt-6 font-display text-h4 font-semibold !text-white">{p.name}</h3>
              <p className="mt-1 text-body-sm font-semibold text-sky">{p.role}</p>
              {p.area && <p className="mt-2 text-body-sm text-white/70">{p.area}</p>}
            </div>
          </li>
        )), { className: 'pt-2' })}

        {row(5, 'Karusel: diqqət mərkəzi', people.map((p, i) => (
          <li key={i} tabIndex={0} className={`kd-person-spot__item kd-panel overflow-hidden rounded-xl outline-none ${item()}`}>
            <Photo p={p} className="aspect-[4/5] text-[2.5rem]" sizes="288px" />
            <div className="p-5">
              <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
              <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
              {p.area && <p className="mt-1 text-body-sm text-ink-mute">{p.area}</p>}
            </div>
          </li>
        )), { className: 'kd-person-spot pt-2' })}

        {row(6, 'Karusel: dəyirmi fotolar', people.map((p, i) => (
          <li key={i} tabIndex={0} className={`kd-person-dot relative pb-12 text-center outline-none ${item('w-[12rem] sm:w-[13rem]')}`}>
            <Photo p={p} className="kd-person-dot__photo kd-person-ring mx-auto h-36 w-36 rounded-full text-[2rem]" sizes="144px" />
            <h3 className="mt-5 font-display text-h4 font-semibold text-navy">{p.name}</h3>
            <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
            {p.area && <p className="kd-person-dot__tip kd-person-plate rounded-lg px-4 py-2 text-body-sm text-navy">{p.area}</p>}
          </li>
        )), { className: 'pt-3' })}

        <section id="v7" className="space-y-8">
          <Label n={7}>Karusel: mərkəzdəki kart önə çıxır</Label>
          <CenterRow prev={t.common.previous} next={t.common.next}>
            {people.map((p, i) => (
              <li key={i} className="kd-center-item w-[16rem] shrink-0 snap-center sm:w-[19rem]">
                <div className="kd-panel overflow-hidden rounded-xl">
                  <Photo p={p} className="aspect-[4/5] text-[2.5rem]" sizes="304px" />
                  <div className="p-5 text-center">
                    <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
                    <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
                    {p.area && <p className="mt-1 text-body-sm text-ink-mute">{p.area}</p>}
                  </div>
                </div>
              </li>
            ))}
          </CenterRow>
        </section>

        {row(8, 'Karusel: geniş kart, foto solda', people.map((p, i) => (
          <li key={i} className={item('w-[19rem] sm:w-[27rem]')}>
            <div tabIndex={0} className="kd-person-split kd-panel flex h-full overflow-hidden rounded-xl outline-none">
              <span className="relative block w-[42%] shrink-0 overflow-hidden">
                <Photo p={p} className="kd-person-zoom absolute inset-0 text-[2rem]" sizes="200px" />
              </span>
              <div className="flex min-h-[14rem] flex-col justify-center p-5 sm:p-6">
                <span aria-hidden className="kd-person-bar mb-4 block h-1 w-14 rounded-pill" />
                <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
                <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
                {p.area && <p className="mt-2 text-body-sm text-ink-soft">{p.area}</p>}
              </div>
            </div>
          </li>
        )), { className: 'pt-2' })}

        {row(9, 'Karusel: kursora əyilən foto', people.map((p, i) => (
          <li key={i} className={item()}>
            <div className="kd-tile kd-person-tilt overflow-hidden rounded-xl">
              <Photo p={p} className="aspect-[4/5] text-[2.5rem]" sizes="288px" />
            </div>
            <div className="px-1 pt-4">
              <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
              <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
              {p.area && <p className="mt-1 text-body-sm text-ink-mute">{p.area}</p>}
            </div>
          </li>
        )), { className: 'pt-3' })}

        {/* 12 people here: two rows only start to scroll past eight */}
        {row(10, 'Karusel: iki sıra, çox üzv üçün', [...people, ...people.slice(2, 6)].map((p, i) => (
          <li key={i} className="snap-start">
            <div tabIndex={0} className="kd-person-mini kd-panel flex h-full items-center gap-4 rounded-xl p-4 outline-none">
              <Photo p={p} className="kd-person-mini__photo h-16 w-16 shrink-0 rounded-full text-lg" sizes="64px" />
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-navy">{p.name}</h3>
                <p className="text-body-sm font-semibold text-ocean">{p.role}</p>
                {p.area && <p className="text-body-sm text-ink-mute">{p.area}</p>}
              </div>
            </div>
          </li>
        )), { className: '!grid grid-flow-col grid-rows-2 auto-cols-[16.5rem] sm:auto-cols-[19rem] pt-2' })}
      </div>
    </div>
  );
}
