const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

async function shopifyFetch(query: string, variables: Record<string, unknown> = {}) {
  const res = await fetch(`https://${domain}/api/2025-01/graphql.json`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token!,
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) {
    console.error('Shopify API fout:', JSON.stringify(json.errors, null, 2));
    throw new Error(json.errors[0]?.message ?? 'Shopify API fout');
  }
  return json;
}

export type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  images: { edges: { node: { url: string; altText: string | null } }[] };
  variants: { edges: { node: { id: string; title: string; price: { amount: string; currencyCode: string }; availableForSale: boolean } }[] };
};

export type Collection = {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: { url: string; altText: string | null } | null;
  products: {
    edges: {
      node: Product;
    }[];
  };
};

export async function getProducts(): Promise<Product[]> {
  const { data } = await shopifyFetch(`{
    products(first: 50) {
      edges {
        node {
          id title handle description
          priceRange { minVariantPrice { amount currencyCode } }
          images(first: 1) { edges { node { url altText } } }
          variants(first: 1) { edges { node { id title price { amount currencyCode } availableForSale } } }
        }
      }
    }
  }`);
  return data.products.edges.map((e: { node: Product }) => e.node);
}

export async function getProduct(handle: string): Promise<Product | null> {
  const { data } = await shopifyFetch(`
    query getProduct($handle: String!) {
      product(handle: $handle) {
        id title handle description
        priceRange { minVariantPrice { amount currencyCode } }
        images(first: 5) { edges { node { url altText } } }
        variants(first: 10) { edges { node { id title price { amount currencyCode } availableForSale } } }
      }
    }
  `, { handle });
  return data.product;
}

export async function getCollections(): Promise<Collection[]> {
  const { data } = await shopifyFetch(`{
    collections(first: 20, sortKey: TITLE) {
      edges {
        node {
          id title handle description
          image { url altText }
          products(first: 1) {
            edges {
              node {
                id title handle description
                priceRange { minVariantPrice { amount currencyCode } }
                images(first: 1) { edges { node { url altText } } }
                variants(first: 1) { edges { node { id title price { amount currencyCode } availableForSale } } }
              }
            }
          }
        }
      }
    }
  }`);
  return data.collections.edges.map((e: { node: Collection }) => e.node);
}

export async function getCollection(handle: string): Promise<Collection | null> {
  const { data } = await shopifyFetch(`
    query getCollection($handle: String!) {
      collection(handle: $handle) {
        id title handle description
        image { url altText }
        products(first: 50) {
          edges {
            node {
              id title handle description
              priceRange { minVariantPrice { amount currencyCode } }
              images(first: 1) { edges { node { url altText } } }
              variants(first: 1) { edges { node { id title price { amount currencyCode } availableForSale } } }
            }
          }
        }
      }
    }
  `, { handle });
  return data.collection;
}

export async function createCart(variantId: string, quantity: number): Promise<{ id: string; checkoutUrl: string }> {
  const { data } = await shopifyFetch(`
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { id checkoutUrl }
      }
    }
  `, { input: { lines: [{ merchandiseId: variantId, quantity }] } });
  return data.cartCreate.cart;
}

export function formatPrice(amount: string, currencyCode: string) {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: currencyCode }).format(parseFloat(amount));
}
