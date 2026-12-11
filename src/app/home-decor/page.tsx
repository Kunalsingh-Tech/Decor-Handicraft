import type { Metadata } from 'next';
import { CatalogExplorer } from '@/components/catalog/CatalogExplorer';

export const metadata: Metadata = {
  title: 'Home Décor',
  description: 'Architectural home décor for living rooms, foyers, dining consoles, and private studies.',
  alternates: { canonical: '/home-decor' },
};

export default async function HomeDecorPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const sp = await searchParams;
  return (
    <CatalogExplorer
      eyebrow="Spatial Sanctuaries"
      title={sp.room ? `Home Décor — ${sp.room}` : 'Home Décor'}
      subtitle="Sculptural bowls, tabletop accents, wall reliefs, and candle pedestals composed for refined interiors."
      initialFilters={{ onlyHomeDecor: !sp.room, room: sp.room }}
    />
  );
}
