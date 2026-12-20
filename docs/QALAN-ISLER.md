# Karlara Dəstək saytı: qalan işlər

Son yenilənmə: 18.12.2026 (axşam). Bu fayl saytın təhvilindən əvvəl görüləcək işlərin siyahısıdır.
Evdə (orijinal `huzeynlee` hesabı ilə) Claude-dan kömək istəyəndə bu faylı ona göstərin.

> **Claude üçün:** işə başlamazdan əvvəl bu faylı bütünlüklə oxu. "Bu gün əlavə olunanlar" nəyin harada olduğunu, "Seçim gələndə" bölməsi isə istifadəçi "X-i seçdik" deyəndə addım-addım nə ediləcəyini göstərir. İstifadəçiyə işi yenidən izah etdirmə. Ümumi qaydalar 5-ci bölmədədir.

## Vəziyyət

- Faza 1–4 bitib: analiz, səhifələrin düzəlişi, tərəfdaşlar və portallar, üç dil (AZ, EN, RU). PR #1 merge olunub, sayt canlıdadır.
- **PR #2 merge olunub** (liquid glass dizaynı): https://github.com/huzeynlee/karlara-destek-sayt/pull/2. İçində:
  - liquid glass dizaynı bütün saytda (şüşə header, kartlar, formalar, footer, əlçatanlıq paneli);
  - iOS tipli seçim linzası menyularda;
  - header mətn ölçüsünə görə özünü uyğunlaşdırır, dil seçimi hər ölçüdə "AZ ⌄" düyməsidir;
  - əlçatanlıq düzəlişləri (rahat oxu, ən böyük mətn, telefon daşmaları);
  - performans düzəlişi: sürüşmə 60fps.
- **PR #3 merge olunub** (backend və admin panel): https://github.com/huzeynlee/karlara-destek-sayt/pull/3.
- **18.12.2026-nın işləri fork-a push edilib, PR hələ açılmayıb:** commit `5c445e1` (+ bu faylın yenilənməsi), `huz3yn/karlara-destek-sayt`, budaq `backend`. Sayta çatması üçün `huz3yn:backend → huzeynlee:main` PR-ı açılmalı və merge olunmalıdır (aşağıda "Evdə ilk iş").

## 0. Evdə ilk iş

1. [ ] **Əvvəl PR-ı açıb merge edin** ki, bu fayl və bugünkü işlər əsas repoya (`huzeynlee`) düşsün. Bunu etməsəniz evdəki kompüterdə köhnə versiya qalır:
   - brauzerdə https://github.com/huz3yn/karlara-destek-sayt → **Contribute → Open pull request** (`huz3yn:backend → huzeynlee:main`), sonra **Merge**;
   - və ya Claude-a deyin: `gh pr create --repo huzeynlee/karlara-destek-sayt --head huz3yn:backend --base main`.
2. [ ] Evdəki kompüterdə `git checkout main && git pull`. Claude-a deyin: "`docs/QALAN-ISLER.md`-ni oxu". Merge olunanda Vercel 4 yeni miqrasiyanı bazaya özü tətbiq edir: `site_texts`, `activities_gallery_news`, `submissions_course`, `courses`.
3. [ ] Merge-dən sonra canlı saytda `/api/seed` → "Köçür". Yeni "Sayt yazıları" bazaya düşür. Bu düymə mövcud məzmunun üzərinə **yazmır**: canlı baza 18.12-dən əvvəl doldurulubsa, bunları admin paneldə əl ilə yeniləyin:
   - Fəaliyyətlər → **Təlim**: yeni mətn (peşə təlimləri; kodda `src/content/activities.ts` → `telim`), qalereyaya 4 şəkil (`telim-mektebi-tort`, `telim-mektebi-motorcu`, `telim-mektebi-qrup`, `modelyer-dizayner-telim`), "Əlaqəli layihələr" boş, "Əlaqəli xəbərlər": `telim-mektebi-yekunlari`, `nar-telim-mektebi-yeni-merhele`, `pese-emek-reabilitasiya-merkezi-ile-muqavile`. EN/RU mətni `src/content/i18n/{en,ru}/core.ts`-dədir.
   - Digər fəaliyyətlərin "Əlaqəli xəbərlər"i: İşarət dili → `jestdili-az-iii-merhele-cekilisleri`, `jestdili-az-tam-yenilendi`, `isaret-dili-telegram-bot`; Sosial layihələr → `ii-medeniyyet-festivalindan-goruntuler`, `karate-memorandumu`, `deflimpiya-komitesi-ile-memorandum`; Maarifləndirmə → `itv-sabahin-xeyir-azerbaycan`, `azertac-musahibe-heyder-rehimli`, `deflimpiya-komitesi-dost-tv` (Maarifləndirmənin "Əlaqəli layihələr"i boş).
   - Sayt yazıları → `activities.description` = "Nə edirik" / "What we do" / "Что мы делаем".
