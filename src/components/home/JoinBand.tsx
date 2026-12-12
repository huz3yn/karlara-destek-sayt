import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GestureLine } from '@/components/motion/GestureLine';
import { RevealText } from '@/components/motion/RevealText';
import { site } from '@/content/site';

const paths = [
  { href: '/qosul?forma=konullu', title: 'Könüllü olun', text: 'Vaxtınızı və bacarığınızı Birliyin işinə qatın.' },
  { href: '/qosul?forma=terefdas', title: 'Tərəfdaş olun', text: 'Şirkət və ya təşkilat olaraq layihələrə dəstək verin.' },
  { href: '/qosul?forma=istirak', title: 'Fəaliyyətlərə qoşulun', text: 'Təlim və tədbirlər barədə ilk xəbər tutanlardan olun.' },
];

export function JoinBand() {
  return (
    <section aria-labelledby="join-title" className="relative overflow-hidden bg-aqua">
      <GestureLine name="converse" className="pointer-events-none absolute -right-16 bottom-0 w-[760px] max-w-none text-petrol/25" strokeWidth={2} />
      <div className="wrap section relative">
        <p className="text-body-sm font-medium text-petrol-800">Bizə qoşulun</p>
        <RevealText as="h2" id="join-title" text={site.socialLine} className="mt-5 max-w-[16ch] text-mega tracking-display text-petrol-900" />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-lg bg-petrol/20 md:grid-cols-3">
          {paths.map((p) => (
            <li key={p.href} className="bg-aqua">
              <Link href={p.href} className="group flex h-full min-h-[180px] flex-col justify-between gap-8 bg-aqua-soft/40 p-7 transition-colors duration-500 hover:bg-white">
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-h3 text-petrol-900">{p.title}</span>
                  <ArrowUpRight size={24} aria-hidden className="shrink-0 text-petrol transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
                <span className="text-body-sm text-petrol-800">{p.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
