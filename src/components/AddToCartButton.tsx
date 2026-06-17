'use client';

import { useState } from 'react';
import { createCart } from '@/lib/shopify';

export default function AddToCartButton({ variantId }: { variantId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const cart = await createCart(variantId, 1);
      window.location.href = cart.checkoutUrl;
    } catch {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="btn-primary w-full"
      style={loading ? { backgroundColor: 'rgba(26,22,20,0.2)', color: 'rgba(26,22,20,0.35)', cursor: 'not-allowed' } : {}}
    >
      {loading ? 'Bezig met laden...' : 'In winkelmand'}
    </button>
  );
}