4. [ ] Admin → **Kurslar**: real qrupları əlavə edin (bölmə boş başlayır; qrup yoxdursa Dərslər səhifəsi "Hazırda açıq qrup yoxdur" göstərir).

## Bu gün (18.12.2026) əlavə olunanlar: nə, harada

- **Chevir bölməsi** (ana səhifə, Jestdili bölməsindən sonra, ağ fon): `src/components/home/ChevirStory.tsx`, pəncərə `src/components/projects/ChevirPreview.tsx`, Chevir-in öz qeydə alınmış jestləri `ChevirHands.tsx` + `chevirAssets.ts` (uydurma jest yoxdur). "Pilot tərəfdaş olun" → chevirapp.com/#pilot.
- **Hamar sürüşdürmə** (Lenis 1.3.26): `src/components/motion/SmoothScroll.tsx`. Öz sürüşən hissələrdə `data-lenis-prevent`; yana sürüşən sıralarda `data-lenis-prevent-horizontal` (adi `data-lenis-prevent` siçan üstündə olanda səhifəni dayandırır).
- **"Təsdiq gözləyir" qeydləri silindi** (mətnlər admin paneldən yoxlanılacaq).
- **Admin formalarının yazarkən boşalması düzəldi** (`src/middleware.ts`: `kd-gate` kukisi yalnız səhifə yüklənəndə qoyulur).
- **Safari/Firefox-da menyu linzası** düz şüşə görünür (`NavLens.tsx`, `.kd-lens--plain`).
- **Sayt yazıları admin paneldə** (`src/payload/collections/Texts.ts`): bütün interfeys mətnləri AZ/EN/RU. Bazadakı mətn koddakı lüğətdən üstündür (`src/i18n/dictionaries.ts` → `loadEditedTexts`). **Diqqət:** kodda `src/i18n/*.ts` mətnini dəyişəndə bazada köhnə mətn qalırsa saytda köhnəsi görünür, onu admin → Sayt yazıları-da da dəyişin.
- **Kurslar:**
  - admin → Kurslar (`Courses`, `src/payload/collections/Content.ts`); oxuyan: `getCourses`/`getOpenCourses` (`src/lib/content.ts`). Koddakı nümunə qruplar yoxdur, saytda saxta qiymət görünməz.
  - **Dərslər səhifəsi** `/dersler` (`src/app/[locale]/dersler/page.tsx`): hero (qiymət, son qeydiyyat günü, son 7 gündə geri sayım), "Kursun sonunda bacaracaqsınız" (qrupun "Nə öyrənəcəksiniz" siyahısı; istifadəçi təsdiqləyib), "Kimlər üçün", qrup kartları, tünd bağlanış zolağı, suallar. Açıq qrup yoxdursa tünd zolaq "Hazırda açıq qrup yoxdur" yazır.
  - **Ana səhifədə üzən kart** (`CourseFloat.tsx`): kompüterdə kart, telefonda tək sətir; bağlananda 7 gün görünmür.
  - **Qeydiyyat forması** `/qosul?forma=istirak&kurs=<slug>` seçilmiş qrupu göstərir, kurs admin → Müraciətlər-də "Kurs qrupu" sahəsinə yazılır.
