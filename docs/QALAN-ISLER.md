# Karlara Dəstək saytı: qalan işlər

Son yenilənmə: 15.12.2026. Bu fayl saytın təhvilindən əvvəl görüləcək işlərin siyahısıdır.

## Vəziyyət

- Faza 1–4 bitib: analiz, səhifələrin düzəlişi, tərəfdaşlar və portallar, üç dil (AZ, EN, RU).
- EN və RU açıqdır (`src/i18n/config.ts`, `ready: true`): dil seçicisi canlı saytda görünür, hreflang və sitemap üç dili əhatə edir.
- Hamısı `fon-barmaq-izi` budağındadır. PR huzeynlee/karlara-destek-sayt reposuna açılıb: təsdiq (merge) olunanda yeni versiya yayımlanır.

## 1. Evdə, PR-dan əvvəl və ya sonra (sizin qərarınız)

- [ ] PR-a baxın və təsdiq edin (merge). Sayt Vercel-dədir (karlaradestek.vercel.app): merge-dən bir neçə dəqiqə sonra yeni versiya avtomatik çıxır. Vercel PR üçün ayrıca önizləmə linki də verir: merge-dən əvvəl ona baxa bilərsiniz.
- [ ] EN və RU mətnlərinə baxın. Düzəliş üçün fayllar:
  - interfeys (menyu, düymələr, formlar): `src/i18n/en.ts`, `src/i18n/ru.ts`
  - əsas məzmun: `src/content/i18n/en/core.ts`, `src/content/i18n/ru/core.ts`
  - xəbərlər: `src/content/i18n/en/news.ts`, `src/content/i18n/ru/news.ts`
  - dəyişiklikdən sonra yoxlama: `node scripts/check-i18n.mjs`
- [ ] Rəsmi mənbə ilə tutuşdurulmamış adlar:
  - rus yazılışı: Рахиля Гасратова, Джошгун Алиев;
  - rəsmi EN/RU adları: Peşə-əmək Reabilitasiyası Mərkəzi, Əmək Bazarı və Sosial Müdafiə üzrə Milli Observatoriya, ADA Universitetinin İT fakültəsi;
  - Nar-ın «Təlim Məktəbi» proqramının rusca adı.

## 2. Sizdən gözlənilən məlumat

- [ ] **Domen.** İndi sayt karlaradestek.vercel.app ünvanındadır; canonical, sitemap və paylaşım linkləri bu ünvanı avtomatik götürür. karlaradestek.org qumar saytına yönləndirir, istifadə olunmur. Öz domen alınanda Vercel-də domen qoşulur və `NEXT_PUBLIC_SITE_URL=https://...` yazılır.
- [ ] **Google Search Console:** domen gələndən sonra sayt qeydiyyatdan keçirilir və `sitemap.xml` göndərilir.
- [ ] **Formlar** (Vercel → Settings → Environment Variables): `FORMS_WEBHOOK_URL` (və lazım olsa `FORMS_WEBHOOK_TOKEN`). Bu olmadan canlı saytda form "əlçatan deyil" cavabı verir. Ünvan e-poçt xidməti, Google Sheets və ya başqa webhook ola bilər.
- [ ] **Chevir:** Heydər Rəhimlinin layihədəki rolu (açıq mənbələrdə yoxdur; "təsisçi" yazılmayıb).
- [ ] **Ofis ünvanı** (Əlaqə səhifəsində xəritə ünvan olanda görünür).
- [ ] **@jestdili.az Instagram hesabının** onlara aid olduğunun təsdiqi.
- [ ] **Loqolar:** saytın loqosunun böyük faylı (indi yalnız 150 px var; 512 px ikon üçün lazımdır), Nar və bp loqoları.

## 3. Faza 5: yoxlama (texniki)

- [ ] Səhv xəbər/layihə ünvanı (`/xeberler/olmayan`) 404 əvəzinə 200 qaytarır. Səbəb `src/app/[locale]/loading.tsx`-dir.
- [ ] Xəta səhifəsi (`src/app/[locale]/error.tsx`): dizayn və üç dildə mətn.
- [ ] Backend üçün hazırlıq: bəzi komponentlər məlumatı `src/content`-dən birbaşa götürür; hamısı `src/lib/content.ts` getter-lərinə keçirilməlidir.
- [ ] Son əlçatanlıq yoxlaması: klaviatura ilə gəzmək, kontrast, ekran oxuyucu etiketləri.
- [ ] Domen və webhook qurulandan sonra canlı saytda formların və paylaşım şəklinin yoxlanması.

## 4. Sonra

- [ ] Backend qoşulması (məzmun admin paneldən idarə olunsun). Məlumat artıq bir yerdən (`src/lib/content.ts`) oxunur, keçid ucuz olacaq.
