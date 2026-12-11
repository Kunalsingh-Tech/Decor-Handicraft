import type { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '@/config/business';
import { getAllCollections, getVerifiedProducts } from '@/lib/catalog';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS_INFO.siteUrl;
  const now = new Date();

  const staticRoutes = [
    '',
    '/shop',
    '/collections',
    '/new-arrivals',
    '/featured',
    '/luxury-collection',
    '/home-decor',
    '/bulk-order',
    '/custom-inquiry',
    '/about',
    '/contact',
    '/faq',
    '/shipping',
    '/returns',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const collectionRoutes = getAllCollections().map((c) => ({
    url: `${base}/collections/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  // Strictly include ONLY verified products in indexable product sitemap
  const verifiedProductRoutes = getVerifiedProducts().map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...collectionRoutes, ...verifiedProductRoutes];
}
