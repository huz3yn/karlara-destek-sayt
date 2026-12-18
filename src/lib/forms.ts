/**
 * Form definitions shared by the browser (instant validation) and the API route
 * (authoritative validation). One place for field rules; messages and labels come from the dictionary.
 */
import type { Dictionary } from '@/i18n';

export type FormKind = 'konullu' | 'terefdas' | 'istirak' | 'elaqe';
export const formKinds: FormKind[] = ['konullu', 'terefdas', 'istirak', 'elaqe'];

export type FormValues = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  choice: string;
  signLevel: string;
  message: string;
  consent: boolean;
  /** Course group slug, when the visitor registers for a course from the lessons page (form istirak) */
  course: string;
  /** Honeypot: real people never see or fill this */
  website: string;
};

export const emptyValues: FormValues = {
  name: '', email: '', phone: '', organization: '', choice: '', signLevel: '', message: '', consent: false, course: '', website: '',
};

/**
 * Rules per form. Choices are stable keys; their labels are in the dictionary (forms.kinds[kind].choices),
 * so a submission validates the same in every language. They describe the visitor's interest, not services the organization promises.
 */
export const formRules = {
  konullu: { choices: ['signLanguage', 'training', 'social', 'awareness', 'undecided'], needsOrg: false, askSignLevel: true },
  terefdas: { choices: ['funding', 'joint', 'media', 'other'], needsOrg: true, askSignLevel: false },
  istirak: { choices: ['azsl', 'international', 'events', 'other'], needsOrg: false, askSignLevel: true },
  elaqe: { choices: ['general', 'jestdili', 'media', 'cooperation', 'other'], needsOrg: false, askSignLevel: false },
} as const satisfies Record<FormKind, { choices: readonly string[]; needsOrg: boolean; askSignLevel: boolean }>;

export const signLevelKeys = ['none', 'beginner', 'intermediate', 'fluent', 'native'] as const;

/** The labels of one form in the given dictionary, with its rules. */
export function formConfig(kind: FormKind, t: Dictionary) {
  const rules = formRules[kind];
  const text = t.forms.kinds[kind];
  const labels = text.choices as Record<string, string>;
  return { ...rules, ...text, choices: rules.choices.map((key) => ({ key, label: labels[key] })) };
}

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const PHONE_RE = /^[0-9+\s()-]{7,20}$/;
export const LIMITS = { name: 100, email: 160, phone: 20, organization: 160, message: 3000 };

export type FieldErrors = Partial<Record<keyof FormValues | 'contact', string>>;

/** Messages come from the dictionary of the visitor's language. */
export function validate(kind: FormKind, v: FormValues, t: Dictionary): FieldErrors {
  const e: FieldErrors = {};
  const cfg = formRules[kind];
  if (v.name.trim().length < 2 || v.name.length > LIMITS.name) e.name = t.forms.errors.name;
  const email = v.email.trim();
  const phone = v.phone.trim();
  if (!email && !phone) e.contact = t.forms.errors.contact;
  if (email && (!EMAIL_RE.test(email) || email.length > LIMITS.email)) e.email = t.forms.errors.email;
  if (phone && !PHONE_RE.test(phone)) e.phone = t.forms.errors.phone;
  if (cfg.needsOrg && v.organization.trim().length < 2) e.organization = t.forms.errors.organization;
  if (!(cfg.choices as readonly string[]).includes(v.choice)) e.choice = t.forms.errors.choice;
  if (cfg.askSignLevel && v.signLevel && !(signLevelKeys as readonly string[]).includes(v.signLevel)) e.signLevel = t.forms.errors.choice;
  // A course registration needs no message: the group says what the visitor wants
  const messageOptional = kind === 'istirak' && !!v.course;
  if (v.message.length > LIMITS.message || (!(messageOptional && !v.message.trim()) && v.message.trim().length < 10)) e.message = t.forms.errors.message;
  if (!v.consent) e.consent = t.forms.errors.consent;
  return e;
}
