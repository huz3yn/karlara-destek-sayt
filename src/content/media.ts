import type { Media } from './types';
import { S } from './sources';

/**
 * Photographs come from the organization's own Instagram posts and were saved
 * with the site owner's approval on 2026-12-12 (see scripts/build-media.mjs).
 * Close-ups of children were left out on purpose. Replace with original,
 * full-resolution files from the organization when they are available.
 */
export const M = {
  festivalApplause: {
    src: '/media/festival-alqis.jpg', width: 1074, height: 732,
    alt: 'Gənc ifaçılar səhnədə əllərini yuxarı qaldırıb salamlayır, ön planda tamaşaçıların qaldırılmış əlləri görünür',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '55% 40%',
  },
  festivalEnsemble: {
    src: '/media/festival-ansambl.jpg', width: 1074, height: 732,
    alt: 'Milli geyimli və səhnə kostyumlu iştirakçılar əllərində Azərbaycan bayraqları ilə səhnədə',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '50% 45%',
  },
  festivalBlueDance: {
    src: '/media/festival-reqs-mavi.jpg', width: 1074, height: 732,
    alt: 'Mavi milli geyimli rəqqaslar qollarını yuxarı açaraq səhnədə rəqs edir',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '50% 60%',
  },
  festivalDance: {
    src: '/media/festival-reqs.jpg', width: 1074, height: 732,
    alt: 'Ağ geyimli gənclərdən ibarət rəqs qrupu səhnədə müasir rəqs nömrəsi ifa edir',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '50% 55%',
  },
  festivalTroupe: {
    src: '/media/festival-truppa.jpg', width: 1074, height: 732,
    alt: 'Səhnə geyimində gənc aktyorlar və rəhbərləri çıxışdan sonra səhnədə yan-yana dayanıb',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '50% 35%',
  },
  festivalStage: {
    src: '/media/festival-sehne.jpg', width: 1074, height: 732,
    alt: 'Festivalın final səhnəsi: bütün iştirakçılar geniş səhnədə tamaşaçıları salamlayır',
    source: S.igFestival, context: 'II Mədəniyyət Festivalı, 4 iyun 2026', focus: '50% 60%',
  },
  itvInterview: {
    src: '/media/itv-musahibe.jpg', width: 640, height: 338,
    alt: 'Heydər Rəhimli İctimai Televiziyanın “Sabahın xeyir, Azərbaycan” verilişinin studiyasında',
    source: S.igItv, focus: '50% 40%',
  },
  dostTv: {
    src: '/media/dost-tv-idman.jpg', width: 640, height: 360,
    alt: 'DOST TV-nin “İdmançının dostu” verilişindən kadr: qonaq Azərbaycan bayrağı fonunda danışır',
    source: S.igDostTv, focus: '45% 40%',
  },
  azertagInterview: {
    src: '/media/azertag-musahibe.jpg', width: 298, height: 202,
    alt: 'Heydər Rəhimli AZƏRTAC-ın mikrofonu qarşısında müsahibə verir',
    source: S.igAzertag, focus: '45% 40%',
  },
  jestdiliNar: {
    src: '/media/jestdili-nar-loqolar.jpg', width: 360, height: 300,
    alt: 'Karlara Dəstək İctimai Birliyinin və “Nar”ın loqoları yan-yana',
    source: S.igJestdili3, focus: '50% 50%',
  },
} satisfies Record<string, Media>;

