import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getCollections } from '@/lib/shopify';
import FadeIn from '@/components/FadeIn';

export const metadata: Metadata = {
  title: 'Alle categorieën',
  description: 'Bekijk ons volledige assortiment premium vleeswaren per categorie.',
};

export default async function CollectiesPage() {
  const allCollections = await getCollections();
  const collections = allCollections.filter(
    (c) => c.handle.toLowerCase() !== 'homepage' && c.title.toLowerCase() !== 'homepage',
  );

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* Hero */}
      <section className="py-24" style={{ backgroundColor: 'var(--charcoal)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-5">Assortiment</p>
          <h1
            className="font-bold max-w-xl leading-tight"
            style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Onze categorieën
          </h1>
          <div className="w-12 h-px mt-7" style={{ backgroundColor: 'var(--brass)' }} />
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  <Link
                    href={`/collecties/${collection.handle}`}
                    className="category-tile block aspect-square"
                  >
                    {tileImage && (
                      <Image
                        src={tileImage}
                        alt={tileAlt ?? collection.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="tile-line" />
                      <h2
                        className="font-bold text-2xl leading-tight mb-2"
                        style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                      >
                        {collection.title}
                      </h2>
                      {collection.description && (
                        <p
                          className="text-sm leading-relaxed line-clamp-2 mb-3"
                          style={{ color: 'rgba(242,234,217,0.55)', fontFamily: 'var(--font-manrope)' }}
                        >
                          {collection.description}
                        </p>
                      )}
                      <p
                        className="text-xs tracking-[0.2em] uppercase"
                        style={{ color: 'rgba(242,234,217,0.45)', fontFamily: 'var(--font-jetbrains)' }}
                      >
                        Bekijk producten →
                      </p>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
