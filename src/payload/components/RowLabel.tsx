'use client';

/** Title of a list row in the admin panel: its own text (title, name, label, text…) instead of "Row 3" */
import { useRowLabel } from '@payloadcms/ui';

const keys = ['title', 'name', 'q', 'label', 'value', 'dateLabel', 'text', 'handle', 'slug'];

export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const parts: string[] = [];
  for (const k of keys) {
    const v = data?.[k];
    if (typeof v === 'string' && v.trim()) parts.push(v.trim());
    if (parts.length === 2) break;
  }
  const label = parts.join(' · ');
  const n = (rowNumber ?? 0) + 1;
  return <span className="kd-row-label">{label ? (label.length > 90 ? `${label.slice(0, 90)}…` : label) : `#${n}`}</span>;
}
