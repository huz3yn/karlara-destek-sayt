const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

/** 2026-06-17 → "17 iyun 2026" (Intl az locale support varies between runtimes, so it is done by hand) */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}

/** News dates may be unknown ('') for archive items supplied without one */
export const formatNewsDate = (iso: string) => (iso ? formatDate(iso) : 'Tarix dəqiqləşdirilir');

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
