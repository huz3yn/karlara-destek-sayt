# Karlara Dəstək saytı: qalan işlər

Son yenilənmə: 16.12.2026. Bu fayl saytın təhvilindən əvvəl görüləcək işlərin siyahısıdır.
Evdə (orijinal `huzeynlee` hesabı ilə) Claude-dan kömək istəyəndə bu faylı ona göstərin.

## Vəziyyət

- Faza 1–4 bitib: analiz, səhifələrin düzəlişi, tərəfdaşlar və portallar, üç dil (AZ, EN, RU). PR #1 merge olunub, sayt canlıdadır.
- **PR #2 açıqdır, merge gözləyir:** https://github.com/huzeynlee/karlara-destek-sayt/pull/2. Budaq `huz3yn/liquid-glass`. İçində:
  - liquid glass dizaynı bütün saytda (şüşə header, kartlar, formalar, footer, əlçatanlıq paneli);
  - iOS tipli seçim linzası menyularda;
  - header mətn ölçüsünə görə özünü uyğunlaşdırır, dil seçimi hər ölçüdə "AZ ⌄" düyməsidir;
  - əlçatanlıq düzəlişləri (rahat oxu, ən böyük mətn, telefon daşmaları);
  - performans düzəlişi: sürüşmə 60fps.
- **Backend: 1-ci addım bitib (hələ GitHub-da deyil).** Bütün səhifələr məzmunu yalnız `src/lib/content.ts` getter-ləri ilə oxuyur. Növbəti addımlar aşağıdadır.

## 1. Evdə görüləcəklər

- [ ] **PR #2-ni merge edin.** Fork-dan gələn PR-da Vercel əvvəlcədən önizləmə (preview) qurmur, ona görə yoxlama merge-dən sonra olur. Deploy uğursuz olsa, canlı sayt dəyişmir: Vercel əvvəlki işlək versiyanı saxlayır. Merge-dən sonra Vercel → Deployments bölməsində build-in uğurlu olduğuna baxın.
- [ ] **Brauzerdə yoxlayın:** ana səhifə, menyu, dil seçimi, telefonda burger menyu, sol aşağıdakı əlçatanlıq paneli.
- [ ] **Vercel planı.** Vercel-in pulsuz Hobby planı qaydalara görə yalnız şəxsi və qeyri-kommersiya istifadə üçündür. Qeyri-kommersiya təşkilatları üçün ayrıca bənd yoxdur. Vercel dəstəyinə yazıb Birliyin saytı üçün Hobby planının uyğun olduğuna yazılı təsdiq alın. Təsdiq olmasa, Pro plana keçmək lazımdır (aylıq ödəniş; qiyməti vercel.com/pricing-də).
- [ ] EN və RU mətnlərinə baxın. Düzəliş üçün fayllar:
  - interfeys (menyu, düymələr, formlar): `src/i18n/en.ts`, `src/i18n/ru.ts`
  - əsas məzmun: `src/content/i18n/en/core.ts`, `src/content/i18n/ru/core.ts`
  - xəbərlər: `src/content/i18n/en/news.ts`, `src/content/i18n/ru/news.ts`
  - dəyişiklikdən sonra yoxlama: `node scripts/check-i18n.mjs`
- [ ] Rəsmi mənbə ilə tutuşdurulmamış adlar:
  - rus yazılışı: Рахиля Гасратова, Джошгун Алиев;
  - rəsmi EN/RU adları: Peşə-əmək Reabilitasiyası Mərkəzi, Əmək Bazarı və Sosial Müdafiə üzrə Milli Observatoriya, ADA Universitetinin İT fakültəsi;
  - Nar-ın «Təlim Məktəbi» proqramının rusca adı.

## 2. Backend və admin panel (iş gedir)

Seçilən yol: **Payload CMS**. Elə bu Next.js layihəsinin içində işləyir və admin paneli hazır verir. Məlumat **Neon Postgres**-də (pulsuz plan: 1 GB), şəkillər **Vercel Blob**-da saxlanır. Domendən başqa heç nə almaq lazım deyil. Yeganə şərt Vercel planıdır, 1-ci bölməyə baxın.

