import { NextResponse } from 'next/server';
import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { emptyValues, formConfig, formKinds, validate, type FormKind, type FormValues } from '@/lib/forms';
import { getDictionary } from '@/i18n/dictionaries';
import { locales } from '@/i18n/config';
import type { Locale } from '@/content/types';
import { cmsSaveSubmission } from '@/lib/cms';

export const runtime = 'nodejs';

// Small in-memory rate limit: 5 submissions per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((ts) => now - ts < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  // Messages first in Azerbaijani; once the body is read, in the visitor's language.
  let t = getDictionary('az');
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) {
    return NextResponse.json({ ok: false, message: t.forms.tooMany }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: t.forms.errorsTitle }, { status: 400 });
  }

  const locale = (locales.some((l) => l.code === body.locale) ? body.locale : 'az') as Locale;
  t = getDictionary(locale);
  const kind = String(body.kind ?? '') as FormKind;
  if (!formKinds.includes(kind)) return NextResponse.json({ ok: false, message: t.forms.errorsTitle }, { status: 400 });

  const values: FormValues = { ...emptyValues };
  for (const key of Object.keys(emptyValues) as (keyof FormValues)[]) {
    if (key === 'consent') values.consent = body.consent === true;
    else values[key] = String(body[key] ?? '').slice(0, 3200) as never;
  }

  // Honeypot filled: answer like a success so bots learn nothing, but store nothing.
  if (values.website) return NextResponse.json({ ok: true });

  const errors = validate(kind, values, t);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, message: t.forms.errorsTitle }, { status: 422 });

  const { website: _hp, ...data } = values;
  // The Association reads submissions in Azerbaijani. choice and signLevel keep carrying Azerbaijani labels,
  // as they did before the forms used keys; the keys travel alongside.
  const az = getDictionary('az');
  const azText = formConfig(kind, az);
  const record = {
    kind,
    locale,
    receivedAt: new Date().toISOString(),
    ...data,
    choice: azText.choices.find((c) => c.key === data.choice)?.label ?? data.choice,
    choiceKey: data.choice,
    signLevel: data.signLevel ? az.forms.signLevels[data.signLevel as keyof typeof az.forms.signLevels] : '',
    signLevelKey: data.signLevel,
  };

  // With the database connected, every submission is kept in the admin panel (Müraciətlər)
  const stored = await cmsSaveSubmission({
    kind,
    locale,
    name: data.name,
    email: data.email,
    phone: data.phone,
    organization: data.organization,
    choice: record.choice,
    signLevel: record.signLevel,
    message: data.message,
    consent: data.consent,
  });

  const webhook = process.env.FORMS_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.FORMS_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.FORMS_WEBHOOK_TOKEN}` } : {}),
        },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch {
      // Already in the admin panel: the message is not lost even if the webhook failed
      if (stored) return NextResponse.json({ ok: true });
      return NextResponse.json({ ok: false, message: t.forms.networkError }, { status: 502 });
    }
  }
  if (stored) return NextResponse.json({ ok: true });

  // No endpoint configured. Production answers honestly instead of pretending to deliver.
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ ok: false, code: 'unavailable', message: t.forms.unavailable }, { status: 503 });
  }

  // Development: keep the submission in .data/submissions.jsonl (git-ignored).
  const dir = join(process.cwd(), '.data');
  await mkdir(dir, { recursive: true });
  await appendFile(join(dir, 'submissions.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');
  return NextResponse.json({ ok: true, stored: 'local-dev' });
}