- **"Fəaliyyətimiz" açılan menyu** (siçanla hover, planşetdə ilk toxunuş, telefonda ox): içində 4 fəaliyyət, "Dərslər" və "Bütün fəaliyyətlər". Açılan siyahılar şüşədir.
- **Fəaliyyət səhifələri yenidən quruldu** (`src/app/[locale]/fealiyyetimiz/[slug]/page.tsx`): yığcam hero (foto yanda), təkliflər kart kimi, qalereya (tam ekran baxıcı, oxlar, sürüşdürmə), hər fəaliyyətin öz xəbərləri, şəkilli "Digər istiqamətlər", mənbələr səhifənin sonunda. Adminə fəaliyyətlər üçün "Qalereya" və "Əlaqəli xəbərlər" sahələri əlavə olundu. **Təlim** artıq kar insanlar üçün peşə təlimləridir; eşidənlər üçün işarət dili kursları yalnız Dərslər səhifəsindədir.
- **Responsivlik:** 9 səhifə × 320–1440px × 3 dil yoxlandı; planşet düzəlişləri edildi.
- **Rəhbərlik kartları üçün nümunə səhifəsi:** `/numune-rehberlik` (noindex, keçid yoxdur), 10 karusel variantı. Sifarişçi seçəndən sonra silinəcək (aşağıda A).
- Videolar (`docs/*.mp4`) gitə düşmür; sifarişçiyə göndərilib.

## Seçim gələndə nə edilməli

### A. Rəhbərlik karuseli: sifarişçi 1–10 arası nömrə seçəcək
Yer: **Haqqımızda səhifəsi** (`src/app/[locale]/haqqimizda/page.tsx`, indiki "Rəhbərlik" bölməsi `<section aria-labelledby="team">` əvəz olunur). Bir karusel: əvvəl rəhbərlik (sədr, müavin), sonra idarə heyəti; 10+ nəfərə hazırdır.

Variantların kodu `src/app/[locale]/numune-rehberlik/page.tsx`-dədir, hər biri `id="vN"` bölməsidir:

| № | Ad | Sıra komponenti | CSS sinifləri (`src/styles/globals.css`) |
|---|---|---|---|
| 1 | Şüşə lövhə | ScrollRow | .kd-person-reveal, .kd-person-plate, .kd-person-more, .kd-person-zoom |
| 2 | Göy örtük | ScrollRow | .kd-person-cover, .kd-person-cover__shade, .kd-person-cover__more, .kd-person-zoom |
| 3 | Kartdan çıxan foto | ScrollRow (`pt-20`) | .kd-person-pop, .kd-person-pop__photo, .kd-person-ring (foto `z-[3]`) |
| 4 | Tünd kart, işıq | ScrollRow | .kd-tile.kd-person-dark (başlıq `!text-white`) |
| 5 | Diqqət mərkəzi | ScrollRow (`kd-person-spot`) | .kd-person-spot, .kd-person-spot__item |
| 6 | Dəyirmi fotolar | ScrollRow | .kd-person-dot, .kd-person-dot__photo, .kd-person-dot__tip, .kd-person-ring |
| 7 | Mərkəzdəki kart önə çıxır | **CenterRow** | .kd-center-row, .kd-center-item |
| 8 | Geniş kart, foto solda | ScrollRow | .kd-person-split, .kd-person-bar, .kd-person-zoom |
| 9 | Kursora əyilən foto | ScrollRow | .kd-tile.kd-person-tilt |
| 10 | İki sıra | ScrollRow (`!grid grid-flow-col grid-rows-2 auto-cols-[...]`) | .kd-person-mini, .kd-person-mini__photo |

Hamısı .kd-person-photo (foto yoxdursa baş hərflər) və .kd-person-row istifadə edir.

