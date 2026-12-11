import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Explore All Pieces',
  description:
    'Explore DECOR HANDICRAFT decorative bowls, vases, trays, candle holders, horn mugs, metal sculptures, and artisan home décor crafted in India.',
  alternates: { canonical: '/shop' },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ material?: string; room?: string; collection?: string }>;
}) {
  const sp = await searchParams;
  return (
    <CatalogExplorer
      eyebrow="DECOR HANDICRAFT Showroom"
      title="Curated Creations"
      subtitle="Explore handcrafted brass, copper, resin, and horn pieces shaped for architectural residences and discerning hospitality spaces."
      initialFilters={{
        material: sp.material,
        room: sp.room,
        collection: sp.collection,
      }}
    />
  );
}
