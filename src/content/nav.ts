import type { Dictionary } from '@/i18n';

/** Main navigation. Labels come from the dictionary of the current locale; key is the dictionary path (for <Stable>). */
export function getNav(t: Dictionary) {
  const mainNav = [
    { href: '/haqqimizda', label: t.nav.about, key: 'nav.about' },
    { href: '/fealiyyetimiz', label: t.nav.activities, key: 'nav.activities' },
    { href: '/layiheler', label: t.nav.projects, key: 'nav.projects' },
    { href: '/terefdaslar', label: t.nav.partners, key: 'nav.partners' },
    { href: '/xeberler', label: t.nav.news, key: 'nav.news' },
    { href: '/elaqe', label: t.nav.contact, key: 'nav.contact' },
  ];
  const joinLink = { href: '/qosul', label: t.nav.join, key: 'nav.join' };
  // Listed under "Fəaliyyətimiz" (teaching is one of the activities), after the activity pages
  const lessonsLink = { href: '/dersler', label: t.nav.lessons, key: 'nav.lessons', hint: t.nav.lessonsHint };
  return { mainNav, joinLink, lessonsLink };
}
