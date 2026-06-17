import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct, formatPrice } from '@/lib/shopify';
import AddToCartButton from '@/components/AddToCartButton';
import FadeIn from '@/components/FadeIn';

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  return {
    title: product?.title ?? 'Product',
    description: product?.description,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) notFound();

  const images = product.images.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);
  const firstVariant = variants[0];

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* Breadcrumb */}
      <div style={{ backgroundColor: 'var(--charcoal)', borderBottom: '1px solid rgba(242,234,217,0.07)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="font-mono text-xs tracking-[0.18em]" style={{ color: 'rgba(242,234,217,0.35)' }}>
            <Link href="/" style={{ color: 'rgba(242,234,217,0.35)' }}>Home</Link>
            {' · '}
            <Link href="/producten" style={{ color: 'rgba(242,234,217,0.35)' }}>Producten</Link>
            {' · '}
            <span style={{ color: 'rgba(242,234,217,0.6)' }}>{product.title}</span>
          </p>
        </div>
      </div>

      {/* Product layout */}
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">

          {/* Foto */}
          <FadeIn>
            <div className="aspect-square relative overflow-hidden" style={{ backgroundColor: 'var(--linnen)' }}>
              {images[0] ? (
                <Image
                  src={images[0].url}
                  alt={images[0].altText ?? product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center font-mono text-xs tracking-widest"
                  style={{ color: 'rgba(26,22,20,0.18)' }}
                >
                  GEEN AFBEELDING
                </div>
              )}
            </div>

            {/* Extra foto's */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mt-2">
                {images.slice(1, 5).map((img) => (
                  <div key={img.url} className="aspect-square relative overflow-hidden" style={{ backgroundColor: 'var(--linnen)' }}>
                    <Image
                      src={img.url}
                      alt={img.altText ?? product.title}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                  </div>
                ))}
              </div>
            )}
          </FadeIn>

          {/* Info */}
          <FadeIn delay={120} className="flex flex-col justify-center">
            <p className="section-label mb-5">Premium Kwaliteit</p>
            <h1
              className="font-bold leading-tight mb-5"
              style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)', fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              {product.title}
            </h1>
            <div className="w-12 h-px mb-7" style={{ backgroundColor: 'var(--brass)' }} />

            <p
              className="text-2xl font-semibold mb-8"
              style={{ color: 'var(--brass)', fontFamily: 'var(--font-manrope)' }}
            >
              {formatPrice(
                product.priceRange.minVariantPrice.amount,
                product.priceRange.minVariantPrice.currencyCode,
              )}
            </p>

            {product.description && (
              <p
                className="text-base leading-relaxed mb-10"
                style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}
              >
                {product.description}
              </p>
            )}

            {firstVariant?.availableForSale ? (
              <AddToCartButton variantId={firstVariant.id} />
            ) : (
              <button
                disabled
                className="w-full text-xs tracking-[0.22em] uppercase py-4 px-6 cursor-not-allowed"
                style={{
                  backgroundColor: 'rgba(26,22,20,0.1)',
                  color: 'rgba(26,22,20,0.3)',
                  fontFamily: 'var(--font-manrope)',
                }}
              >
                Niet beschikbaar
              </button>
            )}

            {/* Specs */}
            <div
              className="mt-10 pt-8 grid grid-cols-2 gap-5"
              style={{ borderTop: '1px solid rgba(26,22,20,0.1)' }}
            >
              {[
                { label: 'Bezorging', value: 'Woensdag & vrijdag' },
                { label: 'Verpakking', value: 'Gekoeld transport' },
                { label: 'Herkomst', value: 'Eigen slagerij' },
                { label: 'Kwaliteit', value: 'Premium selectie' },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="section-label mb-1" style={{ color: 'rgba(26,22,20,0.3)' }}>{spec.label}</p>
                  <p className="text-sm" style={{ color: 'rgba(26,22,20,0.65)', fontFamily: 'var(--font-manrope)' }}>
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Trust signals */}
            <div
              className="mt-8 pt-6 flex flex-wrap gap-4"
              style={{ borderTop: '1px solid rgba(26,22,20,0.07)' }}
            >
              {['Gekoeld bezorgd', 'Eigen slagerij', 'Premium selectie'].map((item) => (
                <span
                  key={item}
                  className="text-xs tracking-[0.12em] uppercase px-3 py-1.5"
                  style={{
                    backgroundColor: 'rgba(176,129,71,0.1)',
                    color: 'var(--brass)',
                    fontFamily: 'var(--font-jetbrains)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Bottom CTA */}
      <section
        className="py-14"
        style={{ backgroundColor: 'var(--linnen)', borderTop: '1px solid rgba(26,22,20,0.07)' }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p
            className="font-bold text-lg"
            style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
          >
            Meer ontdekken?
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/producten" className="btn-outline-dark">Alle producten</Link>
            <Link href="/collecties" className="btn-primary">Bekijk categorieën</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
