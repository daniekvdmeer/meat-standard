import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getCollection, getCollections } from '@/lib/shopify';
import ProductCard from '@/components/ProductCard';
import FadeIn from '@/components/FadeIn';

const categoryMeta: Record<string, { claim: string; description: string; advice: string; adviceTitle: string }> = {
  rund: {
    claim: 'Het beste van rund',
    description: 'Ribeye, entrecote, biefstuk en meer. Geselecteerde rundvleeswaren van superieure kwaliteit, vakkundig verwerkt in onze eigen slagerij.',
    adviceTitle: 'Bereidingsadvies voor rundvlees',
    advice: 'Haal rundvlees minimaal 30 minuten voor bereiding uit de koelkast. Verhit een pan op hoog vuur en bak de steak kort aan beide zijden voor een mooie korst. Kerntemperatuur voor medium-rare: 55–58°C. Laat het vlees altijd 5 minuten rusten voor het aansnijden.',
  },
  varken: {
    claim: 'Ambachtelijk verwerkt varkensvlees',
    description: 'Van nek tot schenkel — vakkundig verwerkt varkensvlees voor elke gelegenheid. Eerlijk geprijsd, vol van smaak.',
    adviceTitle: 'Bereidingsadvies voor varkensvlees',
    advice: 'Varkensvlees is klaar bij een kerntemperatuur van 63–70°C. Laat het na bereiding even rusten. Nek en schouder zijn ideaal voor lang, laag garen. Schnitzels en koteletten zijn perfect voor een snelle bereiding in de pan of op de grill.',
  },
  kip: {
    claim: 'Vers, eerlijk en smaakvol',
    description: 'Eerlijk geteeld, vakkundig bereid. Kipproducten voor dagelijks gebruik en speciale momenten. Altijd vers bezorgd.',
    adviceTitle: 'Bereidingsadvies voor kip',
    advice: 'Kip is gaar bij een kerntemperatuur van 75°C. Nooit roze vlees of roze sappen serveren. Kip op kamertemperatuur laten komen voor bereiding. Kippendijen en -drumsticks geven meer smaak dan filet en zijn iets vergevingsgezinder bij bereiding.',
  },
  grillworsten: {
    claim: 'Geboren voor het vuur',
    description: 'Handgemaakte grillworsten met pure ingrediënten. Klaar voor de grill, de BBQ of de koekenpan. Smaak die je niet vergeet.',
    adviceTitle: 'Bereidingsadvies voor grillworsten',
    advice: 'Grill de worsten op middelhoog vuur. Prik ze niet in — zo behoudt u alle sappen en smaak. Keer regelmatig om voor gelijkmatige garing. Kerntemperatuur: 70°C. Laat de worsten na het grillen 2 minuten rusten voor optimale sappigheid.',
  },
  bbq: {
    claim: 'De ultieme BBQ-beleving',
    description: 'Alles voor de perfecte BBQ — van prime cuts tot complete pakketten. Samengesteld door onze slager voor maximale grilbeleving.',
    adviceTitle: 'BBQ-tips van onze slager',
    advice: 'Begin altijd met een schone, goed voorverwarmde grill. Gebruik een vleesthermometer voor de perfecte garing. Borstel vlees licht in met olie om aankleven te voorkomen. Zout pas vlak voor de grill om vocht te behouden. Laat groot vlees altijd goed rusten na bereiding.',
  },
  boxen: {
    claim: 'Complete vleespakketten',
    description: 'Complete vleesboxen voor gezin, BBQ of speciale gelegenheid. Samengesteld door onze slager — alles wat u nodig heeft in één pakket.',
    adviceTitle: 'Over onze vleesboxen',
    advice: 'Onze vleesboxen zijn samengesteld om maximale veelzijdigheid te bieden. Elk pakket is zorgvuldig uitgebalanceerd in gewicht en soorten. Direct uit de koelkast te bewaren of in te vriezen. Raadpleeg de bijgevoegde begeleidingskaart voor bewaaradvies per product.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const meta = categoryMeta[handle];
  return {
    title: meta?.claim ?? handle,
    description: meta?.description,
  };
}

export default async function CollectiePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const [collection, allCollections] = await Promise.all([
    getCollection(handle),
    getCollections(),
  ]);

  if (!collection) notFound();

  const products = collection.products.edges.map((e) => e.node);
  const meta = categoryMeta[handle];
  const otherCollections = allCollections.filter(
    (c) => c.handle !== handle && c.handle.toLowerCase() !== 'homepage' && c.title.toLowerCase() !== 'homepage',
  );

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* Breadcrumb + Hero */}
      <section className="pt-5 pb-20" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-mono text-xs tracking-[0.18em] mb-10" style={{ color: 'rgba(242,234,217,0.3)' }}>
            <Link href="/" style={{ color: 'rgba(242,234,217,0.3)' }}>Home</Link>
            {' · '}
            <Link href="/collecties" style={{ color: 'rgba(242,234,217,0.3)' }}>Categorieën</Link>
            {' · '}
            <span style={{ color: 'rgba(242,234,217,0.6)' }}>{collection.title}</span>
          </p>

          <p className="section-label mb-5">Categorie</p>
          <h1
            className="font-bold max-w-2xl leading-tight mb-6"
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            {meta?.claim ?? collection.title}
          </h1>

          {meta?.description && (
            <>
              <div className="w-12 h-px mb-6" style={{ backgroundColor: 'var(--brass)' }} />
              <p
                className="text-base leading-relaxed max-w-xl"
                style={{ color: 'rgba(242,234,217,0.6)', fontFamily: 'var(--font-manrope)' }}
              >
                {meta.description}
              </p>
            </>
          )}

          <p className="font-mono text-xs tracking-[0.2em] mt-8" style={{ color: 'rgba(176,129,71,0.65)' }}>
            {products.length} {products.length === 1 ? 'product' : 'producten'}
          </p>
        </div>
      </section>

      {/* Producten */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {products.length === 0 ? (
            <p style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}>
              Geen producten gevonden in deze categorie.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <FadeIn key={product.id} delay={i * 50}>
                  <ProductCard
                    product={product}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    priority={i < 4}
                  />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bereidingsadvies */}
      {meta?.advice && (
        <section className="py-20" style={{ backgroundColor: 'var(--charcoal)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn className="max-w-2xl">
              <p className="section-label mb-5">Slagerstip</p>
              <h2
                className="font-bold mb-7 leading-tight"
                style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
              >
                {meta.adviceTitle}
              </h2>
              <div className="w-10 h-px mb-7" style={{ backgroundColor: 'rgba(176,129,71,0.4)' }} />
              <p className="text-base leading-relaxed" style={{ color: 'rgba(242,234,217,0.6)', fontFamily: 'var(--font-manrope)' }}>
                {meta.advice}
              </p>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Andere categorieën */}
      {otherCollections.length > 0 && (
        <section className="py-20" style={{ backgroundColor: 'var(--cream)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <FadeIn className="mb-10">
              <p className="section-label mb-3">Ontdek meer</p>
              <h2
                className="font-bold"
                style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                Andere categorieën
              </h2>
            </FadeIn>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {otherCollections.map((cat, i) => {
                const tileImage =
                  cat.image?.url ??
                  cat.products.edges[0]?.node.images.edges[0]?.node.url;
                const tileAlt =
                  cat.image?.altText ??
                  cat.products.edges[0]?.node.images.edges[0]?.node.altText ??
                  cat.title;

                return (
                  <FadeIn key={cat.id} delay={i * 50}>
                    <Link href={`/collecties/${cat.handle}`} className="category-tile block aspect-square">
                      {tileImage && (
                        <Image
                          src={tileImage}
                          alt={tileAlt ?? cat.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        />
                      )}
                      <div className="absolute inset-0 flex flex-col justify-end p-4">
                        <div className="tile-line" />
                        <p
                          className="font-bold text-base leading-tight"
                          style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                        >
                          {cat.title}
                        </p>
                      </div>
                    </Link>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: 'var(--linnen)' }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p
            className="font-bold text-xl"
            style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
          >
            Meer ontdekken?
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/collecties" className="btn-outline-dark">Alle categorieën</Link>
            <Link href="/collecties/boxen" className="btn-primary">Bekijk vleesboxen</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
