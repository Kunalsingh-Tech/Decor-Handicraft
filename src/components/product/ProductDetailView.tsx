'use client';

import React, { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ChevronRight,
  Compass,
  Heart,
  MessageCircle,
  Scale,
  Share2,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import type { Product } from '@/types/catalog';
import { BUSINESS_INFO } from '@/config/business';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/currency';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { getProductById } from '@/lib/catalog';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductCard } from '@/components/product/ProductCard';

const BrassShowcase3D = dynamic(() => import('@/components/three/BrassShowcase3D'), {
  ssr: false,
  loading: () => null,
});

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const {
    currency,
    exchangeRate,
    addToBag,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
    recordViewed,
    recentlyViewedIds,
    lowPerfMode,
    reducedMotion,
    showToast,
  } = useStore();

  const [variantIdx, setVariantIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [qty, setQty] = useState(product.minimumOrderQuantity || 1);
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    recordViewed(product.id);
  }, [product.id, recordViewed]);

  const activeVariant = product.availableVariants[variantIdx] || product.availableVariants[0];
  const activeSize = product.availableSizes[sizeIdx] || product.availableSizes[0];

  const unitUsdPrice = Math.max(
    18,
    product.baseUsdPrice + (activeVariant?.priceDeltaUsd || 0) + (activeSize?.priceDeltaUsd || 0)
  );
  const activeDimensions = activeSize?.dimensions || product.dimensions;

  const pageUrl = `${BUSINESS_INFO.siteUrl}/products/${product.slug}`;
  const whatsappHref = buildWhatsAppUrl(
    buildProductInquiryMessage({
      product,
      variantName: activeVariant?.name || product.finish,
      sizeLabel: activeSize?.label || 'Standard',
      quantity: qty,
      unitUsdPrice,
      currency,
      pageUrl,
      rate: exchangeRate,
    })
  );

  const recentProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((id) => id !== product.id)
      .map((id) => getProductById(id))
      .filter((p): p is Product => Boolean(p))
      .slice(0, 4);
  }, [recentlyViewedIds, product.id]);

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : pageUrl;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {}
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Product link copied');
    }
  };

  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  return (
    <div className="mx-auto max-w-[1500px] px-3 pb-32 pt-4 sm:px-6 md:pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#565959]">
        <Link href="/" className="hover:text-[#007185] hover:underline">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/collections/${product.collectionSlug}`} className="hover:text-[#007185] hover:underline">
          {product.collection}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate font-semibold text-[#0F1111]">{product.name}</span>
      </nav>

      {/* CLASSIC AMAZON 3-COLUMN PDP LAYOUT */}
      <div className="grid gap-6 rounded-xl border border-[#D5D9D9] bg-[#FFFFFF] p-4 sm:p-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Gallery (5 cols) */}
        <div className="lg:col-span-5">
          {show3D && !lowPerfMode && !reducedMotion ? (
            <div className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#D5D9D9] bg-[#131921]">
                <BrassShowcase3D preset={product.model3dPreset || 'bowl'} className="h-full w-full" />
              </div>
              <button
                type="button"
                onClick={() => setShow3D(false)}
                className="w-full rounded-full border border-[#D5D9D9] bg-[#F7F8F8] py-2 text-xs font-bold text-[#0F1111]"
              >
                Back to Photo Gallery
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <ProductGallery images={product.galleryImages} productName={product.name} />
              {!lowPerfMode && !reducedMotion && (
                <button
                  type="button"
                  onClick={() => setShow3D(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D5D9D9] bg-[#F7F8F8] py-2 text-xs font-semibold text-[#0F1111] hover:bg-[#EAEDED]"
                >
                  <Compass className="h-4 w-4 text-[#007185]" />
                  View Interactive 3D Study
                </button>
              )}
            </div>
          )}
        </div>

        {/* CENTER COLUMN: Specs, Variants & Description (4 cols) */}
        <div className="lg:col-span-4">
          <Link href={`/collections/${product.collectionSlug}`} className="text-xs font-semibold text-[#007185] hover:underline">
            Visit the {product.collection} Storefront
          </Link>
          <h1 className="mt-1 font-display text-2xl font-bold leading-snug text-[#0F1111] sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-1 text-xs text-[#565959]">
            SKU: {product.sku} · {product.verificationStatus === 'verified' ? 'Verified Piece' : 'Staging Preview'}
          </p>

          <div className="mt-3 border-y border-[#E7E7E7] py-3">
            <p className="text-3xl font-bold text-[#0F1111] tabular-nums">
              {formatPrice(unitUsdPrice, currency, exchangeRate)}
            </p>
            <p className="mt-0.5 text-xs text-[#565959] tabular-nums">
              {currency === 'USD'
                ? `Estimated INR: ${formatPrice(unitUsdPrice, 'INR', exchangeRate)}`
                : `Base USD: ${formatPrice(unitUsdPrice, 'USD', exchangeRate)}`}
            </p>
          </div>

          {/* Finish Variants */}
          <div className="mt-4">
            <p className="text-xs font-bold text-[#0F1111]">
              Finish: <span className="font-normal text-[#565959]">{activeVariant?.name}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.availableVariants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs ${
                    idx === variantIdx
                      ? 'border-[#007185] bg-[#F7F8F8] font-bold text-[#0F1111]'
                      : 'border-[#D5D9D9] bg-white text-[#565959]'
                  }`}
                >
                  <span className="h-3 w-3 rounded-full border border-black/20" style={{ backgroundColor: v.colourHex }} />
                  {v.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Variants */}
          <div className="mt-4">
            <p className="text-xs font-bold text-[#0F1111]">
              Size: <span className="font-normal text-[#565959]">{activeDimensions}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.availableSizes.map((sz, idx) => (
                <button
                  key={sz.label}
                  type="button"
                  onClick={() => setSizeIdx(idx)}
                  className={`rounded-md border px-3 py-1.5 text-left text-xs ${
                    idx === sizeIdx
                      ? 'border-[#007185] bg-[#F7F8F8] font-bold text-[#0F1111]'
                      : 'border-[#D5D9D9] bg-white text-[#565959]'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          {/* Spec Key-Value Table */}
          <table className="mt-5 w-full border-t border-[#E7E7E7] text-xs">
            <tbody className="divide-y divide-[#EAEDED]">
              <tr><td className="py-2 font-bold text-[#0F1111]">Material</td><td className="py-2 text-[#565959]">{product.material}</td></tr>
              <tr><td className="py-2 font-bold text-[#0F1111]">Dimensions</td><td className="py-2 text-[#565959]">{activeDimensions}</td></tr>
              <tr><td className="py-2 font-bold text-[#0F1111]">Weight</td><td className="py-2 text-[#565959]">{product.weight}</td></tr>
              <tr><td className="py-2 font-bold text-[#0F1111]">Origin</td><td className="py-2 text-[#565959]">{product.countryOfOrigin}</td></tr>
            </tbody>
          </table>

          <div className="mt-4 border-t border-[#E7E7E7] pt-4">
            <p className="text-sm font-bold text-[#0F1111]">About this creation</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#565959]">
              <li>{product.description}</li>
              <li>Care: {product.careInstructions}</li>
              <li>Packaging: {product.packagingInfo}</li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: CLASSIC AMAZON BUY BOX (3 cols) */}
        <div className="lg:col-span-3">
          <div className="sticky top-28 rounded-xl border border-[#D5D9D9] bg-[#F7F8F8] p-4 shadow-xs">
            <p className="text-2xl font-bold text-[#0F1111] tabular-nums">
              {formatPrice(unitUsdPrice, currency, exchangeRate)}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#007600]">{product.stockStatus}</p>
            <p className="mt-1 text-[11px] text-[#565959]">
              Dispatched from {product.countryOfOrigin} · Confirmed via WhatsApp
            </p>

            {/* Quantity Select */}
            <div className="mt-4 flex items-center gap-2">
              <label htmlFor="pdp-qty" className="text-xs font-semibold text-[#0F1111]">
                Quantity:
              </label>
              <select
                id="pdp-qty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="rounded-md border border-[#D5D9D9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F1111]"
              >
                {Array.from({ length: 10 }, (_, idx) => product.minimumOrderQuantity + idx).map((val) => (
                  <option key={val} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  addToBag({
                    product,
                    variantName: activeVariant?.name,
                    sizeLabel: activeSize?.label,
                    quantity: qty,
                    unitUsdPrice,
                  })
                }
                className="btn-champagne flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber-secondary flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                Inquire on WhatsApp
              </a>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-[#D5D9D9] pt-3">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="flex flex-col items-center rounded-md border border-[#D5D9D9] bg-[#FFFFFF] py-2 text-[10px] font-semibold text-[#0F1111]"
              >
                <Heart className={`mb-1 h-3.5 w-3.5 ${wishlisted ? 'fill-[#FCD200] text-[#FCD200]' : ''}`} />
                Wishlist
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className="flex flex-col items-center rounded-md border border-[#D5D9D9] bg-[#FFFFFF] py-2 text-[10px] font-semibold text-[#0F1111]"
              >
                <Scale className={`mb-1 h-3.5 w-3.5 ${compared ? 'text-[#007185]' : ''}`} />
                Compare
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="flex flex-col items-center rounded-md border border-[#D5D9D9] bg-[#FFFFFF] py-2 text-[10px] font-semibold text-[#0F1111]"
              >
                <Share2 className="mb-1 h-3.5 w-3.5" />
                Share
              </button>
            </div>

            <div className="mt-4 flex items-start gap-2 border-t border-[#D5D9D9] pt-3 text-[11px] text-[#565959]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#007185]" />
              <span>
                Sold directly by {BUSINESS_INFO.fullBusinessName} ({BUSINESS_INFO.owner}). No login required.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-6 rounded-xl border border-[#D5D9D9] bg-[#FFFFFF] p-4 sm:p-6">
          <h2 className="font-display text-xl font-bold text-[#0F1111] sm:text-2xl">
            Related Decorative Pieces
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-6 rounded-xl border border-[#D5D9D9] bg-[#FFFFFF] p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#0F1111] sm:text-2xl">Recently Viewed</h2>
            <Link href="/recent" className="text-xs font-semibold text-[#007185] hover:underline">
              View All
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {recentProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-[66px] z-30 flex items-center gap-2 border-t border-[#D5D9D9] bg-[#FFFFFF] px-3 py-2 shadow-lg md:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] text-[#565959]">{activeSize?.label}</p>
          <p className="text-base font-bold text-[#0F1111] tabular-nums">
            {formatPrice(unitUsdPrice, currency, exchangeRate)}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            addToBag({
              product,
              variantName: activeVariant?.name,
              sizeLabel: activeSize?.label,
              quantity: qty,
              unitUsdPrice,
            })
          }
          className="btn-champagne rounded-full px-5 py-2.5 text-xs font-bold"
        >
          Add to Bag
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Inquire on WhatsApp"
          className="btn-amber-secondary flex h-10 w-10 items-center justify-center rounded-full"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
