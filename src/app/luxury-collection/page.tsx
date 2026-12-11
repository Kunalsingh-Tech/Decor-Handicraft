import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Luxury Collection',
  description: 'Collector-grade sculptural brass, cast bronze, and architectural decorative editions by DECOR HANDICRAFT.',
  alternates: { canonical: '/luxury-collection' },
};

export default function LuxuryCollectionPage() {
  return (
    <CatalogExplorer
      eyebrow="Collector Editions"
      title="Luxury Collection"
      subtitle="Monumental vessels, lost-wax cast sculptures, and grand statement pieces crafted for extraordinary spaces."
      initialFilters={{ onlyLuxury: true }}
    />
  );
}
