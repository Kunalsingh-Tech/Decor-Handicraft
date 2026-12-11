import type { MetadataRoute } from 'next';
import { BUSINESS_INFO } from '@/config/business';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/bag', '/wishlist', '/compare', '/recent', '/search', '/*?*'],
      },
    ],
    sitemap: [
      `${BUSINESS_INFO.siteUrl}/sitemap.xml`,
      `${BUSINESS_INFO.siteUrl}/sitemap-categories.xml`,
      `${BUSINESS_INFO.siteUrl}/sitemap-products.xml`,
      `${BUSINESS_INFO.siteUrl}/sitemap-images.xml`,
    ],
  };
}
