import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllCollections, getCollectionBySlug } from '@/lib/catalog';
import { BUSINESS_INFO } from '@/config/business';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export function generateStaticParams() {
  return getAllCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: 'Collection Not Found' };

  return {
    title: `${col.name} — Handcrafted Collection`,
    description: col.description,
    alternates: { canonical: `/collections/${col.slug}` },
    openGraph: {
      title: `${col.name} | DECOR HANDICRAFT`,
      description: col.description,
      images: [{ url: col.heroImage, alt: col.name }],
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS_INFO.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Collections', item: `${BUSINESS_INFO.siteUrl}/collections` },
      { '@type': 'ListItem', position: 3, name: col.name, item: `${BUSINESS_INFO.siteUrl}/collections/${col.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CatalogExplorer
        eyebrow={col.materialFocus}
        title={col.name}
        subtitle={`${col.tagline} ${col.description}`}
        initialFilters={{ collection: col.slug }}
        hideCollectionStrip
      />
    </>
  );
}