Addımlar:
1. **Admin → Rəhbərlik (`Team`, `src/payload/collections/Content.ts`)** kolleksiyasına sahələr: `photo` (upload, media), `area` (iş sahəsi, localized text), `group` (select: `rehberlik` / `idare-heyeti`). Sonra `npm run migrate:create team_photo_area_group`, `npm run generate:types`.
2. `Person` tipi (`src/content/types.ts`) + `cmsTeam` (`src/lib/cms.ts`) + seed (`src/app/api/seed/route.ts`) + EN/RU overlay (`team` sıra ilə, `src/content/i18n/{en,ru}/core.ts`). İndiki `note` sahəsi iş sahəsi kimi istifadə olunurdu: `area`-ya köçürün.
3. Komponent `src/components/people/TeamCarousel.tsx`: seçilmiş bölmənin kart kodunu oradan götürün. `ScrollRow`/`CenterRow`-dakı "DESIGN SAMPLE" şərhlərini düzəldin (artıq əsl komponentdir).
4. Haqqımızda-da köhnə komanda kartlarını bu karusellə əvəz edin (başlıq `t.about.team`, ox etiketləri `t.common.previous/next`). JSON-LD (`member`) işləməyə davam etməlidir.
5. Seçilməyən variantların CSS-ini silin; `/numune-rehberlik` qovluğunu silin; `CenterRow` yalnız 7 seçiləndə qalır.
6. Fotolar admin paneldən yüklənir. Heydər Rəhimli üçün müvəqqəti foto: `public/media/rehberlik/heyder-rehimli-azertac.jpg` (istifadəçinin verdiyi AZƏRTAC fotosu; kəsimdə `object-position: 50% 28%`). Kamran Abasovun fotosu yoxdur (baş hərflər görünür).
7. **Heydər Rəhimlinin vəzifəsini istifadəçidən təsdiqlədin:** saytda "Sədr müavini", İctimai TV kadrında isə "Karlara Dəstək İctimai Birliyinin sədri" yazılıb.
8. Yoxlama: `npx tsc --noEmit`, `node scripts/check-i18n.mjs`, 320–1440px-də yana daşma yoxdur, oxlar və klaviatura işləyir, telefonda barmaqla sürüşür, hərəkəti azaltma rejimi.

### B. Kurslar
- Real qruplar admin → Kurslar-a yazılır (tarix, qiymət, yer sayı, "Nə öyrənəcəksiniz" 3 mövzu).
- **WhatsApp nömrəsi:** qrupda boş qalsa saytın WhatsApp-ı işlədilir, bu isə Jestdili.az-ın nömrəsidir (+994 55 999 88 77). Kurslar üçün başqa nömrə varsa, hər qrupa yazılsın.
- **Dərslər hero fotosu:** indi `NM.rusEviSign` (Jestdili təqdimatı, dərs deyil): `src/app/[locale]/dersler/page.tsx` → `const photo`. Real dərs fotosu gələndə dəyişin (ən yaxşısı: Sayt məlumatları → Səhifə şəkilləri-nə yeni sahə).

### C. Jestdili.az-ın yenilənməsi (ayrıca layihə)
Jestdili.az "Karlara Dəstək" brendinin məhsulu kimi görünməlidir (birəbir surət yox). Bunun üçün hazırlanmış prompt `docs/jestdili-yenilenme-promptu.md`-dədir. Jestdili.az-ın kodu bu repoda deyil.


## 1. Evdə görüləcəklər

