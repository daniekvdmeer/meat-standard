import Link from 'next/link';
import Image from 'next/image';
import { getCollections, formatPrice } from '@/lib/shopify';
import FadeIn from '@/components/FadeIn';
import ProductCard from '@/components/ProductCard';

export default async function HomePage() {
  const allCollections = await getCollections();
  const collections = allCollections.filter(
    (c) => c.handle.toLowerCase() !== 'homepage' && c.title.toLowerCase() !== 'homepage',
  );
  const featuredCollection = allCollections.find(
    (c) => c.handle.toLowerCase() === 'homepage' || c.title.toLowerCase() === 'homepage',
  );
  const featuredProducts = featuredCollection?.products.edges.map((e) => e.node) ?? [];

  const trustItems = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="trust-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2M3 12h2m14 0h2m-3.22-7.78-1.42 1.42M5.64 18.36l-1.42 1.42M18.36 18.36l1.42 1.42M5.64 5.64 4.22 4.22" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ),
      title: 'Gekoeld geleverd',
      text: 'Vakkundig verpakt op temperatuur',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="trust-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      ),
      title: 'Duidelijke herkomst',
      text: 'Transparant over oorsprong en productie',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="trust-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
      ),
      title: 'Bereidingsadvies',
      text: 'Vakkundige tips bij elk product',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="trust-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
        </svg>
      ),
      title: 'Premium kwaliteit',
      text: 'Geselecteerd door vakkundige slagers',
    },
  ];

  const reviews = [
    {
      name: 'Jeroen de Vries',
      text: 'De ribeye was uitzonderlijk van kwaliteit. Prachtige marmering, precies zoals ik het ken van een topslager. Snel geleverd en perfect verpakt.',
      rating: 5,
    },
    {
      name: 'Sandra Bakker',
      text: 'De vleesbox voor de BBQ was een schot in de roos. Alles was vers, goed verpakt en de hoeveelheden klopten perfect. Volgende week opnieuw besteld!',
      rating: 5,
    },
    {
      name: 'Mark Hendriks',
      text: 'Eindelijk een online slager die écht kwaliteit levert. Het vlees smaakt anders dan in de supermarkt — authentieker, voller. Aanrader.',
      rating: 5,
    },
  ];

  return (
    <div>

      {/* ── Hero ─────────────────────────────────── */}
      <section
        className="min-h-[92vh] flex flex-col justify-center relative overflow-hidden"
        style={{ backgroundColor: 'var(--charcoal)' }}
      >
        {/* subtle background grain */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 70% 30%, rgba(176,129,71,0.06) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(107,19,24,0.08) 0%, transparent 50%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-28">
          <div className="max-w-2xl">
            <p className="section-label mb-8">Premium Online Slager</p>

            <h1
              className="font-bold leading-[1.06] mb-7"
              style={{
                color: 'var(--cream)',
                fontFamily: 'var(--font-playfair)',
                fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              }}
            >
              Goed vlees.
              <br />
              <span style={{ color: 'rgba(242,234,217,0.75)' }}>Duidelijk verhaal.</span>
              <br />
              Direct thuisbezorgd.
            </h1>

            <div className="w-14 h-px mb-8" style={{ backgroundColor: 'var(--brass)' }} />

            <p
              className="text-lg leading-relaxed max-w-md mb-12"
              style={{ color: 'rgba(242,234,217,0.6)', fontFamily: 'var(--font-manrope)' }}
            >
              Slagerskwaliteit aan huis. Geselecteerd op kwaliteit, eerlijk geprijsd, direct van onze eigen slagerij naar uw deur.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/collecties" className="btn-primary">Bekijk assortiment</Link>
              <Link href="/collecties/boxen" className="btn-outline-light">Ontdek de boxen</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust bar ────────────────────────────── */}
      <section style={{ backgroundColor: 'var(--linnen)', borderBottom: '1px solid rgba(26,22,20,0.07)' }}>
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {trustItems.map((item) => (
              <FadeIn key={item.title} className="flex flex-col items-center text-center gap-3">
                {item.icon}
                <div>
                  <p
                    className="font-semibold text-sm mb-1"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-manrope)' }}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(26,22,20,0.5)' }}>
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categorieën ──────────────────────────── */}
      <section className="py-24" style={{ backgroundColor: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-14">
            <p className="section-label mb-3">Assortiment</p>
            <h2
              className="font-bold"
              style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Onze categorieën
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {collections.map((collection, i) => {
              const tileImage =
                collection.image?.url ??
                collection.products.edges[0]?.node.images.edges[0]?.node.url;
              const tileAlt =
                collection.image?.altText ??
                collection.products.edges[0]?.node.images.edges[0]?.node.altText ??
                collection.title;

              return (
                <FadeIn key={collection.id} delay={i * 60}>
                  <Link href={`/collecties/${collection.handle}`} className="category-tile block aspect-[3/2]">
                    {tileImage && (
                      <Image
                        src={tileImage}
                        alt={tileAlt ?? collection.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <div className="tile-line" />
                      <h3
                        className="font-bold text-xl leading-tight"
                        style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                      >
                        {collection.title}
                      </h3>
                      <p
                        className="text-xs tracking-[0.15em] uppercase mt-1"
                        style={{ color: 'rgba(242,234,217,0.45)', fontFamily: 'var(--font-mono)' }}
                      >
                        Bekijk →
                      </p>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Uitgelichte producten ─────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="py-24" style={{ backgroundColor: 'var(--linnen)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
              <div>
                <p className="section-label mb-3">Aanbevolen</p>
                <h2
                  className="font-bold"
                  style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                >
                  Uitgelicht
                </h2>
              </div>
              <Link href="/collecties" className="btn-outline-dark self-start sm:self-auto">
                Volledig assortiment
              </Link>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product, i) => (
                <FadeIn key={product.id} delay={i * 80}>
                  <ProductCard product={product} priority={i === 0} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Waarom MEAT STANDARD ──────────────────── */}
      <section className="py-24" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <p className="section-label mb-4">Onze belofte</p>
            <h2
              className="font-bold"
              style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Waarom MEAT STANDARD?
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ backgroundColor: 'rgba(242,234,217,0.07)' }}>
            {[
              {
                nr: '01',
                titel: 'Eigen verwerking',
                tekst: 'Ons vlees wordt in onze eigen slagerij verwerkt. Geen tussenhandel, geen compromissen. Van selectie tot levering hebben wij alles in eigen hand.',
              },
              {
                nr: '02',
                titel: 'Transparante herkomst',
                tekst: 'Wij weten precies waar ons vlees vandaan komt. Eerlijke producenten, korte ketens, heldere informatie. Zo hoort het te zijn.',
              },
              {
                nr: '03',
                titel: 'Slagerskwaliteit thuis',
                tekst: 'Hetzelfde vlees dat je vroeger bij de vakslager kocht, nu direct aan huis. Gekoeld bezorgd, vakkundig verpakt, raak klaar om te bereiden.',
              },
            ].map((p) => (
              <FadeIn key={p.nr} className="p-10 md:p-12" style={{ backgroundColor: 'var(--charcoal)' }}>
                <p className="section-label mb-7" style={{ color: 'rgba(176,129,71,0.5)' }}>{p.nr}</p>
                <h3
                  className="font-bold text-xl mb-5"
                  style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                >
                  {p.titel}
                </h3>
                <div className="w-8 h-px mb-5" style={{ backgroundColor: 'rgba(176,129,71,0.35)' }} />
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(242,234,217,0.5)', fontFamily: 'var(--font-manrope)' }}>
                  {p.tekst}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BBQ sectie ───────────────────────────── */}
      <section className="py-24" style={{ backgroundColor: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <p className="section-label mb-5">BBQ & Grill</p>
              <h2
                className="font-bold mb-6 leading-tight"
                style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              >
                De ultieme BBQ-beleving begint met goed vlees
              </h2>
              <div className="w-12 h-px mb-7" style={{ backgroundColor: 'var(--brass)' }} />
              <p className="text-base leading-relaxed mb-5" style={{ color: 'rgba(26,22,20,0.6)', fontFamily: 'var(--font-manrope)' }}>
                Van dikke ribeyes tot ambachtelijke grillworsten — ons BBQ-assortiment is samengesteld voor de serieuze grillmaster. Vakkundig gesneden, perfect in vetstructuur.
              </p>
              <p className="text-base leading-relaxed mb-10" style={{ color: 'rgba(26,22,20,0.6)', fontFamily: 'var(--font-manrope)' }}>
                Bestel onze complete BBQ-box en ga de laan op als een echte pitmaster. Alles in één pakket, direct thuisbezorgd.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/collecties/bbq" className="btn-primary">Bekijk BBQ</Link>
                <Link href="/collecties/boxen" className="btn-outline-dark">BBQ-boxen</Link>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div
                className="grid grid-cols-2 gap-4"
                style={{ fontFamily: 'var(--font-manrope)' }}
              >
                {[
                  { label: 'BBQ-producten', value: '29+' },
                  { label: 'Grillworsten', value: '6' },
                  { label: 'Complete boxen', value: '5+' },
                  { label: 'Jaar ervaring', value: '15+' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-8 flex flex-col justify-center"
                    style={{ backgroundColor: 'var(--charcoal)' }}
                  >
                    <p
                      className="font-bold mb-2"
                      style={{ color: 'var(--brass)', fontFamily: 'var(--font-playfair)', fontSize: '2.5rem' }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs tracking-[0.15em] uppercase" style={{ color: 'rgba(242,234,217,0.4)' }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Reviews ──────────────────────────────── */}
      <section className="py-24" style={{ backgroundColor: 'var(--linnen)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <p className="section-label mb-3">Klantbeoordelingen</p>
            <h2
              className="font-bold"
              style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            >
              Wat klanten zeggen
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <FadeIn key={review.name} delay={i * 80}>
                <div className="review-card h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <svg key={j} className="w-4 h-4" viewBox="0 0 20 20" fill="var(--brass)">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p
                    className="text-sm leading-relaxed flex-1 mb-5"
                    style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}
                  >
                    "{review.text}"
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-manrope)' }}
                  >
                    {review.name}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────── */}
      <section className="py-28" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="section-label mb-5">Klaar om te bestellen?</p>
            <h2
              className="font-bold mb-6 max-w-2xl mx-auto"
              style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Ontdek ons volledige assortiment premium vleeswaren
            </h2>
            <p
              className="text-base leading-relaxed max-w-lg mx-auto mb-12"
              style={{ color: 'rgba(242,234,217,0.5)', fontFamily: 'var(--font-manrope)' }}
            >
              Bestel voor maandag 12:00 en ontvang uw bestelling op woensdag. Gekoeld bezorgd, vakkundig verpakt.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/collecties" className="btn-primary">Bekijk alle producten</Link>
              <Link href="/collecties/boxen" className="btn-secondary">Bekijk vleesboxen</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
