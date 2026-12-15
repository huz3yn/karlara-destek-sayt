import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { getAddress, getContactChannels, getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import type { ContactChannel } from '@/content/types';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';
import { fill } from '@/i18n';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.contact.title, description: t.contact.metaDescription, path: '/elaqe' });
}

const iconFor = { instagram: InstagramIcon, web: Globe, phone: Phone, whatsapp: MessageCircle, email: Mail } as const;
function ChannelList({ items }: { items: ContactChannel[] }) {
  const ext = <span className="sr-only">{getT().common.newWindow}</span>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((c) => {
        const Icon = iconFor[c.kind];
        const external = c.kind === 'instagram' || c.kind === 'web' || c.kind === 'whatsapp';
        return (
          <li key={c.href}>
            <a
              href={c.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex min-h-[72px] items-center gap-5 py-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-pill bg-ice text-ocean transition-colors group-hover:bg-ocean group-hover:text-white" aria-hidden>
                <Icon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-body-sm text-ink-mute">{c.label}</span>
                <span className="block truncate font-display font-semibold text-h4"><span className="draw-line pb-0.5">{c.value}</span></span>
              </span>
              {external && <ArrowUpRight size={18} aria-hidden className="shrink-0 text-ink-mute" />}
              {external && ext}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const [site, contactChannels, address] = await Promise.all([getSite(locale), getContactChannels(locale), getAddress()]);
  const ext = <span className="sr-only">{t.common.newWindow}</span>;
  const own = contactChannels.filter((c) => c.owner === 'birlik');
  const project = contactChannels.filter((c) => c.owner === 'jestdili');

  return (
    <>
      <PageHero
        title={t.contact.title}
        lead={t.contact.lead}
        crumbs={[{ label: t.contact.title }]}
      />

      <section aria-label={t.contact.channels} className="pb-section">
        <div className="wrap grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 className="text-h3">{site.shortName}</h2>
            <p className="mt-2 text-body-sm text-ink-soft">{t.contact.ownNote}</p>
            <div className="mt-6"><ChannelList items={own} /></div>

            <h2 className="mt-14 text-h3">{t.contact.projectTitle}</h2>
            <p className="mt-2 text-body-sm text-ink-soft">{t.contact.projectNote}</p>
            <div className="mt-6"><ChannelList items={project} /></div>

            <div className="mt-14 rounded-lg bg-ice p-6">
              <h2 className="flex items-center gap-2 font-sans text-body font-semibold"><MapPin size={18} aria-hidden className="text-ocean" /> {t.contact.address}</h2>
              {address ? (
                <p className="mt-2 text-body">{address.street}, {address.district}, {address.city}</p>
              ) : (
                <p className="mt-2 text-body-sm text-ink-soft">{t.contact.noAddress}</p>
              )}
            </div>
          </div>

          <div id="yazin" className="col-span-4 scroll-mt-[var(--header-h)] md:col-span-8 lg:col-span-6 lg:col-start-7">
            <div className="rounded-xl bg-surface p-6 shadow-lift md:p-10">
              <InquiryForm kinds={['elaqe']} />
            </div>
          </div>
        </div>
      </section>

      {address && (
        <section aria-label={t.contact.map} className="pb-section">
          <div className="wrap">
            <iframe
              title={fill(t.contact.mapTitle, { name: site.name, street: address.street, city: address.city })}
              className="aspect-[16/9] w-full rounded-xl border border-line md:aspect-[21/9]"
              loading="lazy"
              referrerPolicy="no-referrer"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${address.lng - 0.006}%2C${address.lat - 0.004}%2C${address.lng + 0.006}%2C${address.lat + 0.004}&layer=mapnik&marker=${address.lat}%2C${address.lng}`}
            />
            <a
              href={`https://www.openstreetmap.org/?mlat=${address.lat}&mlon=${address.lng}#map=17/${address.lat}/${address.lng}`}
              target="_blank" rel="noopener noreferrer"
              className="link mt-4 inline-flex min-h-[44px] items-center text-body-sm"
            >
              {t.contact.mapOpen}{ext}
            </a>
          </div>
        </section>
      )}
    </>
  );
}
