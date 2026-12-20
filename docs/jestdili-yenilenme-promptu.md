# Jestdili.az-ın yenilənməsi üçün prompt (18.12.2026)

Bu mətn jestdili.az-ın kodu üzərində işləyən dizaynerə və ya AI agentinə (məsələn Claude Code) olduğu kimi verilir.

---

# Tapşırıq: Jestdili.az-ı “Karlara Dəstək” İctimai Birliyinin məhsulu kimi tanınan hala gətirmək

## Məqsəd
Jestdili.az öz kimliyini saxlamalıdır: adı, əl loqosu, əsas göy rəngi #1F3A80, lüğət funksiyaları.
Amma saytı açan adam bunun “Karlara Dəstək” İctimai Birliyinin layihəsi olduğunu dərhal hiss etməlidir.
Model: “endorsed brand”. Məhsul öz adı ilə yaşayır, ana təşkilatın vizual dilini daşıyır.
Ana saytın birəbir surəti OLMAMALIDIR.

## Skilllər: işin hər mərhələsində bunlardan istifadə et
İşə başlamazdan əvvəl bu skillləri yüklə və onların qaydalarına əməl et:
- frontend-design:frontend-design: dizayn planı üçün (rəng, tipoqrafiya, layout, prinsiplər) və şablon görünüşdən qaçmaq üçün. Kod yazmazdan əvvəl planı bu skillin “plan → brief-ə qarşı yoxla → qur → tənqid et” qaydası ilə hazırla.
- taste-skill:design-taste-frontend: səhifənin peşəkar şirkət saytı səviyyəsində olması üçün. Mətnin səsi, bir sistem, bərabər kənarlar, real fotolar. Skillin finish gate yoxlamasını real brauzerdə keçir.
- anti-ui-slop:anti-ui-slop: komponentlərin “AI-ın düzəltdiyi” kimi görünməməsi üçün. Dizayn müqaviləsi qur, bütün vəziyyətləri əhatə et (boş, yüklənir, xəta, hover, fokus). Yekun yoxlamanı (finish gate) keç.
- premium-frontend-ui:premium-frontend-ui: hərəkət, şüşə səthlər və performans qaydaları üçün. Yalnız transform/opacity animasiyası, hərəkəti azaltma rejiminə hörmət.
- web-design-guidelines:web-design-guidelines: hər mərhələnin sonunda UI-ı əlçatanlıq və veb interfeys qaydalarına görə yoxla.
- run: dəyişikliyi real brauzerdə işə salıb yoxla, masaüstü (1440px) və telefon (390px) skrinşotları ilə göstər.
- code-review və security-review: hər mərhələnin sonunda dəyişikliyi səhvlərə və təhlükəsizliyə görə yoxla.
Hər mərhələnin hesabatında hansı skilldən nə üçün istifadə etdiyini qısa yaz.

## 1-ci addım: analiz (heç nəyi dəyişməzdən əvvəl)
Jestdili.az-ın bütün səhifələrini yoxla:
- ana səhifə, Lüğət, söz səhifəsi, Müqayisə;
- Xəbərlər, xəbər səhifəsi;
- Giriş/Qeydiyyat, Profil (Sevimlilər/Yaddaş);
- Əlaqə və kurs forması.

Masaüstü (1440px) və telefon (390px) üçün ayrıca bax. Hər komponent üçün cədvəl çıxar: indiki görünüş → təklif → səbəb.

İndiki dizayn haqqında bilinənlər:
- şrift Montserrat, başlıq rəngi #1F3A80, düymələr 8px künc;
- header ağdır, naviqasiya adidir;
- hero-da solda başlıq, sağda loqonun ətrafında işarətçi fotoları;
- rəqəmlər bloku (45 / 3266 / 32), kateqoriyalar, xəbərlər, sonda kurs forması və WhatsApp.

Analizi mənə təqdim et və təsdiqimi gözlə.

## 2-ci addım: ana brendin (Karlara Dəstək) vizual dili, daşınacaq elementlər

### Rənglər
Jestdili-nin #1F3A80 rəngi əsas rəng olaraq qalır. Ana brendin palitrası onun ətrafında işlədilir:
- Navy 950 #0A1D3D: footer, tünd bölmələr
- Navy #102B55: tünd ankor
- Navy 700 #17407A
- Ocean #1769AA: linklər və interaktiv elementlər (hover #115385)
- Electric #319ED0: xətlər, vurğular
- Sky #83D5E8: tünd fonda vurğu
- Ice #E5F3FA: yumşaq bölmələr
- Cloud #F7FAFD: səhifə fonu
- Mətn: #172B45, ikinci dərəcəli #3F5670, meta #566C82
- Xətlər: #D6E4EF

Tünd bölmələrin fonu #0A1D3D → #102B55 gradientidir, içində yumşaq electric/sky işıq ləkələri olur.

