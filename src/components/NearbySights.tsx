import { copy, nearbyPath, places, type Locale, type Place } from '@/lib/nearby';

export function SightCards({ locale, items }: { locale: Locale; items: Place[] }) {
  return <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((place) => <li key={place.slug} className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
      <a className="block h-full" href={nearbyPath(locale, place.slug)}>
        {/* Static export serves the local, sized WebP directly. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={place.image} alt="" width="720" height="405" loading="lazy" className="aspect-video w-full object-cover" />
        <div className="p-5">
          <h3 className="font-display text-xl font-semibold">{place.names[locale]}</h3>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>{place.stop}</p>
        </div>
      </a>
    </li>)}
  </ul>;
}

export default function NearbySights({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <section id="nearby" className="section-padding">
    <div className="mx-auto max-w-4xl">
      <h2 className="font-display text-3xl font-semibold sm:text-4xl">{t.homeNearby}</h2>
      <p className="my-5 text-lg" style={{ color: 'var(--text-secondary)' }}>{t.intro}</p>
      <SightCards locale={locale} items={places.slice(0, 3)} />
      <a className="mt-6 inline-block font-semibold underline underline-offset-4" href={nearbyPath(locale)}>{t.nearby}</a>
    </div>
  </section>;
}
