import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SightCards } from '@/components/NearbySights';
import { buildFaqJsonLd } from '@/lib/structured-data';
import { absoluteUrl } from '@/lib/site';
import { guide, sightType } from '@/lib/nearby/practical';
import { copy, nearbyMetadata, nearbyPath, placeDirections, placeMap, placeQuery, places, visitInfo, type Locale } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((p) => p.slug === slug);
  if (!place) notFound();
  return nearbyMetadata(locale, place);
}

const card = { background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' };
const link = 'font-medium underline underline-offset-4';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="space-y-4 rounded-xl border p-5 sm:p-8" style={card}>
    <h2 className="font-display text-2xl font-semibold">{title}</h2>
    {children}
  </section>;
}

export default async function SightPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = places.find((p) => p.slug === slug);
  if (!place) notFound();
  const t = copy[locale];
  const g = guide[locale];
  const name = place.names[locale];
  const [hours, admission] = visitInfo(place, locale);
  const duration = place.durationMinutes + g.durationUnit;
  const category = sightType(place, locale);
  const visitLink = place.practical?.url ?? place.source;
  const rating = place.rating;
  const score = rating && new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(rating.score);
  const reviewCount = rating && new Intl.NumberFormat(locale).format(rating.count);
  const map = placeMap(place);
  const walk = placeDirections(place, 'walking');
  const transit = placeDirections(place, 'transit');
  const related = place.related.map((id) => places.find((p) => p.slug === id)).filter((p) => p !== undefined);
  const approach = place.outer ? t.transit : t.walk;
  const faq = [
    { question: t.where, answer: `${name} · ${place.address}` },
    { question: t.how, answer: `${place.route[locale]} ${t.stop} · ${place.stop}` },
    { question: t.when, answer: hours },
    { question: t.price, answer: admission },
    place.localFaq[locale],
    { question: g.durationQuestion, answer: `${duration} · ${g.durationNote}` },
    { question: t.photoQuestion, answer: place.viewpoint[locale] },
    { question: t.nearbyQ, answer: related.map((p) => p.names[locale]).join(' · ') },
  ];
  const management = place.management;
  const url = absoluteUrl(nearbyPath(locale, slug));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url + '#attraction',
    name,
    description: place.text[locale],
    address: { '@type': 'PostalAddress', streetAddress: place.address.split(',')[0], addressLocality: 'Bremen', addressCountry: 'DE' },
    url,
    hasMap: map,
    image: absoluteUrl(place.image),
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faq)).replace(/</g, '\\u003c') }} />
    <Header />
    <main>
      <section className="relative isolate flex min-h-[28rem] items-end overflow-hidden bg-slate-900 px-5 pb-10 pt-28 text-white sm:px-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="absolute inset-0 -z-20 h-full w-full object-cover" src={place.image} alt="" fetchPriority="high" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/35" />
        <div className="mx-auto w-full max-w-5xl">
          <nav className="mb-5 flex flex-wrap gap-3 text-sm">
            <a className={link} href={`/${locale}`}>{t.home}</a>
            <span aria-hidden>›</span>
            <a className={link} href={nearbyPath(locale)}>{t.nearby}</a>
          </nav>
          <h1 className="font-display text-4xl font-semibold sm:text-6xl">{name}</h1>
          <p className="mt-3 text-xl font-medium">{place.tagline[locale]}</p>
          <p className="mt-4">{place.softHours?.[locale] ?? hours}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className={link} href={map}>{t.map}</a>
            <a className={link} href="#reviews">{rating ? `Tripadvisor ${score}/5 (${reviewCount})` : g.rating}</a>
          </div>
        </div>
      </section>
      <article className="mx-auto max-w-5xl space-y-7 px-5 py-10 sm:px-8">
        <Block title={t.about + name}>
          <p className="leading-relaxed">
            {management ? management.text[locale] : <><strong>{t.operator}</strong> · {place.operator}</>}
          </p>
          {management && <a className={link} href={management.url}>{place.operator}</a>}
        </Block>
        <Block title={g.intro}><p className="text-lg leading-relaxed">{place.text[locale]}</p></Block>
        <Block title={t.visit}>
          <p className="leading-relaxed">{place.localFaq[locale].answer}</p>
          <p><strong>{g.duration}</strong> · {duration}. {g.durationNote}</p>
        </Block>
        <Block title={g.features}>
          <p className="leading-relaxed">{place.features[locale]}</p>
        </Block>
        <Block title={t.basic}>
          <table className="w-full border-collapse text-start">
            <tbody>
              {[[g.category, category], [t.address, place.address], [t.stop, place.stop], [g.duration, duration], [t.operator, place.operator], [t.hours, hours], [t.tickets, admission]].map(([label, value]) => <tr key={label} className="border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                <th scope="row" className="w-2/5 py-3 pe-4 text-start align-top">{label}</th>
                <td className="py-3 align-top">{value}</td>
              </tr>)}
            </tbody>
          </table>
          <a className={link} href={place.source}>{t.official}</a>
        </Block>
        <Block title={t.hours}>
          <p>{hours}</p>
          <a className={link} href={visitLink}>{g.details}</a>
        </Block>
        <Block title={t.tickets}>
          <p>{admission}</p>
          <a className={link} href={visitLink}>{t.official}</a>
        </Block>
        <Block title={t.transport}>
          <p>{approach}</p>
          <p>{t.stop} · {place.stop}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a className={link} href={transit}>{t.directions}</a>
            <a className={link} href={walk}>{t.walking}</a>
          </div>
        </Block>
        <Block title={g.history}><p className="leading-relaxed">{place.history[locale]}</p></Block>
        <Block title={t.route}>
          <ol className="list-decimal space-y-3 ps-5">
            <li>{approach} <a className={link} href={place.outer ? transit : walk}>{place.outer ? t.directions : t.walking}</a></li>
            <li>{place.route[locale]} <a className={link} href={map}>{name}</a> · {place.address}</li>
            <li>{t.related} · {related.map((p, i) => <span key={p.slug}>{i > 0 && ' · '}<a className={link} href={nearbyPath(locale, p.slug)}>{p.names[locale]}</a></span>)}</li>
          </ol>
        </Block>
        <Block title={t.access}><p>{['out', 'outside', 'rail', 'park', 'chimes'].includes(place.kind) ? t.outdoor : t.indoor}</p></Block>
        <Block title={t.photoTip}>
          <p>{place.viewpoint[locale]}</p>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={place.image} alt={name} className="max-h-[36rem] w-full rounded-lg object-contain" loading="lazy" />
            <figcaption className="mt-2 text-sm">{name} · <a className={link} href={place.photo}>{t.attribution}</a></figcaption>
          </figure>
        </Block>
        <Block title={t.stay}><p>{place.outer ? t.transitStay : t.cityStay}</p></Block>
        <div id="reviews" className="scroll-mt-20">
          <Block title={t.reviews}>
            {rating && <div className="space-y-2">
              <p><strong>Tripadvisor {score}/5 ({reviewCount})</strong> · {g.reviewDate} <time dateTime={rating.recorded}>{rating.recorded}</time></p>
              {place.reviewSummary && <p>{place.reviewSummary[locale]}</p>}
              <a className={link} href={rating.url}>{g.localReview}</a>
            </div>}
            <p>{t.reviewsPrompt}</p>
            <a className={link} href={map}>{t.ratings}</a>
          </Block>
        </div>
        <Block title={t.faq}>
          <dl className="space-y-3">
            {faq.map(({ question, answer }) => <div key={question}><dt className="font-semibold">{question}</dt><dd className="mt-1">{answer}</dd></div>)}
          </dl>
        </Block>
        <Block title={g.finish}>
          <p>{place.address}</p>
          <iframe title={name} loading="lazy" className="h-64 w-full rounded-lg border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(placeQuery(place))}&output=embed`} referrerPolicy="no-referrer-when-downgrade" />
          <a className={link} href={map}>{t.map}</a>
        </Block>
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-semibold">{g.next}</h2>
          <SightCards locale={locale} items={related} />
          <a className={link} href={nearbyPath(locale)}>{t.nearby}</a>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