- [x] **PR #2-ni merge edin.** Fork-dan gələn PR-da Vercel əvvəlcədən önizləmə (preview) qurmur, ona görə yoxlama merge-dən sonra olur. Deploy uğursuz olsa, canlı sayt dəyişmir: Vercel əvvəlki işlək versiyanı saxlayır. Merge-dən sonra Vercel → Deployments bölməsində build-in uğurlu olduğuna baxın.
- [ ] **Brauzerdə yoxlayın:** ana səhifə, menyu, dil seçimi, telefonda burger menyu, sol aşağıdakı əlçatanlıq paneli.
- [ ] **Vercel planı.** Vercel-in pulsuz Hobby planı qaydalara görə yalnız şəxsi və qeyri-kommersiya istifadə üçündür. Qeyri-kommersiya təşkilatları üçün ayrıca bənd yoxdur. Vercel dəstəyinə yazıb Birliyin saytı üçün Hobby planının uyğun olduğuna yazılı təsdiq alın. Təsdiq olmasa, Pro plana keçmək lazımdır (aylıq ödəniş; qiyməti vercel.com/pricing-də).
- [ ] EN və RU mətnlərinə baxın. Backend qoşulandan sonra məzmun mətnləri admin paneldən (dil menyusu ilə) düzəldilir; interfeys mətnləri və backend-dən əvvəlki vəziyyət üçün fayllar:
  - interfeys (menyu, düymələr, formlar): `src/i18n/en.ts`, `src/i18n/ru.ts`
  - əsas məzmun: `src/content/i18n/en/core.ts`, `src/content/i18n/ru/core.ts`
  - xəbərlər: `src/content/i18n/en/news.ts`, `src/content/i18n/ru/news.ts`
  - dəyişiklikdən sonra yoxlama: `node scripts/check-i18n.mjs`
- [ ] Rəsmi mənbə ilə tutuşdurulmamış adlar:
  - rus yazılışı: Рахиля Гасратова, Джошгун Алиев;
  - rəsmi EN/RU adları: Peşə-əmək Reabilitasiyası Mərkəzi, Əmək Bazarı və Sosial Müdafiə üzrə Milli Observatoriya, ADA Universitetinin İT fakültəsi;
  - Nar-ın «Təlim Məktəbi» proqramının rusca adı.

## 2. Backend və admin panel

**Hazırdır: PR #3** (`huz3yn/backend` budağı). Seçilən yol: **Payload CMS**. Bu CMS elə Next.js layihəsinin içində işləyir. Məlumat **Neon Postgres**-də saxlanır (pulsuz plan: 1 GB), şəkillər **Vercel Blob**-da. Domendən başqa heç nə almaq lazım deyil; yeganə şərt Vercel planıdır, 1-ci bölməyə baxın.

**Admin paneldə idarə olunanlar** (`/admin`):
- xəbərlər, layihələr, fəaliyyətlər, tədbirlər, tərəfdaşlar, platformalar, suallar, şəkillər;
- **Kurslar:** işarət dili kurslarının qrupları. Bu bölmə evdə boş başlayır, nümunə qruplar köçürülmür: real qrupları paneldə özün əlavə edirsən. Qrup olmayanda Dərslər səhifəsi "Hazırda açıq qrup yoxdur" yazır.
- **Sayt yazıları:** menyu, düymələr, başlıqlar, forma mətnləri və s. (318 mətn, üç dildə; {…} içindəki dəyişən yerləri panel qoruyur);
- rəhbərlik və tarixçə;
- "Sayt məlumatları": ad, missiya, dəyərlər, əlaqə kanalları, ofis ünvanı və səhifə şəkilləri (ana səhifə hero və digərləri);
- formalardan gələn müraciətlər.

Hər mətn üç dildədir. Tərcümə olmayan dil saytda azərbaycanca göstərilir. Ünvan (slug) başlıqdan avtomatik yaranır, tarixlər təqvimdən seçilir. Rollar: administrator və redaktor.

**Baza qoşulmayana qədər sayt indiki kimi işləyir.** Ona görə merge etmək təhlükəsizdir: yeni məzmun bazadan, baza yoxdursa koddakı fayllardan gəlir.

### Evdə ediləcəklər, bu sıra ilə

PR #2 (dizayn) artıq merge olunub. Bu addımlar backend PR-ı üçündür.

1. [ ] **Vercel → layihə → Storage → Create Database → Neon (Postgres).** Pulsuz planı seçin və layihəyə qoşun. Vercel `DATABASE_URL` dəyişənini özü əlavə edir.
2. [ ] **Vercel → Storage → Create → Blob.** Layihəyə qoşun; `BLOB_READ_WRITE_TOKEN` özü əlavə olunur.
3. [ ] **Vercel → Settings → Environment Variables** (Production və Preview üçün):
   - `PAYLOAD_SECRET`: uzun təsadüfi açar. Yaratmaq üçün: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `ADMIN_EMAIL`: ilk administratorun e-poçtu;
   - `ADMIN_PASSWORD`: ilk administratorun parolu (güclü olsun);
   - `ADMIN_PATH`: admin panelin gizli ünvanı, məsələn `idare-7k3pq9` (kiçik hərf, rəqəm, "-"; təxmin edilməyən bir şey seçin). Bu ünvanı bilməyən `/admin` yazanda "Səhifə tapılmadı" görür.

   Parolu heç vaxt koda yazmayın: repo açıqdır (public).
