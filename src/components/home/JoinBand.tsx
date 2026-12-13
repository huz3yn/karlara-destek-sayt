import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SignalField } from '@/components/motion/SignalField';
import { RevealText } from '@/components/motion/RevealText';
import { site } from '@/content/site';

const paths = [
  { href: '/qosul?forma=konullu', title: 'Könüllü olun', text: 'Vaxtınızı və bacarığınızı Birliyin işinə qatın.' },
  { href: '/qosul?forma=terefdas', title: 'Tərəfdaş olun', text: 'Şirkət və ya təşkilat olaraq layihələrə dəstək verin.' },
  { href: '/qosul?forma=istirak', title: 'Fəaliyyətlərə qoşulun', text: 'Təlim və tədbirlər barədə ilk xəbər tutanlardan olun.' },
];

/** Closing invitation: three ways in, joined on one signal line like nodes of the same network. */
export function JoinBand() {
  return (
    <section aria-labelledby="join-title" className="ground-ice relative isolate overflow-hidden">
      <SignalField variant="band" tone="light" className="absolute inset-x-0 top-6 -z-10 h-48 opacity-70" />
      <div className="wrap section relative">
        <p className="eyebrow">Bizə qoşulun</p>
        <RevealText as="h2" id="join-title" text={site.socialLine} className="mt-6 max-w-[18ch] text-mega font-extrabold tracking-display text-navy" />

        <ol className="relative mt-16 grid gap-5 md:grid-cols-3 md:gap-6">
          {/* The line that ties the three ways together */}
          <span aria-hidden className="absolute left-6 right-6 top-[30px] hidden h-[2px] rounded-pill bg-signal opacity-60 md:block" />
          {paths.map((p) => (
            <li key={p.href} className="relative">
              <Link
                href={p.href}
                className="group flex h-full min-h-[200px] flex-col gap-6 rounded-lg border border-line bg-surface p-7 shadow-[0_1px_0_rgb(var(--c-line))] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-ocean/40 hover:shadow-lift"
              >
                <span aria-hidden className="relative grid h-[18px] w-[18px] place-items-center rounded-full bg-ocean ring-4 ring-ice transition-transform duration-500 group-hover:scale-125">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-h3 font-bold tracking-tightish text-navy">{p.title}</span>
                  <ArrowUpRight size={22} aria-hidden className="mt-1 shrink-0 text-ocean transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
                <span className="mt-auto text-body-sm text-ink-soft">{p.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
