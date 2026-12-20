import type { Activity } from './types';
import { S } from './sources';
import { M, NM } from './media';

/**
 * The four areas are the ones the organization lists in its Instagram bio.
 * Descriptions are written from its public posts and the jestdili.az project pages.
 * 'needs-approval' marks areas whose programme details are not public yet.
 */
export const activities: Activity[] = [
  {
    slug: 'isaret-dili',
    title: 'İşarət dili',
    summary: 'Azərbaycan İşarət Dilinin öyrənilməsi, sənədləşdirilməsi və cəmiyyətdə tanıdılması.',
    body: [
      'Birlik Azərbaycan İşarət Dilini eşitmə məhdudiyyətli insanların tam hüquqlu ünsiyyət dili kimi görür və onun hər kəs üçün öyrənilə bilən olmasına çalışır.',
      'Bu istiqamətin əsas nəticəsi Jestdili.az platformasıdır: Birlik layihənin ideya müəllifi və əsas icraçısıdır. Söz və ifadələrin seçilməsi, video materialların hazırlanması, çəkilişlərin təşkili və lüğət bazasının genişləndirilməsi Birliyin rəhbərliyi və koordinasiyası ilə aparılır.',
      '2026-cı ildə “Nar”ın maliyyə dəstəyi ilə layihənin III mərhələsi üzrə yeni video çəkilişlər aparılıb.',
    ],
    offers: [
      'Jestdili.az onlayn lüğəti: sözlərin və cümlələrin işarət dilində video tərcüməsi',
      'Barmaq əlifbası (daktil) və mövzu kateqoriyaları üzrə öyrənmə',
      'Azərbaycan və beynəlxalq işarət dilinin müqayisəsi',
      'Lüğət üçün yeni maarifləndirici video materialların hazırlanması',
    ],
    audience: [
      'Eşitmə və nitq məhdudiyyətli insanlar',
      'Onların ailələri və yaxınları',
      'Surdotərcüməçilər, müəllimlər, surdoloq və loqopedlər',
      'İşarət dilini öyrənmək istəyən hər kəs',
    ],
    cover: NM.rusEviSign,
    relatedProjects: ['dogma-jest-dili'],
    relatedNews: ['jestdili-az-iii-merhele-cekilisleri', 'jestdili-az-tam-yenilendi', 'isaret-dili-telegram-bot'],
    cta: { label: 'Lüğəti açın', href: 'https://jestdili.az/az/lugat?tab=all' },
    status: 'verified',
    sources: [S.igProfile, S.jdPartnerKD, S.igJestdili3],
  },
  {
    slug: 'telim',
    title: 'Təlim',
    // Since 2026-12-18: vocational training for deaf people. Sign language courses for hearing people are on /dersler.
    summary: 'Eşitmə məhdudiyyətli insanlar üçün peşə təlimləri və işə hazırlıq.',
    body: [
      'Birlik eşitmə və nitq məhdudiyyətli insanların peşəyə yiyələnməsinə və işlə təmin olunmasına çalışır.',
      '“Nar” ilə birgə “Təlim məktəbi” layihəsində 45 iştirakçı 4 ay ərzində aşpaz, şirniyyat ustası və motorçu ixtisaslarını öyrənib, onların bir neçəsi işlə təmin olunub.',
      '2024-cü ildə Sosial Xidmətlər Agentliyinin Peşə-əmək Reabilitasiyası Mərkəzi ilə əməkdaşlıq müqaviləsi imzalanıb: eşitmə və nitq məhdudiyyətli şəxslər “Modelyer-dizayner” peşə hazırlığı proqramlarına cəlb olunur.',
    ],
    offers: [
      'Peşə kursları: aşpaz, şirniyyat ustası, motorçu',
      '“Modelyer-dizayner” peşə hazırlığı',
      'İşlə təmin olunmağa dəstək',
    ],
    audience: [
      'Eşitmə və nitq məhdudiyyətli gənclər və böyüklər',
      'Onları işə götürmək istəyən şirkətlər',
      'Peşə təlimində tərəfdaş olmaq istəyən qurumlar',
    ],
    cover: NM.telimKitchen,
    gallery: [NM.telimCake, NM.telimMotor, NM.telimGroup, NM.modelyer],
    relatedProjects: [],
    relatedNews: ['telim-mektebi-yekunlari', 'nar-telim-mektebi-yeni-merhele', 'pese-emek-reabilitasiya-merkezi-ile-muqavile'],
    cta: { label: 'Təlimə yazılın', href: '/qosul?forma=istirak' },
    status: 'verified',
    sources: [S.narTelimStart, S.narTelimYekun, S.qhtPerm2024],
  },
  {
    slug: 'sosial-layiheler',
    title: 'Sosial layihələr',
    summary: 'Lüğətdən səhnəyə: eşitmə məhdudiyyətli insanların ictimai həyatda iştirakını genişləndirən layihələr.',
    body: [
      'Birliyin ən uzunmüddətli sosial layihəsi 2019-cu ildə Heydər Əliyev Fondunun “Regional İnkişaf” İctimai Birliyinin “Sosial layihələr” müsabiqəsində qalib gələn “Doğma jest dili”dir. Layihənin məqsədi eşitmə və nitq məhdudiyyətli insanların əmək fəaliyyətinə qoşulma imkanlarını artırmaq və ətrafdakılarla ünsiyyətini asanlaşdırmaqdır.',
      'Birlik mədəni inteqrasiya təşəbbüslərində də iştirak edir: 2026-cı ilin iyununda keçirilən Eşitmə Məhdudiyyətli Şəxslərin II Mədəniyyət Festivalında eşitmə və nitq məhdudiyyətli uşaq və gənclərin musiqi, rəqs və səhnə çıxışları nümayiş olunub.',
    ],
    offers: [
      'Uzunmüddətli rəqəmsal layihələr (Doğma jest dili, Jestdili.az)',
      'Mədəni və yaradıcı tədbirlərdə iştirak və dəstək',
      'İdman və digər qurumlarla əməkdaşlıq',
    ],
    audience: [
      'Eşitmə məhdudiyyətli uşaq, gənc və böyüklər',
      'Birgə layihə həyata keçirmək istəyən təşkilatlar və şirkətlər',
      'Könüllülər',
    ],
    cover: M.festivalEnsemble,
    relatedProjects: ['ii-medeniyyet-festivali', 'dogma-jest-dili'],
    relatedNews: ['ii-medeniyyet-festivalindan-goruntuler', 'karate-memorandumu', 'deflimpiya-komitesi-ile-memorandum'],
    cta: { label: 'Tərəfdaş olun', href: '/qosul?forma=terefdas' },
    status: 'verified',
    sources: [S.jdStart2019, S.igFestival, S.igDostTv],
  },
  {
    slug: 'maariflendirme',
    title: 'Maarifləndirmə',
    summary: 'İşarət dili, eşitmə məhdudiyyətli insanların hüquqları və imkanları barədə ictimai müzakirə.',
    body: [
      'Birlik televiziya və xəbər agentliklərində eşitmə məhdudiyyətli insanların informasiya və mədəniyyətə çıxışında qarşılaşdığı maneələrdən və onların həlli yollarından danışır.',
      '2026-cı ildə Birliyin sədr müavini Heydər Rəhimli İctimai Televiziyanın “Sabahın xeyir, Azərbaycan” verilişində və AZƏRTAC-a müsahibəsində işarət dilinin tanınmasının əhəmiyyətindən, təhsil, idman, mədəniyyət və peşə sahələrində imkanların genişlənməsinin vacibliyindən bəhs edib.',
    ],
    offers: [
      'Media çıxışları və müsahibələr',
      'İşarət dili və inklüzivlik mövzusunda məlumat materialları',
      'Jestdili.az-da Azərbaycan İşarət Dili haqqında yazılar',
    ],
    audience: [
      'Jurnalistlər və media qurumları',
      'Dövlət və ictimai qurumlar',
      'Geniş ictimaiyyət',
    ],
    cover: NM.jdTalk,
    relatedProjects: [],
    relatedNews: ['itv-sabahin-xeyir-azerbaycan', 'azertac-musahibe-heyder-rehimli', 'deflimpiya-komitesi-dost-tv'],
    cta: { label: 'Bizimlə əlaqə saxlayın', href: '/elaqe' },
    status: 'verified',
    sources: [S.igItv, S.igAzertag, S.azertag],
  },
];
