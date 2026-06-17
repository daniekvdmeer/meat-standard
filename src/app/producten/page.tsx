import type { Metadata } from 'next';
import { getProducts } from '@/lib/shopify';
import ProductCard from '@/components/ProductCard';
import FadeIn from '@/components/FadeIn';

export const metadata: Metadata = {
  title: 'Alle producten',
  description: 'Bekijk ons volledige assortiment premium vleeswaren.',
};

export default async function ProductenPage() {
  const products = await getProducts();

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
            Alle producten
          </h1>
          <div className="w-12 h-px mt-7 mb-7" style={{ backgroundColor: 'var(--brass)' }} />
          <p
            className="text-base"
            style={{ color: 'rgba(242,234,217,0.5)', fontFamily: 'var(--font-manrope)' }}
          >
            {products.length} producten beschikbaar
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {products.length === 0 ? (
            <p style={{ color: 'rgba(26,22,20,0.5)', fontFamily: 'var(--font-manrope)' }}>
              Geen producten gevonden.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <FadeIn key={product.id} delay={Math.min(i * 40, 320)}>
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
    </div>
  );
}
