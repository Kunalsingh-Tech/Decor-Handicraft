import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'New Arrivals',
  description: 'Explore newly introduced brass, copper, resin, and sculptural home décor pieces from DECOR HANDICRAFT.',
  alternates: { canonical: '/new-arrivals' },
};

export default function NewArrivalsPage() {
  return (
    <CatalogExplorer
      eyebrow="Latest Creations"
      title="New Arrivals"
      subtitle="Freshly revealed studio editions across solid brass, brushed copper, horn, and mineral resin."
      initialFilters={{ onlyNewArrivals: true }}
    />
  );
}