Kod elə qurulur ki, baza qoşulmayanda sayt indiki məzmunla işləməyə davam etsin. Ona görə merge etmək təhlükəsizdir.

- [x] 1. Bütün məzmun getter-lərin arxasındadır (`src/lib/content.ts`).
- [ ] 2. Payload qurulması, kolleksiyalar (xəbərlər, tədbirlər, layihələr, fəaliyyətlər, tərəfdaşlar, komanda, tarixçə, mənbələr, şəkillər), AZ/EN/RU tərcümələri.
- [ ] 3. Mövcud məzmunu bazaya köçürən skript.
- [ ] 4. Admin panel: rollar (admin, redaktor), formadan gələn müraciətlər paneldə.
- [ ] 5. GitHub-a yeni PR.

**Backend PR-ı merge olunanda evdə ediləcəklər** (dəqiq addımlar və komandalar backend bitəndə bura yazılacaq):

- [ ] Vercel → Storage: **Neon** bazası yaradın (`DATABASE_URI` avtomatik əlavə olunur).
- [ ] Vercel → Storage: **Blob** yaddaşı yaradın (açar avtomatik əlavə olunur).
- [ ] Vercel → Settings → Environment Variables: `PAYLOAD_SECRET` (uzun təsadüfi açar).
- [ ] PR-ı merge edin, sonra köçürmə skriptini bir dəfə işə salın.
- [ ] `/admin` ünvanında ilk admin istifadəçini yaradın.

## 3. Sizdən gözlənilən məlumat

- [ ] **Domen.** İndi sayt karlaradestek.vercel.app ünvanındadır; canonical, sitemap və paylaşım linkləri bu ünvanı avtomatik götürür. karlaradestek.org qumar saytına yönləndirir, istifadə olunmur. Domen alınanda Vercel-də qoşulur və `NEXT_PUBLIC_SITE_URL=https://...` yazılır.
- [ ] **Google Search Console:** domen gələndən sonra sayt qeydiyyatdan keçirilir və `sitemap.xml` göndərilir.
- [ ] **Formlar** (Vercel → Settings → Environment Variables): `FORMS_WEBHOOK_URL` (və lazım olsa `FORMS_WEBHOOK_TOKEN`). Bu olmadan canlı saytda form "əlçatan deyil" cavabı verir. Backend qoşulandan sonra müraciətlər admin paneldə də görünəcək.
- [ ] **Admin istifadəçilər:** paneldə kimlər işləyəcək (ad, e-poçt, rol).
- [ ] **Chevir:** Heydər Rəhimlinin layihədəki rolu (açıq mənbələrdə yoxdur; "təsisçi" yazılmayıb). Backend-dən sonra admin paneldən yazıla bilər.
- [ ] **Ofis ünvanı** (Əlaqə səhifəsində xəritə ünvan olanda görünür).
- [ ] **@jestdili.az Instagram hesabının** onlara aid olduğunun təsdiqi.
- [ ] **Loqolar:** saytın loqosunun böyük faylı (indi yalnız 150 px var; 512 px ikon üçün lazımdır), Nar və bp loqoları.

## 4. Yoxlama (texniki)

- [ ] Səhv xəbər/layihə ünvanı (`/xeberler/olmayan`) 404 əvəzinə 200 qaytarır. Səbəb `src/app/[locale]/loading.tsx`-dir.
- [ ] Xəta səhifəsi (`src/app/[locale]/error.tsx`): dizayn və üç dildə mətn.
- [ ] Son əlçatanlıq yoxlaması: klaviatura ilə gəzmək və ekran oxuyucu etiketləri. Ölçülər, rejimlər və kontrast 16.12.2026-da yoxlanıb.
- [ ] Domen və webhook qurulandan sonra canlı saytda formların və paylaşım şəklinin yoxlanması.
- [ ] Safari və Firefox-da baxış. Yalnız Edge-də (Chromium) yoxlanıb; linzanın sınma effekti yalnız Chromium-dadır, digərlərində sadə şüşədir.
