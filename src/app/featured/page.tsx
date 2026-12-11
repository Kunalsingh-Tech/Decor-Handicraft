import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Featured Creations',
  description: 'Discover signature featured handicrafts curated by DECOR HANDICRAFT.',
  alternates: { canonical: '/featured' },
};

export default function FeaturedPage() {
  return (
    <CatalogExplorer
      eyebrow="Atelier Selection"
      title="Featured Creations"
      subtitle="Signature objects showcasing balanced proportion, metallic patina, and Indian craft mastery."
      initialFilters={{ onlyFeatured: true }}
    />
  );
}
