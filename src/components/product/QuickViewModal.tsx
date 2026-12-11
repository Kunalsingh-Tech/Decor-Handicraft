'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/currency';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { BUSINESS_INFO } from '@/config/business';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    currency,
    exchangeRate,
    addToBag,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [variantIdx, setVariantIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);

  useEffect(() => {
    setVariantIdx(0);
    setSizeIdx(1);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const variant = quickViewProduct.availableVariants[variantIdx] || quickViewProduct.availableVariants[0];
  const size = quickViewProduct.availableSizes[sizeIdx] || quickViewProduct.availableSizes[0];
  const unitUsd = Math.max(
    18,
    quickViewProduct.baseUsdPrice + (variant?.priceDeltaUsd || 0) + (size?.priceDeltaUsd || 0)
  );
  const pageUrl = `${BUSINESS_INFO.siteUrl}/products/${quickViewProduct.slug}`;
  const waUrl = buildWhatsAppUrl(
    buildProductInquiryMessage({
      product: quickViewProduct,
      variantName: variant?.name || quickViewProduct.finish,
      sizeLabel: size?.label || 'Standard',
      quantity: quickViewProduct.minimumOrderQuantity,
      unitUsdPrice: unitUsd,
      currency,
      pageUrl,
      rate: exchangeRate,
    })
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[105] flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view for ${quickViewProduct.name}`}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative grid max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-[#C9A96E]/30 bg-[#24160E] sm:grid-cols-2 sm:rounded-3xl"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A96E]/35 bg-[#140C07]/80 text-[#FAF3E6]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative aspect-[4/5] w-full bg-[#140C07]">
            <Image
              src={quickViewProduct.mainImage}
              alt={quickViewProduct.imageAltText}
              fill
              sizes="(max-width: 640px) 100vw, 380px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
                {quickViewProduct.collection} · {quickViewProduct.sku}
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#FAF3E6]">{quickViewProduct.name}</h2>
              <p className="mt-2 text-xl font-semibold text-[#E6C487] tabular-nums">
                {formatPrice(unitUsd, currency, exchangeRate)}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#DCCBB3]">
                {quickViewProduct.shortDescription}
              </p>

              {/* Variants */}
              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DCCBB3]">
                  Finish
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewProduct.availableVariants.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVariantIdx(i)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        i === variantIdx
                          ? 'border-[#C9A96E] bg-[#C9A96E]/20 text-[#FAF3E6]'
                          : 'border-[#412A1C] text-[#DCCBB3]'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DCCBB3]">
                  Size
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {quickViewProduct.availableSizes.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSizeIdx(i)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        i === sizeIdx
                          ? 'border-[#C9A96E] bg-[#C9A96E]/20 text-[#FAF3E6]'
                          : 'border-[#412A1C] text-[#DCCBB3]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addToBag({
                      product: quickViewProduct,
                      variantName: variant?.name,
                      sizeLabel: size?.label,
                      unitUsdPrice: unitUsd,
                    });
                    setQuickViewProduct(null);
                  }}
                  className="btn-champagne flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A96E]/35 text-[#FAF3E6]"
                >
                  <Heart className={`h-4 w-4 ${isWishlisted(quickViewProduct.id) ? 'fill-[#C9A96E] text-[#C9A96E]' : ''}`} />
                </button>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C9A96E]/40 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C487] hover:bg-[#C9A96E]/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Inquiry
              </a>

              <Link
                href={`/products/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex items-center justify-center gap-1 pt-1 text-xs text-[#DCCBB3] hover:text-[#E6C487]"
              >
                View Full Specifications <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
