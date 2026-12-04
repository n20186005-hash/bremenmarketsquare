import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SightCards } from '@/components/NearbySights';
import { copy, nearbyMetadata, places, type Locale } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale }> };
export async function generateMetadata({ params }: Props) {
  return nearbyMetadata((await params).locale);
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = copy[locale];
  return <>
    <Header />
    <main>
      <section className="relative isolate overflow-hidden bg-slate-900 px-5 pb-14 pt-32 text-white sm:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/gallery/bremen-market-square%20(1).jpg" alt="" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="mx-auto max-w-6xl">
          <a className="underline underline-offset-4" href={`/${locale}`}>{t.home}</a>
          <h1 className="mt-4 font-display text-4xl font-semibold sm:text-6xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg">{t.intro}</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl space-y-12 px-5 py-12 sm:px-8">
        {[false, true].map((outer) => <section key={String(outer)}>
          <h2 className="mb-5 font-display text-3xl font-semibold">{outer ? t.beyond : t.center}</h2>
          <SightCards locale={locale} items={places.filter((p) => p.outer === outer)} />
        </section>)}
      </div>
    </main>
    <Footer />
  </>;
}
