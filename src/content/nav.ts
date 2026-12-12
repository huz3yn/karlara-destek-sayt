import { t } from '@/i18n/az';

export const mainNav = [
  { href: '/haqqimizda', label: t.nav.about },
  { href: '/fealiyyetimiz', label: t.nav.activities },
  { href: '/layiheler', label: t.nav.projects },
  { href: '/isaret-dili', label: t.nav.signLanguage },
  { href: '/xeberler', label: t.nav.news },
  { href: '/elaqe', label: t.nav.contact },
] as const;

export const joinLink = { href: '/qosul', label: t.nav.join } as const;
