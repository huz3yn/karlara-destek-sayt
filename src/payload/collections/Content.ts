/**
 * Every content collection except news (News.ts), each mirroring its type in src/content/types.ts so that
 * src/lib/cms.ts can hand the site the same shapes as the built-in content.
 */
import type { CollectionConfig, Field } from 'payload';
import { anyone, signedIn } from '../access.ts';
import { dateLabel, dayField, lines, orderField, paragraphs, slugField, sourceGroup, sourcesField, statusField, t, text, textarea, translationStatus, withTabs } from '../fields.ts';
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate.ts';

const content = t('Məzmun', 'Content', 'Контент');
const about = t('Birlik', 'Association', 'Объединение');
const hooks = { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] };
const access = { read: anyone, create: signedIn, update: signedIn, delete: signedIn };
const image = (name: string, label: ReturnType<typeof t>, required = false): Field => ({ name, type: 'upload', relationTo: 'media', required, label });

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: t('Layihə', 'Project', 'Проект'), plural: t('Layihələr', 'Projects', 'Проекты') },
  admin: { listSearchableFields: ['title', 'subtitle', 'summary'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'period', 'projectStatus', 'flagship', 'order'] },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    text('subtitle', t('Alt başlıq', 'Subtitle', 'Подзаголовок')),
    textarea('summary', t('Qısa təsvir', 'Summary', 'Кратко')),
    paragraphs('body', t('Mətn', 'Text', 'Текст')),
    text('period', t('Dövr', 'Period', 'Период'), { description: t('Məsələn: "2019 – bu gün".', 'For example "2019 – today".', 'Например: «2019 – наши дни».') }),
    text('role', t('Birliyin rolu', 'The Association’s role', 'Роль объединения')),
    lines('partners', t('Tərəfdaşlar', 'Partners', 'Партнёры'), t('Tərəfdaş', 'Partner', 'Партнёр')),
    image('cover', t('Üz şəkli', 'Cover image', 'Обложка'), true),
    { name: 'gallery', type: 'upload', relationTo: 'media', hasMany: true, label: t('Qalereya', 'Gallery', 'Галерея') },
    {
      name: 'milestones',
      type: 'array',
      localized: true,
      label: t('Yol xəritəsi', 'Roadmap', 'Дорожная карта'),
      labels: { singular: t('Addım', 'Step', 'Шаг'), plural: t('Addımlar', 'Steps', 'Шаги') },
      fields: [
        dayField('date', t('Tarix', 'Date', 'Дата')),
        { name: 'dateLabel', type: 'text', required: true, label: t('Tarix (yazı ilə)', 'Date as shown', 'Дата (как на сайте)') },
        { name: 'title', type: 'text', required: true, label: t('Başlıq', 'Title', 'Заголовок') },
        { name: 'text', type: 'textarea', required: true, label: t('Mətn', 'Text', 'Текст') },
        sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
      ],
    },
    {
      name: 'facts',
      type: 'array',
      localized: true,
      label: t('Rəqəmlər', 'Facts', 'Факты'),
      labels: { singular: t('Rəqəm', 'Fact', 'Факт'), plural: t('Rəqəmlər', 'Facts', 'Факты') },
      fields: [
        { name: 'value', type: 'text', required: true, label: t('Dəyər', 'Value', 'Значение') },
        { name: 'label', type: 'text', required: true, label: t('İzah', 'Label', 'Подпись') },
        sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
      ],
    },
    { name: 'externalUrl', type: 'text', label: t('Xarici sayt', 'External site', 'Внешний сайт') },
    slugField('/layiheler'),
    {
      name: 'projectStatus',
      type: 'select',
      required: true,
      label: t('Layihənin vəziyyəti', 'Project status', 'Статус проекта'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'davam edir', label: t('Davam edir', 'Ongoing', 'Продолжается') },
        { value: 'başa çatıb', label: t('Başa çatıb', 'Completed', 'Завершён') },
        { value: 'iştirak', label: t('İştirak', 'Participation', 'Участие') },
      ],
    },
    { name: 'flagship', type: 'checkbox', label: t('Əsas layihə', 'Flagship', 'Главный проект'), admin: { position: 'sidebar' } },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['subtitle', 'summary', 'period', 'role', 'partners', 'externalUrl'] }, { label: t('Mətn', 'Text', 'Текст'), fields: ['body'] }, { label: t('Şəkillər', 'Images', 'Изображения'), fields: ['cover', 'gallery'] }, { label: t('Yol xəritəsi', 'Roadmap', 'Дорожная карта'), fields: ['milestones'] }, { label: t('Rəqəmlər', 'Facts', 'Факты'), fields: ['facts'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Activities: CollectionConfig = {
  slug: 'activities',
  labels: { singular: t('Fəaliyyət', 'Activity', 'Направление'), plural: t('Fəaliyyətlər', 'Activities', 'Направления') },
  admin: { listSearchableFields: ['title', 'summary'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'summary', 'order'] },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    textarea('summary', t('Qısa təsvir', 'Summary', 'Кратко')),
    paragraphs('body', t('Mətn', 'Text', 'Текст')),
    lines('offers', t('Nə təklif edir', 'What it offers', 'Что предлагает'), t('Təklif', 'Offer', 'Предложение')),
    lines('audience', t('Kimlər üçün', 'For whom', 'Для кого'), t('Auditoriya', 'Audience', 'Аудитория')),
    image('cover', t('Üz şəkli', 'Cover image', 'Обложка'), true),
    {
      name: 'relatedProjects',
      type: 'array',
      label: t('Əlaqəli layihələr (slug)', 'Related projects (slug)', 'Связанные проекты (slug)'),
      fields: [{ name: 'slug', type: 'text', required: true, label: 'slug' }],
    },
    {
      name: 'cta',
      type: 'group',
      label: t('Düymə', 'Button', 'Кнопка'),
      fields: [
        { name: 'label', type: 'text', required: true, localized: true, label: t('Yazı', 'Label', 'Текст') },
        { name: 'href', type: 'text', required: true, label: t('Link', 'Link', 'Ссылка') },
      ],
    },
    slugField('/fealiyyetimiz'),
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['summary', 'cta', 'relatedProjects'] }, { label: t('Mətn', 'Text', 'Текст'), fields: ['body', 'offers', 'audience'] }, { label: t('Şəkil', 'Image', 'Изображение'), fields: ['cover'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: t('Tərəfdaş', 'Partner', 'Партнёр'), plural: t('Tərəfdaşlar', 'Partners', 'Партнёры') },
  admin: { listSearchableFields: ['name', 'summary', 'short'], group: content, useAsTitle: 'name', defaultColumns: ['name', 'group', 'onHome', 'order'] },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('name'),
    text('name', t('Ad', 'Name', 'Название')),
    textarea('summary', t('Birliklə nə edir', 'What it does with the Association', 'Что делает с объединением')),
    text('short', t('Qısa (ana səhifə)', 'Short (home page)', 'Кратко (главная)'), { required: false, description: t('Məsələn sponsorun nəyi maliyyələşdirdiyi.', 'E.g. what a sponsor funded.', 'Например, что профинансировал спонсор.') }),
    {
      name: 'highlights',
      type: 'array',
      localized: true,
      label: t('Əməkdaşlıq tarixçəsi', 'Cooperation history', 'История сотрудничества'),
      labels: { singular: t('Addım', 'Step', 'Шаг'), plural: t('Addımlar', 'Steps', 'Шаги') },
      fields: [
        { name: 'dateLabel', type: 'text', required: true, label: t('Tarix', 'Date', 'Дата') },
        { name: 'text', type: 'text', required: true, label: t('Mətn', 'Text', 'Текст') },
      ],
    },
    { name: 'url', type: 'text', label: t('Sayt', 'Website', 'Сайт') },
    slugField('/terefdaslar#', 'name'),
    {
      name: 'group',
      type: 'select',
      required: true,
      label: t('Qrup', 'Group', 'Группа'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'sponsor', label: t('Sponsor', 'Sponsor', 'Спонсор') },
        { value: 'education', label: t('Təhsil və elm', 'Education and science', 'Образование и наука') },
        { value: 'state', label: t('Dövlət qurumları', 'State bodies', 'Госорганы') },
        { value: 'sport', label: t('İdman', 'Sport', 'Спорт') },
        { value: 'ngo', label: t('İctimai birliklər', 'NGOs', 'Общественные объединения') },
      ],
    },
    { name: 'onHome', type: 'checkbox', label: t('Ana səhifədə göstər', 'Show on the home page', 'Показывать на главной'), admin: { position: 'sidebar' } },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['summary', 'short', 'url'] }, { label: t('Əməkdaşlıq tarixçəsi', 'Cooperation history', 'История сотрудничества'), fields: ['highlights'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Platforms: CollectionConfig = {
  slug: 'platforms',
  labels: { singular: t('Platforma', 'Platform', 'Платформа'), plural: t('Platformalar', 'Platforms', 'Платформы') },
  admin: { listSearchableFields: ['name', 'tagline', 'summary'], group: content, useAsTitle: 'name', defaultColumns: ['name', 'tagline', 'url', 'order'] },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('tagline'),
    { name: 'name', type: 'text', required: true, label: t('Ad', 'Name', 'Название') },
    text('tagline', t('Şüar', 'Tagline', 'Слоган')),
    textarea('summary', t('Təsvir', 'Summary', 'Описание')),
    textarea('relation', t('Birliyin payı', 'The Association’s part', 'Вклад объединения')),
    lines('features', t('Xüsusiyyətlər', 'Features', 'Возможности'), t('Xüsusiyyət', 'Feature', 'Возможность')),
    {
      name: 'people',
      type: 'array',
      localized: true,
      label: t('İnsanlar və rolları', 'People and roles', 'Люди и роли'),
      admin: { description: t('Boş qalarsa saytda göstərilmir. Chevir: Heydər Rəhimlinin rolu buraya.', 'Not shown when empty.', 'Не показывается, если пусто.') },
      fields: [
        { name: 'name', type: 'text', required: true, label: t('Ad', 'Name', 'Имя') },
        { name: 'role', type: 'text', required: true, label: t('Rol', 'Role', 'Роль') },
      ],
    },
    { name: 'url', type: 'text', required: true, label: t('Sayt', 'Website', 'Сайт') },
    text('linkLabel', t('Düymə yazısı', 'Button label', 'Текст кнопки')),
    {
      name: 'secondaryLink',
      type: 'group',
      label: t('İkinci link', 'Second link', 'Вторая ссылка'),
      fields: [
        { name: 'label', type: 'text', localized: true, label: t('Yazı', 'Label', 'Текст') },
        { name: 'url', type: 'text', label: t('Link', 'Link', 'Ссылка') },
      ],
    },
    slugField('/layiheler#', 'name'),
    {
      name: 'theme',
      type: 'select',
      required: true,
      label: t('Görünüş', 'Look', 'Оформление'),
      admin: { position: 'sidebar' },
      options: [
        { value: 'jestdili', label: 'Jestdili.az' },
        { value: 'chevir', label: 'Chevir' },
        { value: 'jestplus', label: 'JestPlus' },
      ],
    },
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['tagline', 'summary', 'relation'] }, { label: t('Xüsusiyyətlər', 'Features', 'Возможности'), fields: ['features'] }, { label: t('İnsanlar', 'People', 'Люди'), fields: ['people'] }, { label: t('Linklər', 'Links', 'Ссылки'), fields: ['url', 'linkLabel', 'secondaryLink'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: t('Rəhbər', 'Leader', 'Руководитель'), plural: t('Rəhbərlik', 'Leadership', 'Руководство') },
  admin: { listSearchableFields: ['name', 'role'], group: about, useAsTitle: 'name', defaultColumns: ['name', 'role', 'order'] },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('name'),
    text('name', t('Ad, soyad', 'Name', 'Имя, фамилия')),
    text('role', t('Vəzifə', 'Position', 'Должность')),
    text('note', t('Qeyd', 'Note', 'Примечание'), { required: false }),
    orderField,
    statusField,
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['role', 'note'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const History: CollectionConfig = {
  slug: 'history',
  labels: { singular: t('Tarixçə addımı', 'History step', 'Шаг истории'), plural: t('Tarixçə', 'History', 'История') },
  admin: { group: about, useAsTitle: 'title', listSearchableFields: ['title', 'text'], defaultColumns: ['title', 'dateLabel', 'date'], description: t('Haqqımızda səhifəsindəki "Yolumuzdan anlar". Tarixə görə sıralanır.', 'The timeline on the About page, sorted by date.', 'Хронология на странице «О нас».') },
  access,
  defaultSort: 'date',
  fields: [
    translationStatus(),
    text('title', t('Başlıq', 'Title', 'Заголовок')),
    textarea('text', t('Mətn', 'Text', 'Текст')),
    dayField('date', t('Tarix', 'Date', 'Дата'), { sidebar: true }),
    { ...dateLabel, admin: { ...dateLabel.admin, position: 'sidebar' } } as Field,
    sourceGroup('source', t('Mənbə', 'Source', 'Источник'), true),
  ],
  hooks,
};

export const Events: CollectionConfig = {
  slug: 'events',
  labels: { singular: t('Tədbir', 'Event', 'Событие'), plural: t('Tədbirlər', 'Events', 'События') },
  admin: { listSearchableFields: ['title', 'place', 'organizer'], group: content, useAsTitle: 'title', defaultColumns: ['title', 'date', 'place'], description: t('Gələcək tədbirlər ana səhifədə görünür; keçmiş tədbirlər görünmür.', 'Upcoming events show on the home page.', 'Предстоящие события показываются на главной.') },
  access,
  defaultSort: '-date',
  fields: withTabs([
    translationStatus(),
    text('title', t('Ad', 'Name', 'Название')),
    dayField('date', t('Tarix', 'Date', 'Дата'), { sidebar: true }),
    text('place', t('Yer', 'Place', 'Место')),
    text('organizer', t('Təşkilatçı', 'Organizer', 'Организатор')),
    textarea('text', t('Mətn', 'Text', 'Текст')),
    { name: 'newsSlug', type: 'text', label: t('Xəbər (slug)', 'News item (slug)', 'Новость (slug)'), admin: { position: 'sidebar' } },
    slugField('#'),
    sourcesField,
  ], [{ label: t('Əsas', 'Main', 'Основное'), fields: ['place', 'organizer', 'text'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};

export const Faq: CollectionConfig = {
  slug: 'faq',
  labels: { singular: t('Sual', 'Question', 'Вопрос'), plural: t('Suallar', 'Questions', 'Вопросы') },
  admin: { listSearchableFields: ['q', 'a'], group: content, useAsTitle: 'q', defaultColumns: ['q', 'a', 'order'], description: t('"Bizə qoşulun" səhifəsindəki suallar.', 'Questions on the "Get involved" page.', 'Вопросы на странице «Присоединиться».') },
  access,
  defaultSort: 'order',
  fields: withTabs([
    translationStatus('q'),
    text('q', t('Sual', 'Question', 'Вопрос')),
    textarea('a', t('Cavab', 'Answer', 'Ответ')),
    orderField,
    sourcesField,
  ], [{ label: t('Cavab', 'Answer', 'Ответ'), fields: ['a'] }, { label: t('Mənbələr', 'Sources', 'Источники'), fields: ['sources'] }]),
  hooks,
};
