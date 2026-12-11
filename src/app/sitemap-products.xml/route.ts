import { BUSINESS_INFO } from '@/config/business';
import { getVerifiedProducts } from '@/lib/catalog';

export async function GET() {
  const base = BUSINESS_INFO.siteUrl;
  const verified = getVerifiedProducts();
  const urls = verified
    .map(
      (p) => `  <url>
    <loc>${base}/products/${p.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
