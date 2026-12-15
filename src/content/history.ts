import type { Milestone } from './types';
import { S } from './sources';

/**
 * The Association's own path, from dated public sources (web research, 2026-12-15).
 * The founding year is not published anywhere we could find; the line starts in 2019.
 * The flagship project's detailed history stays in projects.ts and on /layiheler/[slug].
 */
export const orgHistory: Milestone[] = [
  {
    date: '2019-12-16', dateLabel: 'Dekabr 2019',
    title: '“Doğma jest dili” qalib gəldi',
    text: 'Birliyin hazırladığı layihə Heydər Əliyev Fondunun Regional İnkişaf İB-nin “Sosial layihələr” müsabiqəsində qalib oldu və icraya başladı.',
    source: S.jdStart2019,
  },
  {
    date: '2020-08-04', dateLabel: 'Avqust 2020',
    title: 'Pandemiyada yanında olduq',
    text: '“Nar” ilə birgə 1500-ə qədər eşitmə və nitq məhdudiyyətli insana qoruyucu vasitələr çatdırıldı.',
    source: S.azertagPandemic2020,
  },
  {
    date: '2021-06-24', dateLabel: 'İyun 2021',
    title: 'Elmi layihəyə töhfə',
    text: 'İşarət dilini tanıyan proqram təminatı və öyrənmə üçün “Telegram bot” layihəsində Birlik hərflərin dəqiqləşdirilməsində ekspert dəstəyi verdi.',
    source: S.apaTelegramBot,
  },
  {
    date: '2021-09-23', dateLabel: 'Sentyabr 2021',
    title: 'İlk onlayn lüğət açıldı',
    text: 'Jestdili.az, Azərbaycan işarət dilinin ilk onlayn lüğəti, hamı üçün pulsuz istifadəyə verildi.',
    source: S.reportJestdili2021,
  },
  {
    date: '2024-03-04', dateLabel: 'Mart 2024',
    title: 'İdmanda əməkdaşlıq',
    text: 'Azərbaycan Deflimpiya Komitəsi ilə eşitmə məhdudiyyətli idmançılar üçün əlçatan mühit yaradılmasına dair memorandum imzalandı.',
    source: S.deflimpiyaMemo,
  },
  {
    date: '2024-08-19', dateLabel: 'Avqust 2024',
    title: 'İşarət dilinin tanınması üçün',
    text: 'Birliyin sədri əmək və əhalinin sosial müdafiəsi nazirinin müavini ilə görüşdə işarət dilinin rəsmi dil kimi tanınması üçün qanunvericilik təşəbbüsü təklif etdi.',
    source: S.qhtMinistry2024,
  },
  {
    date: '2024-09-11', dateLabel: 'Sentyabr 2024',
    title: 'Peşəyə yol',
    text: 'Peşə-əmək Reabilitasiyası Mərkəzi ilə müqavilə imzalandı; bir ay sonra “Nar” ilə modelyer-dizayner kursları başladı.',
    source: S.qhtPerm2024,
  },
  {
    date: '2026-06-04', dateLabel: 'İyun 2026',
    title: 'Səhnədə və ekranda',
    text: 'Birlik II Mədəniyyət Festivalında iştirak etdi; sədr müavini Heydər Rəhimli AZƏRTAC və İctimai Televiziyada işarət dilinin tanınmasından danışdı.',
    source: S.igFestival,
  },
];

/** Section copy for /haqqimizda. */
export const orgHistoryIntro = {
  title: 'Yolumuzdan anlar',
  lead: 'Açıq mənbələrdə sənədlənmiş işlərimiz, 2019-cu ildən bu günə. Hər addımın altında mənbəyi var.',
  note: 'Birliyin təsis ili açıq mənbələrdə dərc olunmayıb.',
  allNews: 'Bütün xəbərlər',
};
