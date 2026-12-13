# Karlara Dəstək İctimai Birliyi: veb-sayt

Eşitmə məhdudiyyətli insanların sosial və mədəni inteqrasiyasına dəstək verən **“Karlara Dəstək” İctimai Birliyi** üçün hazırlanmış çoxsəhifəli veb-sayt. Əlçatanlıq əsas götürülüb, sayt Azərbaycan dilindədir, ingilis və rus versiyaları üçün yer ayrılıb.

**Canlı sayt:** https://karlara-destek-sayt.vercel.app

> Sayt Vercel-də yerləşir. GitHub-a hər yeni göndərişdən sonra avtomatik yenilənir. Birliyin köhnə domeni (karlaradestek.org) ələ keçirilib və Birliklə əlaqəsi olmayan sayta yönləndirir; bu layihə həmin domenə keçid vermir.

![Ana səhifə](docs/screenshots/home.jpg)

## Saytda nə var

**Ana səhifə.** Birliyin mesajı, missiyası, dörd fəaliyyət istiqaməti, Jestdili.az-ın hekayəsi, festival fotoları və son xəbərlər.

![Doğma Jest Dili, yol xəritəsi](docs/screenshots/home-flagship.jpg)

**İşarət dili.** Jestdili.az onlayn lüğətinə, barmaq əlifbasına və 8 kateqoriyaya birbaşa keçid. Ziyarətçi adını yazır və adının barmaq əlifbasının hansı hərfləri ilə göstərildiyini görür. Sayt işarə uydurmur: hər hərfin real işarəsi Jestdili.az-dadır.

| Jestdili.az bölməsi | Barmaq əlifbası |
|---|---|
| ![Jestdili.az](docs/screenshots/isaret-jd.jpg) | ![Barmaq əlifbası](docs/screenshots/isaret-alpha.jpg) |

**Layihələr və xəbərlər.** “Doğma Jest Dili” və II Mədəniyyət Festivalı ayrıca səhifələrdə. Xəbərlər arxivində 2019-dan bu günə 20 xəbər var, kateqoriya üzrə filtrlənir. Hər faktın altında mənbə linki göstərilir.

| Layihələr | Xəbərlər arxivi |
|---|---|
| ![Layihələr](docs/screenshots/layiheler.jpg) | ![Xəbərlər arxivi](docs/screenshots/xeberler-arxiv.jpg) |

![Xəbər səhifəsi](docs/screenshots/xeber-detal.jpg)

**Haqqımızda, Bizə qoşulun.** Missiya, baxış, dəyərlər, rəhbərlik və tərəfdaşlar. Könüllü, tərəfdaş və iştirakçı üçün ayrıca müraciət formaları var; səhv doldurulan sahə adı ilə göstərilir.

| Haqqımızda | Müraciət forması |
|---|---|
| ![Haqqımızda](docs/screenshots/haqqimizda.jpg) | ![Müraciət forması](docs/screenshots/qosul.jpg) |

**Əlçatanlıq paneli.** Mətn ölçüsü, yüksək kontrast, azaldılmış animasiya, aydın fokus və rahat oxu rejimi. Seçim brauzerdə yadda qalır. Telefonda “hərəkəti azalt” seçilibsə, animasiyalar özü sönür.

![Əlçatanlıq paneli](docs/screenshots/a11y.jpg)

**Mobil.** Tam ekran menyu, böyük düymələr, bir sütunda oxunan mətn.

![Mobil görünüş](docs/screenshots/mobil.jpg)

## Prinsiplər

- **Uydurma məlumat yoxdur.** Saxta sayğac, uydurma rəy, ehtimal olunan ünvan və telefon, ianə düyməsi yoxdur. Hər məzmun `verified` (mənbəsi var) və ya `needs-approval` (Birliyin təsdiqini gözləyir) kimi işarələnib.
- **Ləyaqət.** Mərhəmət yox, bərabərlik dili. Fotolarda uşaqların yaxın planı istifadə olunmayıb.
- **Əlçatanlıq:** WCAG 2.2 AA hədəfi. Əsas məzmuna keçid linki, görünən fokus, adlandırılmış formalar, klaviatura ilə idarə olunan menyu, qalereya və filtrlər.

