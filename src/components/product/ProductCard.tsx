'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Scale, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/catalog';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/currency';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  priority?: boolean;
}

export function ProductCard({ product, compact = false, priority = false }: ProductCardProps) {
  const {
    currency,
    exchangeRate,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
    addToBag,
  } = useStore();

  const [imgLoaded, setImgLoaded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);
  const displayedPrice = formatPrice(product.baseUsdPrice, currency, exchangeRate);

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-md border border-[#D5D9D9] bg-white text-[#0F1111] transition-shadow hover:shadow-md">
      <div>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F8F8]">
          {!imgLoaded && <div className="skeleton-obsidian absolute inset-0" />}

          <Link href={`/products/${product.slug}`} className="block h-full w-full" aria-label={product.name}>
            <Image
              src={product.mainImage}
              alt={product.imageAltText}
              fill
              priority={priority}
              sizes={compact ? '(max-width: 640px) 48vw, 240px' : '(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 23vw'}
              onLoad={() => setImgLoaded(true)}
              className="object-cover"
            />
          </Link>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border shadow-xs transition ${
              wishlisted
                ? 'border-[#FFA41C] bg-[#FFD814] text-[#0F1111]'
                : 'border-[#D5D9D9] bg-white/95 text-[#565959] hover:text-[#0F1111]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={`Compare ${product.name}`}
            className={`absolute left-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border shadow-xs transition ${
              compared
                ? 'border-[#FFA41C] bg-[#FFD814] text-[#0F1111]'
                : 'border-[#D5D9D9] bg-white/95 text-[#565959] hover:text-[#0F1111]'
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="p-3">
          <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#007185]">
            {product.collection}
          </p>
          <Link href={`/products/${product.slug}`} className="mt-1 block">
            <h3 className="line-clamp-2 text-sm font-medium leading-snug text-[#0F1111] hover:text-[#C7511F]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 text-[11px] text-[#565959]">
            {product.material} · {product.finish}
          </p>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-lg font-bold text-[#0F1111] tabular-nums">{displayedPrice}</span>
            <span className="text-[11px] font-medium text-[#007600]">{product.stockStatus}</span>
          </div>
        </div>
      </div>

      <div className="px-3 pb-3 pt-1">
        <button
          type="button"
          onClick={() => addToBag({ product })}
          aria-label={`Add ${product.name} to shopping bag`}
          className="btn-champagne flex w-full items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Bag
        </button>
      </div>
    </article>
  );
}
