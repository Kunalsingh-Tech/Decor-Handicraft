'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/lib/catalog';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types/catalog';

export function WishlistView() {
  const { wishlistIds } = useStore();
  const items = wishlistIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="mx-auto max-w-[1440px] px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-5">
        <h1 className="font-display text-2xl font-bold text-[#0F1111] sm:text-3xl">Your Saved Wishlist</h1>
        <p className="mt-1 text-xs text-[#565959]">Saved locally in your browser without needing an account.</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#007185]" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#0F1111]">Your wishlist is empty</h2>
          <Link href="/collections" className="btn-champagne mt-5 inline-block rounded-full px-7 py-2.5 text-xs font-bold">
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