## Texnologiya

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Motion. Şriftlər: Plus Jakarta Sans (başlıqlar) və Inter (mətn), hər ikisi bütün Azərbaycan hərflərini (Ə, Ğ, İ, ı, Ö, Ş, Ç, Ü) dəstəkləyir. Rəng palitrası: “Blue Horizon” (tünd göy, okean mavisi, səma mavisi).

```bash
npm install
npm run dev        # http://localhost:3100
npm run build && npm run start
npm run typecheck
```

`.env.example` faylını `.env.local` adı ilə kopyalayıb dəyərləri yazın.

| Dəyişən | Nə üçündür |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Kanonik linklər, sitemap və paylaşım şəkilləri üçün saytın ünvanı. Domen geri qaytarılana qədər karlaradestek.org yazılmamalıdır. |
| `FORMS_WEBHOOK_URL` | Müraciətlərin göndərildiyi ünvan (JSON POST): CRM, Make/Zapier, e-poçt. Boş olanda development rejimində müraciətlər `.data/submissions.jsonl` faylına yazılır, production-da forma “hazırda əlçatan deyil” cavabı verir. |
| `FORMS_WEBHOOK_TOKEN` | Webhook-a göndərilən istəyə bağlı token. |
| `NEXT_PUBLIC_SHOW_REVIEW_NOTES` | `false` olanda “təsdiq gözləyir” qeydləri gizlənir. |

Sayt Node serverində işləyir (formalar server tərəfində qəbul olunur), statik eksport deyil.

### Səhifələr

`/` · `/haqqimizda` · `/fealiyyetimiz` (+4) · `/layiheler` (+2) · `/isaret-dili` · `/xeberler` (+20 xəbər, filtr, tədbirlər) · `/qosul` (`?forma=konullu|terefdas|istirak`) · `/elaqe` · `sitemap.xml` · `robots.txt`

### Məzmun

Bütün mətn `src/content/*` qovluğundadır və yalnız `src/lib/content.ts` vasitəsilə oxunur; funksiyalar asinxrondur. CMS-ə (Sanity, Payload, Strapi, Directus) keçmək üçün həmin funksiyaların CMS-dən məlumat alıb `src/content/types.ts`-dəki tipləri qaytarması kifayətdir. Tarixi heç bir mənbədə olmayan arxiv xəbərləri `date: ''` ilə saxlanır və “Tarix dəqiqləşdirilir” kimi göstərilir.

Ofis ünvanı yazılan kimi (`src/content/site.ts`, `address`) “Əlaqə” səhifəsində xəritə görünür. Şəkillər `public/media/` qovluğundadır; orijinal fayllar repoya daxil edilməyib (`scripts/build-media.mjs`, `scripts/build-news-media.mjs` onları `assets-source/` qovluğundan hazırlayır).

### Dillər

`src/i18n/config.ts`: `az` işləyir, `en` və `ru` planlaşdırılıb. İnterfeys mətnləri `src/i18n/az.ts` faylındadır.

## Birlikdən gözlənilənlər

Loqonun vektor faylı, razılıq alınmış tam ölçülü fotolar, ofis ünvanı, Birliyin öz telefonu və e-poçtu, təsis ili və tarixçə, təklif olunan mətnlərin təsdiqi, domen və formalar üçün webhook. Ödəniş məlumatı təsdiqlənənə qədər ianə bölməsi bağlı qalır.

## Fotolar və mətnlər

Fotolar Birliyin Instagram səhifəsindən (@karlaradestek.az) və Birliyin təqdim etdiyi xəbər arxivindən götürülüb. Bütün hüquqlar müəlliflərinə və “Karlara Dəstək” İctimai Birliyinə məxsusdur.
