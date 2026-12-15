import type { Platform } from './types';
import { S } from './sources';

/**
 * Digital platforms linked to the Association, shown as portal blocks on /layiheler (research 2026-12-15).
 * Chevir: its site names the Association as community partner; no public source states Heydər Rəhimli's role.
 * The Association will add people and roles later (backend); until then `people` stays empty and nothing is shown.
 */
export const platforms: Platform[] = [
  {
    slug: 'jestdili',
    name: 'Jestdili.az',
    theme: 'jestdili',
    url: 'https://jestdili.az/az',
    tagline: 'Azərbaycan işarət dilinin onlayn lüğəti',
    summary: 'Sözlərin işarət dilindəki qarşılığını video, şəkil və izahla göstərən pulsuz lüğət. Eşitmə məhdudiyyətli insanlar, onların yaxınları və dili öyrənmək istəyən hər kəs üçün.',
    relation: 'Birlik lüğətin ideya müəllifi və əsas icraçısıdır: sözlərin seçilməsi, çəkilişlər və məzmunun genişləndirilməsi onun koordinasiyası ilə aparılır.',
    features: [
      '4000 sözün video tərcüməsi',
      'Gündəlik həyatdan 500 cümlə nümunəsi',
      '2026-cı ildən beynəlxalq inkişaf mərhələsində',
    ],
    linkLabel: 'Lüğəti açın',
    status: 'verified',
    sources: [S.jdHome, S.jdRenew2024, S.azertagJestdili2021, S.reportIntl2026],
  },
  {
    slug: 'chevir',
    name: 'Chevir',
    theme: 'chevir',
    url: 'https://chevirapp.com/',
    tagline: 'İşarət dilini eşidilən edən tərcüməçi',
    summary: 'Süni intellektlə Azərbaycan işarət dilini mətnə çevirən veb-tətbiq. Kamera əl, bədən və üz hərəkətlərini tanıyır; cavab mətni işarət dilinə avatarla qaytarmaq üzərində iş gedir.',
    relation: 'Birlik layihənin icma tərəfdaşıdır: sistem eşitmə məhdudiyyətli insanlarla birlikdə sınaqdan keçirilir. Modellər Jestdili.az məlumatları ilə, icazə əsasında öyrədilib.',
    features: [
      'Brauzerdə işləyir, quraşdırma tələb etmir',
      'Tanınma istifadəçinin öz cihazında aparılır',
      'Mobil tətbiq və API növbəti mərhələlərdədir',
    ],
    people: [],
    linkLabel: 'Chevir-i sınayın',
    status: 'verified',
    sources: [S.chevirHome, S.chevirTeam],
  },
  {
    slug: 'jestplus',
    name: 'JestPlus',
    theme: 'jestplus',
    url: 'https://apps.apple.com/app/id6748097205',
    tagline: 'İşarət dilini telefonda öyrənin',
    summary: 'Azərbaycan işarət dilini addım-addım öyrədən mobil tətbiq. ADA Universiteti Fondunun layihəsidir; bp və tərəfdaşları, həmçinin “Nar” dəstəkləyib.',
    relation: 'Tətbiqin məzmununu və tədris metodikasını Birlik hazırlayıb.',
    features: ['2025-ci ilin oktyabrında təqdim olunub', 'iPhone və Android üçün', 'Jest dilini və daktil əlifbasını öyrədir, bilikləri yoxlayır'],
    linkLabel: 'App Store',
    secondaryLink: { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=plus.jest.JestPlus' },
    status: 'verified',
    sources: [S.bpJestPlus2025, S.trendJestPlus2025, S.apaJestPlus2025, S.jestPlusPlay],
  },
];