4. [ ] **Backend PR-ı merge edin.** Vercel build zamanı bazada cədvəlləri özü yaradır (`scripts/build.mjs` → `payload migrate`). Build-in uğurlu olduğuna Vercel → Deployments bölməsindən baxın.
5. [ ] **Admin panelə girin:** admin panel `saytın-ünvanı/<ADMIN_PATH>` ünvanındadır (məsələn `https://karlaradestek.vercel.app/idare-7k3pq9`). `/admin` heç vaxt açılmır, sizin üçün də. 3-cü addımdakı e-poçt və parolla daxil olun; hesab sayt ilk açılanda avtomatik yaradılır. Bu ünvanı əlfəcinlərə (bookmark) əlavə edin.
6. [ ] **Saytın ünvanında `/api/seed` səhifəsini açın və "Köçür" düyməsinə basın.** Bütün indiki məzmun və şəkillər üç dildə panelə köçür. Təkrar basmaq təhlükəsizdir.
7. [ ] **Parolu dəyişin:** paneldə sağ yuxarıda hesab → parol. Sonra `ADMIN_PASSWORD`-u Vercel-dən silə bilərsiniz.
8. [ ] **Digər istifadəçiləri əlavə edin:** İstifadəçilər → Yeni. Rol: Redaktor (məzmun) və ya Administrator.

**Təhlükəsizlik:**
- Admin panel yalnız gizli ünvanda işləyir: `/admin` hamıya, o cümlədən administratora, "Səhifə tapılmadı" göstərir. Payload-un API-si yalnız gizli ünvanı açmış brauzerə cavab verir.
- 5 səhv parol cəhdindən sonra hesab 15 dəqiqəlik kilidlənir.
- Giriş 8 saat sonra bitir; panel istifadə olunduqca uzanır.
- Giriş kukisi yalnız HTTPS ilə göndərilir. Admin səhifələri axtarış sistemlərində görünmür.

Gizli ünvanı və parolu yalnız etibar etdiyiniz şəxslərlə bölüşün. Ünvan yayılarsa, Vercel-də `ADMIN_PATH`-u dəyişib yenidən deploy edin: köhnə ünvan və köhnə icazələr işləməz olur.

Problem olarsa: deploy uğursuz olsa, canlı sayt dəyişmir, Vercel əvvəlki işlək versiyanı saxlayır. Bu faylı və Vercel-dəki xəta mətnini Claude-a göstərin.

### Texniki qeydlər (Claude üçün)

- Lokal iş: `npm run db:local` (Postgres 17, `.data/pg`) və `npm run dev`. Dəyişənlər üçün `.env.example`-ə baxın.
- Kolleksiyada sahə dəyişəndə: `npm run migrate:create <ad>`. Yaranan fayl `src/migrations`-a düşür və commit olunur. Vercel build zamanı tətbiq edir.
- Payload CLI `--disable-transpile` ilə işləyir: Node-un öz TypeScript dəstəyi. Payload-un tsx yükləyicisi Node 26-da undici ilə sınır.

## 3. Sizdən gözlənilən məlumat

