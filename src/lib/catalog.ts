import productsData from '@/data/products.json';
import collectionsData from '@/data/collections.json';
import type { CollectionMeta, Product } from '@/types/catalog';

const ALL_PRODUCTS = productsData as Product[];
const ALL_COLLECTIONS = collectionsData as CollectionMeta[];

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'alphabetical';

export interface CatalogFilters {
  query?: string;
  category?: string;
  collection?: string;
  material?: string;
  colour?: string;
  finish?: string;
  size?: string;
  availability?: string;
  room?: string;
  minPriceUsd?: number;
  maxPriceUsd?: number;
  onlyFeatured?: boolean;
  onlyNewArrivals?: boolean;
  onlyLuxury?: boolean;
  onlyHomeDecor?: boolean;
}

export function getAllProducts(): Product[] {
  return ALL_PRODUCTS;
}

export function getVerifiedProducts(): Product[] {
  return ALL_PRODUCTS.filter((p) => p.verificationStatus === 'verified');
}

export function getAllCollections(): CollectionMeta[] {
  return ALL_COLLECTIONS;
}

export function getCollectionBySlug(slug: string): CollectionMeta | undefined {
  return ALL_COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedProductIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 3) return 99;

  const matrix = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function scoreProductMatch(product: Product, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;

  const skuLower = product.sku.toLowerCase();
  const nameLower = product.name.toLowerCase();
  const collectionLower = product.collection.toLowerCase();
  const materialLower = product.material.toLowerCase();
  const finishLower = product.finish.toLowerCase();
  const colourLower = product.colour.toLowerCase();

  if (skuLower === q) return 100;
  if (skuLower.includes(q)) return 85;
  if (nameLower.startsWith(q)) return 80;
  if (nameLower.includes(q)) return 68;
  if (collectionLower.includes(q) || materialLower.includes(q)) return 55;
  if (finishLower.includes(q) || colourLower.includes(q)) return 42;
  if (product.shortDescription.toLowerCase().includes(q)) return 30;

  // Typo-tolerant token match
  const queryTokens = q.split(/\s+/).filter((t) => t.length >= 3);
  const haystackTokens = `${nameLower} ${collectionLower} ${materialLower} ${finishLower}`
    .split(/\s+/)
    .filter((t) => t.length >= 3);

  let fuzzyHits = 0;
  for (const qt of queryTokens) {
    for (const ht of haystackTokens) {
      if (ht.includes(qt) || levenshtein(qt, ht) <= (qt.length >= 6 ? 2 : 1)) {
        fuzzyHits++;
        break;
      }
    }
  }
  return queryTokens.length > 0 && fuzzyHits === queryTokens.length ? 24 : 0;
}

export function filterAndSortProducts(
  filters: CatalogFilters = {},
  sort: SortOption = 'featured'
): Product[] {
  const query = filters.query?.trim() || '';

  let list = ALL_PRODUCTS.map((p) => ({
    product: p,
    score: query ? scoreProductMatch(p, query) : 1,
  }))
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.product);

  if (filters.category) {
    list = list.filter((p) => p.categorySlug === filters.category || p.category === filters.category);
  }
  if (filters.collection) {
    list = list.filter((p) => p.collectionSlug === filters.collection || p.collection === filters.collection);
  }
  if (filters.material) {
    list = list.filter((p) => p.material.toLowerCase().includes(filters.material!.toLowerCase()));
  }
  if (filters.colour) {
    list = list.filter((p) => p.colour.toLowerCase() === filters.colour!.toLowerCase());
  }
  if (filters.finish) {
    list = list.filter((p) => p.finish.toLowerCase() === filters.finish!.toLowerCase());
  }
  if (filters.size) {
    list = list.filter((p) => p.availableSizes.some((s) => s.label.toLowerCase() === filters.size!.toLowerCase()));
  }
  if (filters.availability) {
    list = list.filter((p) => p.stockStatus.toLowerCase() === filters.availability!.toLowerCase());
  }
  if (filters.room) {
    list = list.filter((p) => p.room.toLowerCase() === filters.room!.toLowerCase());
  }
  if (typeof filters.minPriceUsd === 'number') {
    list = list.filter((p) => p.baseUsdPrice >= filters.minPriceUsd!);
  }
  if (typeof filters.maxPriceUsd === 'number') {
    list = list.filter((p) => p.baseUsdPrice <= filters.maxPriceUsd!);
  }
  if (filters.onlyFeatured) {
    list = list.filter((p) => p.isFeatured);
  }
  if (filters.onlyNewArrivals) {
    list = list.filter((p) => p.isNewArrival);
  }
  if (filters.onlyLuxury) {
    list = list.filter((p) => p.isLuxuryEdition);
  }
  if (filters.onlyHomeDecor) {
    list = list.filter((p) => p.isHomeDecor);
  }

  if (query) {
    list.sort((a, b) => scoreProductMatch(b, query) - scoreProductMatch(a, query));
  }

  switch (sort) {
    case 'price-asc':
      return [...list].sort((a, b) => a.baseUsdPrice - b.baseUsdPrice);
    case 'price-desc':
      return [...list].sort((a, b) => b.baseUsdPrice - a.baseUsdPrice);
    case 'newest':
      return [...list].sort((a, b) => b.createdAtOrder - a.createdAtOrder);
    case 'alphabetical':
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    case 'featured':
    default:
      return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.createdAtOrder - b.createdAtOrder);
  }
}

export function getFilterFacets() {
  const materials = Array.from(new Set(ALL_PRODUCTS.map((p) => p.material))).sort();
  const finishes = Array.from(new Set(ALL_PRODUCTS.map((p) => p.finish))).sort();
  const colours = Array.from(new Set(ALL_PRODUCTS.map((p) => p.colour))).sort();
  const availability = Array.from(new Set(ALL_PRODUCTS.map((p) => p.stockStatus))).sort();
  const rooms = Array.from(new Set(ALL_PRODUCTS.map((p) => p.room))).sort();
  const sizes = ['Compact', 'Atelier Standard', 'Gallery Grand'];
  return { materials, finishes, colours, availability, rooms, sizes };
}
