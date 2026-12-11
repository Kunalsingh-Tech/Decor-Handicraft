import { getAllCollections, getAllProducts } from '@/lib/catalog';
import { HomeExperience } from '@/components/home/HomeExperience';

export default function HomePage() {
  const collections = getAllCollections();
  const products = getAllProducts();

  const featured = products.filter((p) => p.isFeatured).slice(0, 8);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 8);
  const luxuryPieces = products.filter((p) => p.isLuxuryEdition).slice(0, 6);
  const spotlightProducts = [
    products.find((p) => p.collectionSlug === 'brass-bowls'),
    products.find((p) => p.collectionSlug === 'brass-vases'),
    products.find((p) => p.collectionSlug === 'metal-sculptures'),
    products.find((p) => p.collectionSlug === 'candle-holders'),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <HomeExperience
      collections={collections}
      featured={featured}
      newArrivals={newArrivals}
      luxuryPieces={luxuryPieces}
      spotlightProducts={spotlightProducts}
    />
  );
}
