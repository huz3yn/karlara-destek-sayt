'use client';

import { useEffect, useState } from 'react';
import { useDocumentInfo, useLocale, useTranslation } from '@payloadcms/ui';

/**
 * Sidebar note on every translated document: which languages have their own text, and how to add one.
 * A language without its own text shows the Azerbaijani text on the site.
 */
const copy = {
  az: { title: 'Tərcümələr', how: 'Tərcümə əlavə etmək üçün yuxarıda "Dil" menyusundan English və ya Русский seçin, sahələri doldurun və saxlayın. Doldurulmayan dil saytda azərbaycanca göstərilir.', save: 'Əvvəl azərbaycanca saxlayın, sonra digər dilləri doldurun.', current: 'indi' },
  en: { title: 'Translations', how: 'To add a translation, pick English or Русский in the "Locale" menu above, fill in the fields and save. A language left empty shows the Azerbaijani text on the site.', save: 'Save in Azerbaijani first, then fill in the other languages.', current: 'now' },
  ru: { title: 'Переводы', how: 'Чтобы добавить перевод, выберите English или Русский в меню «Локаль» вверху, заполните поля и сохраните. Пустой язык показывает на сайте азербайджанский текст.', save: 'Сначала сохраните на азербайджанском, затем заполните другие языки.', current: 'сейчас' },
};
const names = { az: 'Azərbaycanca', en: 'English', ru: 'Русский' } as const;

export function TranslationStatus({ titleField = 'title' }: { titleField?: string }) {
  const { id, collectionSlug } = useDocumentInfo();
  const locale = useLocale();
  const { i18n } = useTranslation();
  const t = copy[(i18n.language as keyof typeof copy) ?? 'az'] ?? copy.az;
  const [filled, setFilled] = useState<Record<string, boolean> | null>(null);

  useEffect(() => {
    if (!id || !collectionSlug) return;
    let alive = true;
    fetch(`/api/${collectionSlug}/${id}?locale=all&depth=0&fallback-locale=none`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((doc) => {
        if (!alive || !doc) return;
        const value = doc[titleField];
        const per: Record<string, unknown> = typeof value === 'object' && value ? (value as Record<string, unknown>) : { az: value };
        setFilled(Object.fromEntries(Object.keys(names).map((l) => [l, Boolean(per[l])])));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [id, collectionSlug, titleField, locale?.code]);

  return (
    <div className="kd-translations">
      <strong>{t.title}</strong>
      {id ? (
        <ul>
          {(Object.keys(names) as (keyof typeof names)[]).map((l) => (
            <li key={l} data-on={filled?.[l] ? '' : undefined}>
              <span aria-hidden>{filled ? (filled[l] ? '✓' : '—') : '…'}</span> {names[l]}
              {locale?.code === l && <em> ({t.current})</em>}
            </li>
          ))}
        </ul>
      ) : null}
      <p>{id ? t.how : t.save}</p>
    </div>
  );
}
