# Karlara Dəstək saytı: qalan işlər

Son yenilənmə: 16.12.2026. Bu fayl saytın təhvilindən əvvəl görüləcək işlərin siyahısıdır.
Evdə (orijinal `huzeynlee` hesabı ilə) Claude-dan kömək istəyəndə bu faylı ona göstərin.

## Vəziyyət

- Faza 1–4 bitib: analiz, səhifələrin düzəlişi, tərəfdaşlar və portallar, üç dil (AZ, EN, RU). PR #1 merge olunub, sayt canlıdadır.
- **PR #2 merge olunub** (liquid glass dizaynı): https://github.com/huzeynlee/karlara-destek-sayt/pull/2. İçində:
  - liquid glass dizaynı bütün saytda (şüşə header, kartlar, formalar, footer, əlçatanlıq paneli);
  - iOS tipli seçim linzası menyularda;
  - header mətn ölçüsünə görə özünü uyğunlaşdırır, dil seçimi hər ölçüdə "AZ ⌄" düyməsidir;
  - əlçatanlıq düzəlişləri (rahat oxu, ən böyük mətn, telefon daşmaları);
  - performans düzəlişi: sürüşmə 60fps.
- **PR #3 açıqdır, merge gözləyir** (backend və admin panel): https://github.com/huzeynlee/karlara-destek-sayt/pull/3. Merge-dən əvvəl 2-ci bölmədəki addımlar.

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
