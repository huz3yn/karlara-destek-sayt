import Image from 'next/image';
import Link from 'next/link';
import { HandHeart, Handshake, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { involvementFaq } from '@/content/sign-language';
import { formConfig, type FormKind } from '@/lib/forms';
import { pageMetadata } from '@/lib/seo';
import { M } from '@/content/media';

export const metadata = pageMetadata({
  title: 'Bizə qoşulun',
  description: 'Könüllü olun, tərəfdaşlıq təklif edin və ya təlim və tədbirlərə qoşulmaq üçün marağınızı bildirin.',
  path: '/qosul',
});

const kinds = ['konullu', 'terefdas', 'istirak'] as const satisfies readonly FormKind[];
const icons = { konullu: HandHeart, terefdas: Handshake, istirak: Sparkles } as const;
const who: Record<string, string> = {
  konullu: 'Vaxtını və bacarığını paylaşmaq istəyənlər üçün.',
  terefdas: 'Şirkətlər, universitetlər və ictimai qurumlar üçün.',
  istirak: 'İşarət dilini öyrənmək və tədbirlərdə olmaq istəyənlər üçün.',
};

type Props = { searchParams: Promise<{ forma?: string }> };

export default async function JoinPage({ searchParams }: Props) {
  const { forma } = await searchParams;
  const initial = kinds.find((k) => k === forma);

  return (
    <>
      <PageHero
        title="Bizə qoşulun"
        lead="Könüllü olmaq, tərəfdaşlıq təklif etmək və ya təlim və tədbirlərə qoşulmaq istəyirsinizsə, sizə uyğun yolu seçin və müraciət göndərin."
        crumbs={[{ label: 'Bizə qoşulun' }]}
        gesture="greet"
      />

      <section aria-labelledby="paths" className="pb-section">
        <div className="wrap">
          <h2 id="paths" className="sr-only">Qoşulma yolları</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {kinds.map((k) => {
              const Icon = icons[k];
              return (
                <li key={k}>
                  <Link href={`/qosul?forma=${k}#muraciet`} className="group flex h-full flex-col rounded-lg border border-line bg-surface p-7 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-ocean">
                    <Icon size={28} aria-hidden className="text-ocean" />
                    <span className="mt-6 font-display font-semibold text-h4">{formConfig[k].title}</span>
                    <span className="mt-2 text-body-sm text-ink-soft">{who[k]}</span>
                    <span className="mt-6 text-body-sm font-semibold text-ocean"><span className="draw-line pb-0.5">Formanı açın</span></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="muraciet" aria-labelledby="form-title" className="section scroll-mt-[var(--header-h)] bg-ice">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <h2 id="form-title" className="text-h2 tracking-display">Müraciət</h2>
              <p className="mt-4 max-w-[36ch] text-body text-ink-soft">Ulduzla işarələnən sahələr məcburidir. Müraciətiniz Birliyə çatdırılır.</p>
              <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-lg lg:block">
                <Image src={M.festivalEnsemble.src} alt={M.festivalEnsemble.alt} fill sizes="30vw" className="object-cover" style={{ objectPosition: M.festivalEnsemble.focus }} />
              </div>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm key={initial ?? 'none'} kinds={[...kinds]} initialKind={initial} />
          </div>
        </div>
      </section>

      <section aria-labelledby="jfaq" className="section">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="jfaq" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">Suallar</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6"><Accordion items={involvementFaq} /></div>
        </div>
      </section>
    </>
  );
}
