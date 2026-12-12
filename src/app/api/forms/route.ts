import { NextResponse } from 'next/server';
import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { emptyValues, formKinds, validate, type FormKind, type FormValues } from '@/lib/forms';
import { t } from '@/i18n/az';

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
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (limited(ip)) {
    return NextResponse.json({ ok: false, message: 'Qısa müddətdə çox müraciət göndərildi. Bir neçə dəqiqədən sonra yenidən cəhd edin.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: t.forms.errorsTitle }, { status: 400 });
  }

  const kind = String(body.kind ?? '') as FormKind;
  if (!formKinds.includes(kind)) return NextResponse.json({ ok: false, message: t.forms.errorsTitle }, { status: 400 });

  const values: FormValues = { ...emptyValues };
  for (const key of Object.keys(emptyValues) as (keyof FormValues)[]) {
    if (key === 'consent') values.consent = body.consent === true;
    else values[key] = String(body[key] ?? '').slice(0, 3200) as never;
  }

  // Honeypot filled: answer like a success so bots learn nothing, but store nothing.
  if (values.website) return NextResponse.json({ ok: true });

  const errors = validate(kind, values);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, message: t.forms.errorsTitle }, { status: 422 });

  const { website: _hp, ...data } = values;
  const record = { kind, receivedAt: new Date().toISOString(), ...data };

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
      return NextResponse.json({ ok: false, message: t.forms.networkError }, { status: 502 });
    }
  }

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
