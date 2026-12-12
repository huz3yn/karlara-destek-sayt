import type { Source } from './types';

const A = '2026-12-12';

/** Every public source the site's facts come from. Accessed 2026-12-12. */
export const S = {
  igProfile: { label: 'Instagram: @karlaradestek.az', url: 'https://www.instagram.com/karlaradestek.az/', accessed: A },
  igJestdili3: { label: 'Instagram, 25.06.2026', url: 'https://www.instagram.com/karlaradestek.az/reel/DaAm_f5Nkx-/', accessed: A },
  igFestival: { label: 'Instagram, 17.06.2026', url: 'https://www.instagram.com/karlaradestek.az/p/DZsavccjS9m/', accessed: A },
  igAzertag: { label: 'Instagram, 07.06.2026', url: 'https://www.instagram.com/karlaradestek.az/p/DZSbwwlDV1_/', accessed: A },
  igItv: { label: 'Instagram, 27.05.2026', url: 'https://www.instagram.com/karlaradestek.az/reel/DY179u1tp-r/', accessed: A },
  igDostTv: { label: 'Instagram, 29.04.2026', url: 'https://www.instagram.com/karlaradestek.az/reel/DXuK5fXgjzG/', accessed: A },
  igUmidVarFestival: { label: 'Instagram: @umid_var, 04.05.2026', url: 'https://www.instagram.com/umid_var/p/DX7MONDjcTz/', accessed: A },
  azertag: {
    label: 'AZƏRTAC, 04.06.2026',
    url: 'https://azertag.az/ru/xeber/geidar_ragimli_integraciya_lyudei_s_narusheniem_sluha_v_obshchestvo_zametno_razvivaetsya-4242815',
    accessed: A,
  },
  jdHome: { label: 'jestdili.az', url: 'https://jestdili.az/az', accessed: A },
  jdPartnerKD: { label: 'jestdili.az: Karlara Dəstək İB', url: 'https://jestdili.az/az/emekdashlarimiz/partner-karlara-destek', accessed: A },
  jdStart2019: { label: 'jestdili.az, 16.12.2019', url: 'https://jestdili.az/az/xeberler/dogma-jest-dili-layihesinin-icrasina-baslanilib', accessed: A },
  jdNar2021: { label: 'jestdili.az, 05.03.2021', url: 'https://jestdili.az/az/xeberler/narin-desteyi-ile-dogma-jest-dili-veb-sayti-hazirlanacaq', accessed: A },
  jdProgress2021: { label: 'jestdili.az, 18.06.2021', url: 'https://jestdili.az/az/xeberler/dogma-jest-dili-veb-saytinin-hazirlanmasi-davam-etdirilir', accessed: A },
  jdAzjd: { label: 'jestdili.az, 10.01.2022', url: 'https://jestdili.az/az/xeberler/azerbaycan-isaret-dili-azjd-haqqinda', accessed: A },
  jdAwards2022: { label: 'jestdili.az, 20.12.2022', url: 'https://jestdili.az/az/xeberler/jestdiliaz-layihesi-yerli-ve-beynelxalq-mukafatlara-layiq-gorulub', accessed: A },
  jdRenew2024: { label: 'jestdili.az, 15.02.2024', url: 'https://jestdili.az/az/xeberler/jestdiliaz-sayti-tam-yenilendi', accessed: A },
  // News supplied by the organization ("KD- Veb sayt informasiya", 2026-12-12); original publications:
  azertagRusEvi: { label: 'AZƏRTAC, 29.04.2022', url: 'https://azertag.az/xeber/bakidaki_rus_evinde_karlara_destek_ictimai_birliyinin_layihesinin_teqdimati_olub-2115983', accessed: A },
  karateMemo: { label: 'Azərbaycan Milli Karate Federasiyası', url: 'https://az.karate.az/news/1106', accessed: A },
  apaTelegramBot: { label: 'APA, 24.06.2021', url: 'https://apa.az/social/esitme-ve-nitq-mehdudiyyetli-sexsler-ucun-proqram-teminati-ve-telegram-bot-hazirlanir-649765', accessed: A },
  narModelyer: { label: '“Nar”: modelyer-dizayner təlimləri', url: 'https://www.nar.az/news/nar-karlara-destek/', accessed: A },
  trendModelyer: { label: 'Trend, 14.10.2024', url: 'https://www.trend.az/azerbaijan/society/3956704.html', accessed: A },
  deflimpiyaMemo: { label: 'Azərbaycan Deflimpiya Komitəsi, 04.03.2024', url: 'https://www.deflimpiya.az/blog/deflimpiya-komitesi-ve-karlara-destek-ictimai-birliyi-arasinda-memorandum-imzalanib', accessed: A },
  narTelimYekun: { label: '“Nar”: layihənin yekunları', url: 'https://www.nar.az/news/narin-desteyi-ile-esitme-mehdudiyyetli-insanlar-artiq-pese-sahibleridir/', accessed: A },
  fbTelimYekun: { label: 'Facebook: “Təlim məktəbi” videosu', url: 'https://www.facebook.com/watch/?v=411159366254942', accessed: A },
  reportJestdili2021: { label: 'Report, 24.09.2021', url: 'https://report.az/en/education-and-science/azerbaijan-creates-first-online-sign-language-dictionary', accessed: A },
  dostGov: { label: 'DOST Agentliyi', url: 'http://dost.gov.az/', accessed: A },
  narTelimStart: { label: '“Nar”: təlimlərə start', url: 'https://www.nar.az/news/nar-esitme-mehdudiyyetli-insanlar-ucun-pese-telimlerine-baslayir/', accessed: A },
  narTelimPese: { label: '“Nar”: I mərhələnin yekunu', url: 'https://www.nar.az/news/nar-esitme-mehdudiyyetli-insanlarin-peseye-yiylenmesine-destek-olur/', accessed: A },
} satisfies Record<string, Source>;