### Tipoqrafiya
- Başlıqlar: Plus Jakarta Sans, 700–800 qalınlıq, sıx hərf aralığı (-0.02em … -0.035em).
- Mətn: Inter.
- Rus dili: Plus Jakarta Sans-da kiril yoxdur, RU başlıqlar üçün Manrope işlət.
- Manrope-da böyük “Ə” yoxdur, ona görə AZ üçün HEÇ VAXT Manrope işlətmə.
- Şrift dəyişikliyi razılaşdırılmasa, Montserrat qalsın, amma ölçü və qalınlıq ritmi ana sayta uyğunlaşsın.

### “Liquid glass” (ana saytın imza elementi)
- **Header:** yuxarıda üzən şüşə kapsul.
  - 56px hündürlük, tam yuvarlaq künclər, 6px daxili boşluq, 44px düymələr;
  - fon rgba(255,255,255,0.74), backdrop-filter: blur(20px) saturate(200%), nazik ağ kənar parıltısı.
- **Kartlar:** şüşə panel.
  - fon rgba(255,255,255,0.58), ağ gradient kənar xətti;
  - kölgə: 0 24px 48px -24px rgba(16,43,85,.38).
- **Düymələr:** kapsul (border-radius: 999px), minimum 44px hündürlük. Əsas düymə ocean göy, ikinci dərəcəli düymə şüşə.
- **Hover:** yüngül qalxma və parıltı. Animasiya yalnız transform və opacity ilə.
- **Ehtiyat variantlar:**
  - prefers-reduced-transparency, yüksək kontrast və backdrop-filter dəstəklənməyəndə şüşə yerinə bərk ağ/navy fon;
  - prefers-reduced-motion olduqda animasiya yoxdur.

### Barmaq izi motivi
Ana saytda hero və tünd bölmələrin fonunda incə, konsentrik barmaq izi xətləri var. Onlar dekorativdir və şəffaflığı aşağıdır.
- Bu motivi jestdili.az-ın hero-suna və tünd footer-inə incə şəkildə əlavə et.
- Dekorativ qatlar aria-hidden olsun və oxunaqlı rejimdə gizlənsin.

### Ana brendin imzası (endorsement)
- **Header:** loqonun yanında kiçik sətir "Karlara Dəstək İB layihəsi", Birliyin dəyirmi loqosu ilə.
- **Footer-in üstündə:** tünd navy zolaq "Jestdili.az, ‘Karlara Dəstək’ İctimai Birliyinin layihəsidir", Birliyin loqosu və Birliyin yeni saytına link.
- **Footer:** ana saytdakı kimi tünd navy gradient, sky vurğular, dil seçimi kapsul şəklində.
- **Hero:** "...Karlara Dəstək İctimai Birliyi tərəfindən hazırlanıb" cümləsi qalsın, "Karlara Dəstək" adı link olsun.

### İkonlar və hərəkət
- İkonlar lucide üslubunda, xətti (1.5–2px).
- Hərəkət qısa və yaylıdır, yalnız transform/opacity ilə.

## Toxunulmayacaqlar
- Lüğətin funksiyaları: axtarış, kateqoriyalar, video pleyer, Müqayisə, Giriş/Qeydiyyat, Profil.
- URL-lər, SEO, mövcud məzmun.
- İşarətçi videoları və fotoları dəyişdirilmir.
- HEÇ BİR yeni işarə dili jesti çəkmə və uydurma: dekorativ xətlər jest kimi görünməməlidir.
- karlaradestek.org domeninə HEÇ VAXT link vermə: hazırda qumar saytına yönləndirir. Birliyin yeni saytının ünvanını məndən soruş.

## Uyğunluq
- **Kurs forması:** jestdili.az-ın footer-indəki kurs forması Birliyin saytındakı "Dərslər" səhifəsi ilə ziddiyyət yaratmasın. İki fərqli qeydiyyat yeri olmasın, bunu analizdə ayrıca qeyd et.
- **Dillər:** AZ, EN, RU. Tərcümə hərfi yox, mənaca olsun.
- **Əlçatanlıq:** WCAG AA kontrast, klaviatura ilə tam istifadə, görünən fokus, 44px toxunma hədəfləri, videolarda alternativ mətn.

## İş qaydası
1. Analiz və dizayn planı, sonra mənim təsdiqim.
2. Bir səhifədə nümunə (ana səhifə), masaüstü və telefon skrinşotları ilə, sonra mənim təsdiqim.
3. Qalan səhifələr mərhələ-mərhələ, hər mərhələdə əvvəl/sonra skrinşotları.
4. Heç nəyi mənim icazəm olmadan commit və ya deploy etmə.
5. Mənim istəmədiyim heç bir yeni element və ya funksiya əlavə etmə. Təklifin varsa, ayrıca soruş.

## Qəbul meyarları
- Jestdili.az-ı açan adam bunun Karlara Dəstək-in layihəsi olduğunu 5 saniyə ərzində anlayır: header imzası, footer zolağı, ortaq rəng və şüşə dili.
- Jestdili öz loqosu, #1F3A80 rəngi və lüğət təcrübəsi ilə ayrıca məhsul kimi qalır.
- 320–1920px arası heç bir səhifə yana sürüşmür, konsolda xəta yoxdur.
- Yuxarıdakı bütün skilllərin yoxlamaları (finish gate, guidelines review, code review) keçib.