- [ ] **Domen.** İndi sayt karlaradestek.vercel.app ünvanındadır; canonical, sitemap və paylaşım linkləri bu ünvanı avtomatik götürür. karlaradestek.org qumar saytına yönləndirir, istifadə olunmur. Domen alınanda Vercel-də qoşulur və `NEXT_PUBLIC_SITE_URL=https://...` yazılır.
- [ ] **Google Search Console:** domen gələndən sonra sayt qeydiyyatdan keçirilir və `sitemap.xml` göndərilir.
- [ ] **Formlar:** backend qoşulandan sonra müraciətlər admin paneldə (Müraciətlər) saxlanır, webhook məcburi deyil. Əlavə olaraq e-poçta və ya Google Sheets-ə də getsin istəsəniz: `FORMS_WEBHOOK_URL` (və lazım olsa `FORMS_WEBHOOK_TOKEN`).
- [ ] **Admin istifadəçilər:** paneldə kimlər işləyəcək (ad, e-poçt, rol).
- [ ] **Chevir:** Heydər Rəhimlinin layihədəki rolu (açıq mənbələrdə yoxdur; "təsisçi" yazılmayıb). Admin paneldə Platformalar → Chevir → "İnsanlar və rolları".
- [ ] **Ofis ünvanı:** admin paneldə Sayt məlumatları → Əlaqə → Ofis ünvanı. Ünvan yazılanda Əlaqə səhifəsində xəritə görünür.
- [ ] **@jestdili.az Instagram hesabının** onlara aid olduğunun təsdiqi.
- [ ] **Loqolar:** saytın loqosunun böyük faylı (indi yalnız 150 px var; 512 px ikon üçün lazımdır), Nar və bp loqoları.

## 4. Yoxlama (texniki)

- [ ] Səhv xəbər/layihə ünvanı (`/xeberler/olmayan`) 404 əvəzinə 200 qaytarır. Səbəb `src/app/[locale]/loading.tsx`-dir.
- [ ] Xəta səhifəsi (`src/app/[locale]/error.tsx`): dizayn və üç dildə mətn.
- [ ] Son əlçatanlıq yoxlaması: klaviatura ilə gəzmək və ekran oxuyucu etiketləri. Ölçülər, rejimlər və kontrast 16.12.2026-da yoxlanıb.
- [ ] Domen və webhook qurulandan sonra canlı saytda formların və paylaşım şəklinin yoxlanması.
- [ ] Safari və Firefox-da baxış. Yalnız Edge-də (Chromium) yoxlanıb; linzanın sınma effekti yalnız Chromium-dadır, digərlərində sadə şüşədir.

## 5. Ümumi qaydalar (Claude üçün)

- **Commit/push yalnız istifadəçi deyəndə.** Fork `huz3yn` → PR `huzeynlee`. Repo açıqdır: parol, gizli admin ünvanı (`ADMIN_PATH`), açarlar heç vaxt koda yazılmır (yalnız Vercel env və `.env.local`).
- **İstənməyən element əlavə etmə.** Öz təklifini ayrıca soruş (məs. telefonda yapışqan qeydiyyat düyməsi istifadəçi istəmədən əlavə edilib, silinib).
- "məncə" / "fikrimcə" ilə yazılan mesaj = əvvəl ekspert fikri, sonra təsdiq; digər mesajlar = birbaşa tapşırıq.
- Seçim nümunələrini skrinşot yox, canlı və ya interaktiv göstər (istifadəçi skrinşotla seçim etmək istəmir).
- Məlumat yalnız `src/lib/content.ts` getter-lərindən; yeni mətnlər `src/i18n` və ya `src/content`-ə (komponentdə hard-code yox). EN/RU tərcüməni Claude edir, mənaca.
- Azərbaycan İşarət Dilinin jestlərini uydurma və çəkmə. karlaradestek.org-a link vermə (qumar saytına yönləndirir). Heydər Rəhimlinin Chevir-dəki rolunu ("təsisçi" və s.) yazma.
- Yalnız transform/opacity animasiyası; hərəkəti azaltma rejiminə hörmət.
- Lokal: `npm run db:local` (Postgres 5433, kompüter yenidən başlayanda dayanır) + `npm run dev` (3100). Kompüterdə RAM azdır: bir brauzer, ağır yoxlamalar ardıcıl.
- Lokal baza dev rejimində "push" ilə sinxronlaşır: lokalda `npm run migrate` işə salma (data itkisi soruşur); yeni sahə üçün yalnız `migrate:create`, production özü tətbiq edir.
