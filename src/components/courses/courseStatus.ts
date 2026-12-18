import type { Course } from '@/content/types';

/** open → fewSeats (a quarter of the places or fewer) → closed (deadline passed or full), by date and seats */
export function courseStatus(c: Course, today = new Date().toISOString().slice(0, 10)): 'open' | 'fewSeats' | 'closed' {
  if (c.seatsLeft <= 0 || c.deadline < today) return 'closed';
  return c.seatsLeft <= Math.max(2, Math.floor(c.seatsTotal / 4)) ? 'fewSeats' : 'open';
}

export const waLink = (c: Course, text: string) => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(text)}`;
