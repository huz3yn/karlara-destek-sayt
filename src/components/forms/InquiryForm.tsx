'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { emptyValues, formConfig, formRules, LIMITS, signLevelKeys, validate, type FieldErrors, type FormKind, type FormValues } from '@/lib/forms';
import { useLocale, useT, useVariants } from '@/i18n/client';
import { Stable } from '@/components/ui/Stable';
import { fill } from '@/i18n';
import { cx } from '@/lib/format';
import Link from '@/i18n/link';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type Props = {
  kinds: FormKind[];
  initialKind?: FormKind;
  /** Label for the kind switcher */
  switchLabel?: string;
  /** Optional line under each choice, saying who it is for */
  kindHints?: Partial<Record<FormKind, string>>;
  /** Course group picked on the lessons page (/qosul?forma=istirak&kurs=slug) */
  course?: { slug: string; title: string; meta: string };
};

/**
 * Accessible form: visible labels, errors under each field and in a summary,
 * focus moves to the first problem, confirmation only after the server accepted it.
 */
export function InquiryForm({ kinds, initialKind, switchLabel: switchLabelProp, kindHints, course }: Props) {
  const t = useT();
  const variants = useVariants();
  const locale = useLocale();
  const switchLabel = switchLabelProp ?? t.forms.switchLabel;
  const uid = useId();
  const [kind, setKind] = useState<FormKind>(initialKind && kinds.includes(initialKind) ? initialKind : kinds[0]);
  // A course chosen on the lessons page: shown as a card, sent with the registration, sign language preselected
  const [values, setValues] = useState<FormValues>(() => (course ? { ...emptyValues, course: course.slug, choice: 'azsl' } : emptyValues));
  const courseOn = kind === 'istirak' && !!course && values.course === course.slug;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const cfg = formConfig(kind, t);

  useEffect(() => {
    if (initialKind && kinds.includes(initialKind)) setKind(initialKind);
  }, [initialKind, kinds]);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  const id = (f: string) => `${uid}-${f}`;

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (tried) setErrors(validate(kind, next, t));
  };

  const switchKind = (k: FormKind) => {
    setKind(k);
    setValues((v) => ({ ...v, choice: '', signLevel: formRules[k].askSignLevel ? v.signLevel : '' }));
    setErrors({});
    setTried(false);
    setStatus('idle');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const found = validate(kind, values, t);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('error');
      setServerMessage('');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, locale, ...values }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus('sent');
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMessage(data.message || t.forms.networkError);
      setStatus('error');
      requestAnimationFrame(() => summaryRef.current?.focus());
    } catch {
      setServerMessage(t.forms.networkError);
      setStatus('error');
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  };

  const [requiredPre, requiredPost] = t.forms.requiredNote.split('{star}');
  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [string, string][];
  const fieldFor = (key: string) => (key === 'contact' ? 'email' : key);

  const describedBy = (key: keyof FieldErrors, hint?: boolean) =>
    [errors[key] ? id(`${key}-err`) : null, hint ? id(`${key}-hint`) : null].filter(Boolean).join(' ') || undefined;

  const ErrorText = ({ k }: { k: keyof FieldErrors }) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="field-error">
        <AlertCircle size={16} aria-hidden className="mt-0.5 shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  if (status === 'sent') {
    return (
      <motion.div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="kd-panel rounded-xl border border-line bg-surface p-8 outline-none md:p-12"
      >
        <CheckCircle2 size={40} className="text-success" aria-hidden />
        <h3 className="mt-6 text-h3">{t.forms.sentTitle}</h3>
        <p className="mt-4 max-w-[52ch] text-body text-ink-soft">
          {fill(t.forms.sentText, { name: values.name.split(' ')[0], channel: values.email ? t.forms.sentToEmail : t.forms.sentToPhone })}
        </p>
        <button
          type="button"
          className="btn btn-secondary mt-8"
          onClick={() => {
            setValues(course ? { ...emptyValues, course: course.slug, choice: 'azsl' } : emptyValues);
            setTried(false);
            setErrors({});
            setStatus('idle');
          }}
        >
          {t.forms.newMessage}
        </button>
      </motion.div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="kd-panel rounded-xl border border-line bg-surface p-6 sm:p-8 md:p-10" aria-describedby={id('intro')}>
      {kinds.length > 1 && (
        <fieldset className="mb-10">
          <legend className="field-label">{switchLabel}</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-3">
            {kinds.map((k) => (
              <label
                key={k}
                className={cx(
                  'relative flex min-h-[56px] cursor-pointer flex-col justify-center rounded border px-4 py-3 text-body-sm font-semibold transition-[background-color,border-color,color] duration-300',
                  kind === k ? 'border-ocean bg-ocean text-white' : 'border-line-strong text-ink hover:border-ocean',
                  'has-[:focus-visible]:shadow-[var(--focus-ring)]',
                )}
              >
                <input type="radio" name={id('kind')} value={k} checked={kind === k} onChange={() => switchKind(k)} className="sr-only" />
                {t.forms.kinds[k].title}
                {kindHints?.[k] && (
                  <span className={cx('mt-1 text-[0.8125rem] font-normal leading-snug', kind === k ? 'text-white/85' : 'text-ink-soft')}>{kindHints[k]}</span>
                )}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <AnimatePresence mode="wait">
        <motion.div key={kind} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
          <h3 className="text-h3">{cfg.title}</h3>
          <p id={id('intro')} className="mt-3 max-w-[56ch] text-body-sm text-ink-soft">
            {cfg.intro} {requiredPre}<span aria-hidden>*</span><span className="sr-only">{t.forms.star}</span>{requiredPost}
          </p>
        </motion.div>
      </AnimatePresence>

      <div ref={summaryRef} tabIndex={-1} className="outline-none" aria-live="assertive">
        {status === 'error' && (errorList.length > 0 || serverMessage) && (
          <div className="mt-8 rounded border-l-4 border-danger bg-danger/5 p-5">
            <p className="flex items-center gap-2 font-semibold text-danger">
              <AlertCircle size={18} aria-hidden />
              {errorList.length ? t.forms.errorsTitle : serverMessage}
            </p>
            {errorList.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-6 text-body-sm">
                {errorList.map(([key, msg]) => (
                  <li key={key}>
                    <a href={`#${id(fieldFor(key))}`} className="link text-danger">{msg}</a>
                  </li>
                ))}
              </ul>
            )}
            {errorList.length > 0 && serverMessage && serverMessage !== t.forms.errorsTitle && <p className="mt-3 text-body-sm">{serverMessage}</p>}
          </div>
        )}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {courseOn && course && (
          <div className="kd-course-picked md:col-span-2">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-body-sm font-semibold text-[#0b6b3a]"><span aria-hidden className="kd-course-dot" />{t.forms.courseSelected}</p>
              <p className="mt-1 font-display text-h4 font-semibold text-navy">{course.title}</p>
              <p className="text-body-sm text-ink-soft">{course.meta}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1 text-body-sm">
              <Link href="/dersler#qruplar" className="link">{t.forms.courseChange}</Link>
              <button type="button" className="link text-ink-mute" onClick={() => setValues((v) => ({ ...v, course: '', choice: '' }))}>{t.forms.courseRemove}</button>
            </div>
          </div>
        )}

        <div className="md:col-span-2">
          <label htmlFor={id('name')} className="field-label">{t.forms.name} <span aria-hidden className="text-danger">*</span></label>
          <input id={id('name')} className="field" autoComplete="name" required maxLength={LIMITS.name} value={values.name} aria-invalid={!!errors.name} aria-describedby={describedBy('name')} onChange={(e) => set('name', e.target.value)} />
          <ErrorText k="name" />
        </div>

        {cfg.needsOrg && (
          <div className="md:col-span-2">
            <label htmlFor={id('organization')} className="field-label">{t.forms.organization} <span aria-hidden className="text-danger">*</span></label>
            <input id={id('organization')} className="field" autoComplete="organization" maxLength={LIMITS.organization} value={values.organization} aria-invalid={!!errors.organization} aria-describedby={describedBy('organization')} onChange={(e) => set('organization', e.target.value)} />
            <ErrorText k="organization" />
          </div>
        )}

        <div>
          <label htmlFor={id('email')} className="field-label">{t.forms.email}</label>
          <input id={id('email')} type="email" inputMode="email" className="field" autoComplete="email" maxLength={LIMITS.email} value={values.email} aria-invalid={!!(errors.email || errors.contact)} aria-describedby={[describedBy('email'), errors.contact ? id('contact-err') : null, id('contact-hint')].filter(Boolean).join(' ')} onChange={(e) => set('email', e.target.value)} />
          <ErrorText k="email" />
        </div>
        <div>
          <label htmlFor={id('phone')} className="field-label">{t.forms.phone}</label>
          <input id={id('phone')} type="tel" inputMode="tel" className="field" autoComplete="tel" maxLength={LIMITS.phone} value={values.phone} aria-invalid={!!(errors.phone || errors.contact)} aria-describedby={[describedBy('phone'), errors.contact ? id('contact-err') : null, id('contact-hint')].filter(Boolean).join(' ')} onChange={(e) => set('phone', e.target.value)} />
          <ErrorText k="phone" />
        </div>
        <div className="-mt-3 md:col-span-2">
          <p id={id('contact-hint')} className="field-hint">{t.forms.contactHint}</p>
          <ErrorText k="contact" />
        </div>

        {!courseOn && (
        <fieldset className="md:col-span-2" aria-describedby={errors.choice ? id('choice-err') : undefined}>
          <legend className="field-label">{cfg.choiceLabel} <span aria-hidden className="text-danger">*</span></legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {cfg.choices.map(({ key: c, label }) => {
              const checked = values.choice === c;
              return (
                <label
                  key={c}
                  className={cx(
                    'inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-pill border px-5 text-body-sm font-medium transition-[background-color,border-color,color] duration-300',
                    checked ? 'border-ocean bg-ice text-navy' : 'border-line-strong hover:border-ocean',
                    'has-[:focus-visible]:shadow-[var(--focus-ring)]',
                  )}
                >
                  <input type="radio" name={id('choice')} value={c} checked={checked} onChange={() => set('choice', c)} className="sr-only" />
                  <span aria-hidden className={cx('grid h-4 w-4 place-items-center rounded-full border-2', checked ? 'border-ocean' : 'border-line-strong')}>
                    {checked && <span className="h-2 w-2 rounded-full bg-ocean" />}
                  </span>
                  <Stable text={label} variants={variants[`forms.kinds.${kind}.choices.${c}`]} />
                </label>
              );
            })}
          </div>
          <ErrorText k="choice" />
        </fieldset>
        )}

        {cfg.askSignLevel && (
          <div className="md:col-span-2">
            <label htmlFor={id('signLevel')} className="field-label">
              {t.forms.signLevel} <span className="font-normal text-ink-mute">({t.forms.optional})</span>
            </label>
            <select id={id('signLevel')} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23425663%22 stroke-width=%222%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" value={values.signLevel} onChange={(e) => set('signLevel', e.target.value)}>
              <option value="">{t.forms.choose}</option>
              {signLevelKeys.map((l) => <option key={l} value={l}>{t.forms.signLevels[l]}</option>)}
            </select>
          </div>
        )}

        <div className="md:col-span-2">
          <label htmlFor={id('message')} className="field-label">
            {cfg.messageLabel} {courseOn ? <span className="font-normal text-ink-mute">({t.forms.optional})</span> : <span aria-hidden className="text-danger">*</span>}
          </label>
          <textarea id={id('message')} className="field min-h-[160px] resize-y" maxLength={LIMITS.message} value={values.message} aria-invalid={!!errors.message} aria-describedby={[describedBy('message'), id('message-count')].filter(Boolean).join(' ')} onChange={(e) => set('message', e.target.value)} />
          <p id={id('message-count')} className="field-hint text-right">{values.message.length} / {LIMITS.message}</p>
          <ErrorText k="message" />
        </div>

        {/* Honeypot */}
        <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor={id('website')}>{t.forms.honeypot}</label>
          <input id={id('website')} tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set('website', e.target.value)} />
        </div>

        <div className="md:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-body-sm text-ink-soft">
            <input type="checkbox" id={id('consent')} aria-labelledby={id('consent-label')} checked={values.consent} onChange={(e) => set('consent', e.target.checked)} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? id('consent-err') : undefined} className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-[rgb(var(--c-ocean))]" />
            <span><span id={id('consent-label')}>{t.forms.consent}</span> <span aria-hidden className="text-danger">*</span></span>
          </label>
          <ErrorText k="consent" />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary shrink-0 px-8 disabled:opacity-70" disabled={status === 'sending'} aria-disabled={status === 'sending'}>
          {status === 'sending' ? <Loader2 size={18} className="shrink-0 animate-spin" aria-hidden /> : null}
          {/* One width for both states and all languages, so the button and the note beside it do not jump */}
          <Stable text={status === 'sending' ? t.forms.sending : t.forms.submit} variants={[...(variants['forms.submit'] ?? [t.forms.submit]), ...(variants['forms.sending'] ?? [t.forms.sending])]} />
          {status !== 'sending' && <ArrowRight size={18} aria-hidden className="btn-icon shrink-0" />}
        </button>
        <p className="text-body-sm text-ink-mute">{t.forms.privacy}</p>
      </div>
    </form>
  );
}
