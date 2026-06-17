import Link from 'next/link';
import Image from 'next/image';
import { type Product, formatPrice } from '@/lib/shopify';

interface ProductCardProps {
  product: Product;
  sizes?: string;
  label?: string;
  priority?: boolean;
}

export default function ProductCard({ product, sizes, label, priority }: ProductCardProps) {
  const image = product.images.edges[0]?.node;
  const price = product.priceRange.minVariantPrice;

  return (
    <Link href={`/producten/${product.handle}`} className="product-card">
      <div className="card-image aspect-[4/3] relative" style={{ backgroundColor: 'var(--cream)' }}>
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            fill
            className="object-cover"
            sizes={sizes ?? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'}
            priority={priority}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center font-mono text-xs tracking-widest"
            style={{ color: 'rgba(26,22,20,0.18)' }}
          >
            GEEN AFBEELDING
          </div>
        )}
        {label && (
          <div className="absolute top-3 left-3">
            <span
              className="font-mono text-[10px] tracking-[0.22em] uppercase px-2.5 py-1"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--brass)' }}
            >
              {label}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col gap-3">
        <div>
          <h3
            className="font-bold text-lg leading-tight mb-1.5"
            style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-playfair)' }}
          >
            {product.title}
          </h3>
          {product.description && (
            <p
              className="text-sm leading-relaxed line-clamp-2"
              style={{ color: 'rgba(26,22,20,0.55)', fontFamily: 'var(--font-manrope)' }}
            >
              {product.description}
            </p>
          )}
        </div>

        <div
          className="flex items-center justify-between pt-3"
          style={{ borderTop: '1px solid rgba(26,22,20,0.07)' }}
        >
          <p
            className="font-semibold text-base"
            style={{ color: 'var(--brass)', fontFamily: 'var(--font-manrope)' }}
          >
            {formatPrice(price.amount, price.currencyCode)}
          </p>
          <span
            className="text-xs tracking-[0.16em] uppercase"
            style={{ color: 'rgba(26,22,20,0.38)', fontFamily: 'var(--font-manrope)' }}
          >
            Bekijk →
          </span>
        </div>
      </div>
    </Link>
  );
}
