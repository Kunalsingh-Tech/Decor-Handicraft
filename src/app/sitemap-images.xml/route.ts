import { BUSINESS_INFO } from '@/config/business';
import { getVerifiedProducts } from '@/lib/catalog';

export async function GET() {
  const base = BUSINESS_INFO.siteUrl;
  const verified = getVerifiedProducts();

  const editorialImages = [
    {
      loc: `${base}/`,
      img: `${base}/images/editorial/hero-brass-vessel.webp`,
      title: 'DECOR HANDICRAFT — Crafted Beyond Time',
    },
    {
      loc: `${base}/about`,
      img: `${base}/images/editorial/craftsmanship-atelier.webp`,
      title: 'Hand-Chased Solid Brass Craftsmanship',
    },
    {
      loc: `${base}/home-decor`,
      img: `${base}/images/editorial/living-room-editorial.webp`,
      title: 'Architectural Living Room Decor',
    },
  ];

  const productImages = verified.map((p) => ({
    loc: `${base}/products/${p.slug}`,
    img: `${base}${p.mainImage}`,
    title: p.name,
  }));

  const entries = [...editorialImages, ...productImages]
    .map(
      (item) => `  <url>
    <loc>${item.loc}</loc>
    <image:image>
      <image:loc>${item.img}</image:loc>
      <image:title>${item.title.replace(/&/g, '&amp;')}</image:title>
    </image:image>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