/** Photos supplied by the organization with its news archive (scripts/build-news-media.mjs). */
const X = '/media/xeberler/';
export const NM = {
  nurullayev: { src: X + 'nurullayev-videokonfrans.jpg', width: 251, height: 450, alt: 'Videokonfransın ekran görüntüsü: Razi Nurullayev, Kamran Abasov və digər iştirakçılar ayrı pəncərələrdə' },
  rusEviGroup: { src: X + 'rus-evi-qrup.jpg', width: 945, height: 630, alt: 'Bakıdakı Rus Evinin zalında təqdimat iştirakçıları birlikdə dayanıb', focus: '50% 45%' },
  rusEviSign: { src: X + 'rus-evi-surdotercume.jpg', width: 945, height: 630, alt: 'Jestdili.az loqosu olan ekran qarşısında çıxış və onun işarət dilinə tərcüməsi', focus: '50% 45%', context: 'Jestdili.az-ın Bakıdakı Rus Evində təqdimatı, 29.04.2022' },
  karate: { src: X + 'karate-sertifikat.jpg', width: 1000, height: 667, alt: 'Memorandum mərasimindən sonra rəsmilər və sertifikatlı gənc karateçilər birlikdə şəkil çəkdirir', focus: '50% 40%' },
  telegramBot: { src: X + 'telegram-bot-konfrans.jpg', width: 1200, height: 800, alt: 'Onlayn konfransın ekranı: işarə dilinin tanınma sistemi haqqında slayd və iştirakçıların video pəncərələri' },
  modelyer: { src: X + 'modelyer-dizayner-telim.jpg', width: 800, height: 600, alt: 'Modelyer-dizayner təliminin iştirakçıları və təşkilatçılar tikiş emalatxanasında' },
  deflimpiya: { src: X + 'deflimpiya-memorandum.jpg', width: 1600, height: 900, alt: 'Deflimpiya Komitəsi və “Karlara Dəstək” İctimai Birliyi arasında memorandumun imzalanması: imzalanmış sənədlər və tərəflərin birgə fotosu' },
  pema: { src: X + 'pema-muqavile.jpg', width: 1006, height: 690, alt: 'Peşə-əmək Reabilitasiyası Mərkəzində əməkdaşlıq müqaviləsini imzalayan tərəflər sənədləri göstərir' },
  jdTalk: { src: X + 'jestdili-teqdimat-cixis.jpg', width: 1280, height: 853, alt: 'Jestdili.az-ın təqdimatında natiq tribunadan çıxış edir, arxada “Nar” və RİİB bannerləri', context: 'Jestdili.az-ın təqdimatı, 23.09.2021' },
  jdHall: { src: X + 'jestdili-teqdimat-zal.jpg', width: 1280, height: 853, alt: 'Jestdili.az-ın təqdimatı: ekranda lüğətin ana səhifəsi, çıxış işarət dilinə tərcümə olunur, yanda “Nar” və RİİB bannerləri', focus: '50% 40%', context: 'Jestdili.az-ın təqdimatı, 23.09.2021' },
  jd2024Award: { src: X + 'jestdili-2024-mukafat.jpg', width: 1600, height: 1066, alt: 'Yenilənmiş Jestdili.az-ın təqdimatında iki kişi əl sıxışır, biri xatirə hədiyyəsi təqdim edir', focus: '50% 35%', context: 'Yenilənmiş Jestdili.az-ın təqdimatı, 28.02.2024' },
  jd2024Cert: { src: X + 'jestdili-2024-sertifikat.jpg', width: 900, height: 600, alt: 'Təqdimatda sertifikat və hədiyyə paketləri ilə gənclər səhnədə' },
  jd2024Talk: { src: X + 'jestdili-2024-cixis.jpg', width: 720, height: 480, alt: '“Ünsiyyət hər kəs üçün” yazılı ekran qarşısında iki natiq tamaşaçılara müraciət edir' },
  monitoring: { src: X + 'monitorinq-onlayn-gorus.jpg', width: 1280, height: 685, alt: 'Onlayn görüşün ekranı: iştirakçıların video pəncərələri' },
  telimMotor: { src: X + 'telim-mektebi-motorcu.jpg', width: 1280, height: 720, alt: 'Motorçu kursunun iştirakçıları emalatxanada açıq kapotlu avtomobilin mühərriki üzərində işləyir' },
  telimKitchen: { src: X + 'telim-mektebi-metbex.jpg', width: 1280, height: 720, alt: 'Ağ papaqlı iştirakçılar peşə məktəbinin mətbəxində şirniyyat hazırlayır', context: '“Nar” ilə “Təlim məktəbi”, şirniyyat kursu' },
  telimCake: { src: X + 'telim-mektebi-tort.jpg', width: 1280, height: 720, alt: 'Şirniyyat kursunun iştirakçıları hazırladıqları tortun ətrafında' },
  telimGroup: { src: X + 'telim-mektebi-qrup.jpg', width: 1280, height: 720, alt: 'Təlim iştirakçıları Bakı Dövlət Peşə Təhsil Mərkəzinin girişi önündə qrup şəklində' },
} satisfies Record<string, Media>;

export const festivalGallery: Media[] = [
  M.festivalApplause,
  M.festivalBlueDance,
  M.festivalEnsemble,
  M.festivalDance,
  M.festivalTroupe,
  M.festivalStage,
];
