import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProducts, getProductBySlug, getRelatedProducts } from '@/lib/catalog';
import { BUSINESS_INFO } from '@/config/business';
import { ProductDetailView } from '@/components/product/ProductDetailView';

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Piece Not Found' };

  const isVerified = product.verificationStatus === 'verified';

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    robots: isVerified ? { index: true, follow: true } : { index: false, follow: true },
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      images: [{ url: product.mainImage, alt: product.imageAltText }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS_INFO.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.collection,
        item: `${BUSINESS_INFO.siteUrl}/collections/${product.collectionSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${BUSINESS_INFO.siteUrl}/products/${product.slug}`,
      },
    ],
  };

  // Emit Merchant/Product JSON-LD strictly for verified items (no fabricated reviews or ratings)
  const productJsonLd =
    product.verificationStatus === 'verified'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          sku: product.sku,
          image: product.galleryImages.map((g) => `${BUSINESS_INFO.siteUrl}${g.src}`),
          description: product.description,
          material: product.material,
          brand: {
            '@type': 'Brand',
            name: BUSINESS_INFO.fullBusinessName,
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: product.baseUsdPrice,
            availability: 'https://schema.org/InStock',
            url: `${BUSINESS_INFO.siteUrl}/products/${product.slug}`,
          },
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <ProductDetailView product={product} related={related} />
    </>
  );
}
