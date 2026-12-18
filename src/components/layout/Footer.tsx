import Link from '@/i18n/link';
import { Globe, Phone, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { PrintField } from '@/components/motion/PrintField';
import { getNav } from '@/content/nav';
import { getContactChannels, getSite } from '@/lib/content';
import { LanguageSwitcher } from './LanguageSwitcher';
import { getLocale, getT } from '@/i18n/server';

function InstagramIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const icons = { instagram: InstagramIcon, web: Globe, phone: Phone, whatsapp: MessageCircle, email: Mail };

export async function Footer() {
  const [t, locale] = [getT(), getLocale()];
  const [site, contactChannels] = await Promise.all([getSite(locale), getContactChannels(locale)]);
  const { mainNav, joinLink, lessonsLink } = getNav(t);
  const own = contactChannels.filter((c) => c.owner === 'birlik');
  const project = contactChannels.filter((c) => c.owner === 'jestdili');
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <PrintField variant="band" className="absolute inset-0 -z-10 opacity-50" delay={0} />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/40 to-transparent" />
      <div className="wrap relative pb-28 pt-20 md:pb-12">
        <div className="grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-8 max-w-[22ch] font-display text-h3 font-bold tracking-tightish text-white">{site.socialLine}</p>
            <p className="mt-5 max-w-[46ch] text-body-sm text-sky">
              {site.legalName}. {site.mission}.
            </p>
          </div>

          <nav aria-label={t.footer.sitemap} className="col-span-2 md:col-span-3 lg:col-span-2">
            <h2 className="font-sans text-body-sm font-semibold text-sky">{t.footer.site}</h2>
            <ul className="mt-4 space-y-1">
              {[...mainNav.flatMap((i) => (i.href === '/fealiyyetimiz' ? [i, lessonsLink] : [i])), joinLink].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-[40px] items-center text-body-sm text-white/85 hover:text-white">
                    <span className="draw-line pb-0.5">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-4 md:col-span-5 lg:col-span-5">
            <h2 className="font-sans text-body-sm font-semibold text-sky">{t.nav.contact}</h2>
            <ul className="mt-4 space-y-1">
              {own.map((c) => {
                const Icon = icons[c.kind];
                return (
                  <li key={c.href}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[44px] items-center gap-3 text-body text-white">
                      <Icon size={18} aria-hidden className="text-electric" />
                      <span className="draw-line pb-0.5">{c.value}</span>
                      <ArrowUpRight size={16} aria-hidden className="opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">({t.common.externalLink})</span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <h3 className="mt-8 font-sans text-body-sm font-semibold text-sky">{t.footer.projectChannels}</h3>
            <ul className="mt-3 space-y-1">
              {project.map((c) => {
                const Icon = icons[c.kind];
                const external = c.kind === 'web' || c.kind === 'whatsapp';
                return (
                  <li key={c.href}>
                    <a
                      href={c.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex min-h-[40px] items-center gap-3 text-body-sm text-white/85 hover:text-white"
                    >
                      <Icon size={16} aria-hidden className="text-sky" />
                      <span className="draw-line pb-0.5">
                        <span className="sr-only">{c.label}: </span>
                        {c.value}
                      </span>
                      {external && <span className="sr-only">({t.common.externalLink})</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Three columns with the switcher in a fixed centre, so the texts beside it (different in every language) never move it. */}
        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 text-[0.8125rem] text-white/70 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
          <p>© {year} {site.legalName}</p>
          <LanguageSwitcher tone="light" className="kd-foot-lang justify-self-start md:justify-self-center" />
          <p className="md:text-right">{t.footer.photoCredit}</p>
        </div>
      </div>
    </footer>
  );
}
