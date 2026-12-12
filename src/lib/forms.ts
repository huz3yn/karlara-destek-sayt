/**
 * Form definitions shared by the browser (instant validation) and the API route
 * (authoritative validation). One place for field rules and Azerbaijani messages.
 */
import { t } from '@/i18n/az';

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
  /** Honeypot: real people never see or fill this */
  website: string;
};

export const emptyValues: FormValues = {
  name: '', email: '', phone: '', organization: '', choice: '', signLevel: '', message: '', consent: false, website: '',
};

/** Options shown per form. They describe the visitor's interest, not services the organization promises. */
export const formConfig: Record<FormKind, { title: string; intro: string; choiceLabel: string; choices: string[]; needsOrg: boolean; askSignLevel: boolean; messageLabel: string }> = {
  konullu: {
    title: 'Könüllü olmaq istəyirəm',
    intro: 'Özünüz və kömək etmək istədiyiniz sahə barədə qısa yazın. Birlik müraciətinizə baxıb sizinlə əlaqə saxlayacaq.',
    choiceLabel: 'Hansı istiqamətdə kömək etmək istəyirsiniz?',
    choices: ['İşarət dili', 'Təlim', 'Sosial layihələr', 'Maarifləndirmə', 'Hələ qərar verməmişəm'],
    needsOrg: false,
    askSignLevel: true,
    messageLabel: 'Bacarıqlarınız və nə qədər vaxt ayıra biləcəyiniz',
  },
  terefdas: {
    title: 'Tərəfdaşlıq təklifi',
    intro: 'Şirkət, universitet və ya ictimai qurum olaraq birgə iş təklifinizi yazın.',
    choiceLabel: 'Təklifin növü',
    choices: ['Layihəyə maliyyə dəstəyi', 'Birgə layihə və ya tədbir', 'Media və informasiya tərəfdaşlığı', 'Digər'],
    needsOrg: true,
    askSignLevel: false,
    messageLabel: 'Təklifiniz',
  },
  istirak: {
    title: 'Fəaliyyətlərə qoşulmaq istəyirəm',
    intro: 'Təlim və tədbirlər elan olunanda xəbər tutmaq üçün marağınızı qeyd edin.',
    choiceLabel: 'Sizi nə maraqlandırır?',
    choices: ['Azərbaycan İşarət Dilini öyrənmək', 'Beynəlxalq işarət dilini öyrənmək', 'Mədəni və idman tədbirləri', 'Digər'],
    needsOrg: false,
    askSignLevel: true,
    messageLabel: 'Əlavə qeyd',
  },
  elaqe: {
    title: 'Bizə yazın',
    intro: 'Sualınızı və ya təklifinizi göndərin.',
    choiceLabel: 'Mövzu',
    choices: ['Ümumi sual', 'Jestdili.az haqqında', 'Media sorğusu', 'Əməkdaşlıq', 'Digər'],
    needsOrg: false,
    askSignLevel: false,
    messageLabel: 'Mesajınız',
  },
};

export const signLevels = ['Bilmirəm', 'Başlanğıc səviyyə', 'Orta səviyyə', 'Sərbəst istifadə edirəm', 'İşarət dili ana dilimdir'];

const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const PHONE_RE = /^[0-9+\s()-]{7,20}$/;
export const LIMITS = { name: 100, email: 160, phone: 20, organization: 160, message: 3000 };

export type FieldErrors = Partial<Record<keyof FormValues | 'contact', string>>;

export function validate(kind: FormKind, v: FormValues): FieldErrors {
  const e: FieldErrors = {};
  const cfg = formConfig[kind];
  if (v.name.trim().length < 2 || v.name.length > LIMITS.name) e.name = t.forms.errors.name;
  const email = v.email.trim();
  const phone = v.phone.trim();
  if (!email && !phone) e.contact = t.forms.errors.contact;
  if (email && (!EMAIL_RE.test(email) || email.length > LIMITS.email)) e.email = t.forms.errors.email;
  if (phone && !PHONE_RE.test(phone)) e.phone = t.forms.errors.phone;
  if (cfg.needsOrg && v.organization.trim().length < 2) e.organization = t.forms.errors.organization;
  if (!cfg.choices.includes(v.choice)) e.choice = t.forms.errors.choice;
  if (cfg.askSignLevel && v.signLevel && !signLevels.includes(v.signLevel)) e.signLevel = t.forms.errors.choice;
  if (v.message.trim().length < 10 || v.message.length > LIMITS.message) e.message = t.forms.errors.message;
  if (!v.consent) e.consent = t.forms.errors.consent;
  return e;
}
