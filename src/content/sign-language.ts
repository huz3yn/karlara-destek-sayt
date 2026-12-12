import type { FaqItem } from './types';
import { S } from './sources';

const JD = 'https://jestdili.az';

/** Paraphrased from jestdili.az "Azərbaycan İşarət Dili (azjd) haqqında", 10.01.2022 */
export const aboutSignLanguage = {
  lead:
    'Azərbaycan İşarət Dili Azərbaycanda yaşayan eşitmə və nitq məhdudiyyətli insanların ünsiyyət üçün istifadə etdiyi, öz söz ehtiyatı və qrammatikası olan milli dil sistemidir.',
  parts: [
    {
      title: 'Əllər, üz və bədən birlikdə danışır',
      text: 'İşarə yalnız əl hərəkəti deyil. Mənanı əllərin forması və hərəkəti ilə yanaşı üz ifadəsi, dodaq hərəkəti və bədənin mövqeyi birlikdə ötürür.',
    },
    {
      title: 'Öz qrammatikası olan müstəqil dil',
      text: 'Azərbaycan işarət dilinin qrammatikası şifahi Azərbaycan dilinin qrammatikasından çox fərqlidir. O, rus işarət dili ilə oxşardır və MDB ölkələrinin işarət dillərinin təsirini daşıyır.',
    },
    {
      title: 'Barmaq əlifbası: daktilologiya',
      text: 'İşarət dilinin ayrıca hissəsi olan daktilologiyada hər barmaq simvolu milli əlifbanın bir hərfini göstərir. Adlar və xüsusi terminlər çox vaxt hərf-hərf göstərilir.',
    },
  ],
  rights: [
    {
      text: 'Azərbaycan 2009-cu ildə işarət dillərinin istifadəsini tanıyan və təşviq edən BMT-nin Əlilliyi olan Şəxslərin Hüquqları haqqında Konvensiyasını ratifikasiya edib.',
      source: S.jdAzjd,
    },
    {
      text: 'Birliyin sədr müavini Heydər Rəhimlinin AZƏRTAC-a dediyinə görə, işarət dili qanunvericilikdə edilmiş dəyişikliklərlə 2025-ci ildən tanınır və bu, inteqrasiya istiqamətində ən mühüm addımlardan biridir.',
      source: S.azertag,
    },
  ],
};

/** The Azerbaijani alphabet: 32 letters, matching the 32 handshapes counted on jestdili.az */
export const alphabet = [
  'A', 'B', 'C', 'Ç', 'D', 'E', 'Ə', 'F', 'G', 'Ğ', 'H', 'X', 'I', 'İ', 'J', 'K',
  'Q', 'L', 'M', 'N', 'O', 'Ö', 'P', 'R', 'S', 'Ş', 'T', 'U', 'Ü', 'V', 'Y', 'Z',
];

/** Deep links into jestdili.az. Category links use the platform's own IDs (checked 2026-12-12). */
export const jestdiliLinks = {
  home: `${JD}/az`,
  dictionary: `${JD}/az/lugat?tab=all`,
  alphabet: `${JD}/az/lugat?tab=alphabet`,
  compare: `${JD}/az/muqayise`,
  news: `${JD}/az/xeberler`,
  categories: [
    { label: 'Gündəlik ifadələr və etiket', href: `${JD}/az/lugat/221c5ebb-df56-4059-81c9-81ce32b60914` },
    { label: 'Hisslər və emosiyalar', href: `${JD}/az/lugat/708b71a1-fd6a-41a0-8da5-e3f4b738382b` },
    { label: 'Bədən üzvləri', href: `${JD}/az/lugat/841b61b7-dc0b-4e82-bce6-7beb5a060403` },
    { label: 'Geyim və aksessuarlar', href: `${JD}/az/lugat/7dad7959-0902-4ee5-836a-2e831ec3cfa9` },
    { label: 'Məişət və ev əşyaları', href: `${JD}/az/lugat/899dfcb1-4177-46dc-8b1c-899b0beccdf2` },
    { label: 'Təbiət və ekologiya', href: `${JD}/az/lugat/40fcac03-2aea-4a36-852c-937a5bf7f2c2` },
    { label: 'İncəsənət və mədəniyyət', href: `${JD}/az/lugat/886af907-9605-49c3-a251-54ab7fb88212` },
    { label: 'Bitkilər və flora', href: `${JD}/az/lugat/0621ff77-eb12-4f41-9353-9ea6d52454f1` },
  ],
};

