import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Search Showroom',
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const query = sp.q?.trim() || '';

  return (
    <CatalogExplorer
      eyebrow="Showroom Discovery"
      title={query ? `Discovery: “${query}”` : 'Search the Showroom'}
      subtitle="Explore creations matching your material, collection, finish, or SKU query."
      initialFilters={{ query }}
    />
  );
}
