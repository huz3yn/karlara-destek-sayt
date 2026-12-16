import type { CollectionConfig } from 'payload';
import { anyone, signedIn } from '../access.ts';
import { dayField, slugField, sourcesField, statusField, t, translationStatus, withTabs } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';

/** News items (src/content/types NewsItem). Text fields are translated; the rest is shared by all languages. */
export const News: CollectionConfig = {
  slug: 'news',
  labels: { singular: t('Xəbər', 'News item', 'Новость'), plural: t('Xəbərlər', 'News', 'Новости') },
  admin: { listSearchableFields: ['title', 'excerpt', 'slug'],
    group: t('Məzmun', 'Content', 'Контент'),
    useAsTitle: 'title',
    defaultColumns: ['title', 'date', 'category', 'featured', 'status'],
  },
  access: { read: anyone, create: signedIn, update: signedIn, delete: signedIn },
  defaultSort: '-date',
  fields: withTabs([
    translationStatus(),
    { name: 'title', type: 'text', required: true, localized: true, label: t('Başlıq', 'Title', 'Заголовок') },
    slugField('/xeberler'),
    dayField('date', t('Tarix', 'Date', 'Дата'), {
      required: false,
      sidebar: true,
      description: t('Mənbədə tarix yoxdursa boş qalsın: saytda "Tarix dəqiqləşdirilir" kimi göstərilir.', 'Leave empty when no source gives the date.', 'Оставьте пустым, если дата неизвестна.'),
    }),
    {
      name: 'category',
      type: 'select',
      required: true,
      label: t('Bölmə', 'Category', 'Рубрика'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'layihe', label: t('Layihə', 'Project', 'Проект') },
        { value: 'tedbir', label: t('Tədbir', 'Event', 'Событие') },
        { value: 'media', label: t('Media', 'Media', 'СМИ') },
        { value: 'emekdasliq', label: t('Əməkdaşlıq', 'Partnership', 'Сотрудничество') },
        { value: 'taninma', label: t('Tanınma', 'Recognition', 'Признание') },
      ],
    },
    { name: 'featured', type: 'checkbox', label: t('Önə çıxan', 'Featured', 'Главная'), admin: { position: 'sidebar' } },
    statusField,
    { name: 'excerpt', type: 'textarea', required: true, localized: true, label: t('Qısa təsvir', 'Summary', 'Кратко') },
    {
      name: 'body',
      type: 'textarea',
      required: true,
      localized: true,
      label: t('Mətn', 'Text', 'Текст'),
      admin: { rows: 12, description: t('Abzasları boş sətirlə ayırın.', 'Separate paragraphs with an empty line.', 'Разделяйте абзацы пустой строкой.') },
    },
    { name: 'cover', type: 'upload', relationTo: 'media', label: t('Üz şəkli', 'Cover image', 'Обложка') },
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: t('Qalereya', 'Gallery', 'Галерея') },
    {
      name: 'relatedProject',
      type: 'text',
      label: t('Aid olduğu layihə (slug)', 'Related project (slug)', 'Проект (slug)'),
      admin: { description: t('Məsələn: dogma-jest-dili', 'For example: dogma-jest-dili', 'Например: dogma-jest-dili') },
    },
    sourcesField,
    {
      name: 'origin',
      type: 'text',
      localized: true,
      label: t('Mətnin mənşəyi', 'Where the text comes from', 'Происхождение текста'),
      admin: { description: t('Mənbə artıq onlayn deyilsə, məsələn Birliyin öz arxivi.', 'When the source is no longer online, e.g. the Association’s own archive.', 'Если источника больше нет в сети.') },
    },
  ], [{ label: t('Mətn', 'Text', 'Текст'), fields: ['excerpt', 'body'] }, { label: t('Şəkillər', 'Images', 'Изображения'), fields: ['cover', 'gallery'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['relatedProject', 'sources', 'origin'] }]),
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
};