/** Videos published by the organization. Each has a written summary as a text alternative. */
export const videos = [
  {
    title: 'Jestdili.az III mərhələ: pərdəarxası',
    date: '2026-06-25',
    href: 'https://www.instagram.com/karlaradestek.az/reel/DaAm_f5Nkx-/',
    summary:
      'Lüğət üçün yeni maarifləndirici videoların çəkiliş prosesi. Layihə “Nar”ın maliyyə dəstəyi ilə həyata keçirilir.',
  },
  {
    title: 'İTV, “Sabahın xeyir, Azərbaycan”',
    date: '2026-05-27',
    href: 'https://www.instagram.com/karlaradestek.az/reel/DY179u1tp-r/',
    summary:
      'Heydər Rəhimli işarət dili ilə bağlı maneələrdən, informasiya və mədəniyyətə çıxış imkanlarından və II Mədəniyyət Festivalından danışır.',
  },
  {
    title: 'DOST TV, “İdmançının dostu”',
    date: '2026-04-29',
    href: 'https://www.instagram.com/karlaradestek.az/reel/DXuK5fXgjzG/',
    summary: 'Azərbaycan Deflimpiya Komitəsinin fəaliyyəti və cüdoçu Coşqun Əliyevin nailiyyətləri haqqında veriliş.',
  },
];

export const signLanguageFaq: FaqItem[] = [
  {
    q: 'Jestdili.az-dan istifadə ödənişlidir?',
    a: 'Xeyr. Jestdili.az Azərbaycan jest dilini istənilən yerdə və vaxtda tamamilə pulsuz öyrənməyə imkan verir.',
    sources: [S.jdRenew2024],
  },
  {
    q: 'Lüğətdə neçə söz var?',
    a: '2024-cü il yenilənməsində 4000 sözün video tərcüməsi və 500 cümlə nümunəsi elan olunub. Platformanın ana səhifəsindəki sayğac 12 dekabr 2026-cı il tarixinə 3 266 söz və 45 kateqoriya göstərir. Ən dəqiq rəqəm üçün jestdili.az-a baxın.',
    sources: [S.jdRenew2024, S.jdHome],
  },
  {
    q: 'Azərbaycan işarət dili beynəlxalq işarət dili ilə eynidirmi?',
    a: 'Xeyr, bunlar fərqli dillərdir. Jestdili.az-ın “Müqayisə” bölməsində hər iki dildə videosu olan sözləri yan-yana görmək mümkündür.',
    sources: [S.jdHome],
  },
  {
    q: 'İşarət dili şifahi Azərbaycan dilinin hərf-hərf tərcüməsidir?',
    a: 'Xeyr. Azərbaycan işarət dilinin öz qrammatikası var və o, şifahi dilin qrammatikasından çox fərqlidir. Barmaq əlifbası isə əsasən adlar və xüsusi terminlər üçün istifadə olunur.',
    sources: [S.jdAzjd],
  },
  {
    q: 'Lüğət kimlər üçün hazırlanıb?',
    a: 'Eşitmə və nitq məhdudiyyətli insanlar, onların yaxınları, bu insanlarla işləyən surdotərcüməçi, surdoloq, müəllim və loqopedlər, eləcə də işarət dilini öyrənmək istəyən hər kəs üçün.',
    sources: [S.jdNar2021, S.jdHome],
  },
];

export const involvementFaq: FaqItem[] = [
  {
    q: 'Könüllü olmaq üçün işarət dilini bilməliyəm?',
    a: 'Formada işarət dilini hansı səviyyədə bildiyinizi və hansı bacarıqlarla kömək edə biləcəyinizi qeyd edin. Birlik müraciətinizə baxıb sizə uyğun iş olub-olmadığını bildirəcək.',
  },
  {
    q: 'Müraciətimə nə vaxt cavab verilir?',
    a: 'Müraciətlər Birliyə çatdırılır və ona baxılandan sonra qeyd etdiyiniz əlaqə vasitəsi ilə cavab verilir. Təcili məsələlər üçün Instagram səhifəsinə yazın.',
  },
  {
    q: 'Şirkətimiz necə tərəfdaş ola bilər?',
    a: 'Tərəfdaşlıq formasını doldurun: hansı layihəyə və ya istiqamətə dəstək vermək istədiyinizi yazın. “Nar”ın Jestdili.az layihəsinə dəstəyi uzunmüddətli tərəfdaşlığın nümunəsidir.',
  },
  {
    q: 'Saytdan ianə etmək mümkündür?',
    a: 'Hazırda sayt vasitəsilə ianə qəbul edilmir. Birlik rəsmi ödəniş məlumatlarını təsdiqlədikdən sonra bu imkan əlavə oluna bilər. Dəstək olmaq istəyirsinizsə, tərəfdaşlıq formasından yazın.',
  },
];
