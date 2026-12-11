'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/lib/catalog';
import { formatPrice } from '@/lib/currency';
import { buildBagInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { BUSINESS_INFO } from '@/config/business';
import type { Product } from '@/types/catalog';

export function BagView() {
  const {
    bagItems,
    updateBagQty,
    removeFromBag,
    clearBag,
    bagSubtotalUsd,
    currency,
    setCurrency,
    exchangeRate,
  } = useStore();
  const [notes, setNotes] = useState('');

  const resolvedItems = bagItems
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is typeof entry & { product: Product } => Boolean(entry));

  const waUrl = buildWhatsAppUrl(
    buildBagInquiryMessage({
      items: resolvedItems,
      currency,
      subtotalUsd: bagSubtotalUsd,
      rate: exchangeRate,
      notes,
    })
  );

  return (
    <section className="mx-auto max-w-[1440px] px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-4 sm:px-6">
        <h1 className="font-display text-2xl font-bold text-[#0F1111] sm:text-3xl">Shopping Bag</h1>
        <div className="inline-flex rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-0.5">
          {(['USD', 'INR'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              className={`rounded px-3 py-1 text-xs font-bold ${
                currency === code ? 'bg-[#FFD814] text-[#0F1111]' : 'text-[#565959]'
              }`}
            >
              {code === 'USD' ? '$ USD' : '₹ INR'}
            </button>
          ))}
        </div>
      </div>

      {resolvedItems.length === 0 ? (
        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#007185]" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#0F1111]">Your DECOR Bag is empty</h2>
          <p className="mt-1 text-sm text-[#565959]">
            Add creations to your bag to prepare a consolidated WhatsApp inquiry with no login required.
          </p>
          <Link href="/shop" className="btn-champagne mt-5 inline-block rounded-full px-7 py-2.5 text-xs font-bold">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Cart Items Card */}
          <div className="divide-y divide-[#E7E7E7] rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-4 sm:p-6 lg:col-span-8">
            <div className="flex items-center justify-between pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#565959]">Selected Items</span>
              <button type="button" onClick={clearBag} className="text-xs font-semibold text-[#007185] hover:underline">
                Deselect all items
              </button>
            </div>

            {resolvedItems.map((item) => (
              <div key={item.key} className="flex gap-4 py-4">
                <Link
                  href={`/products/${item.product.slug}`}
                  className="relative h-28 w-24 shrink-0 overflow-hidden rounded border border-[#D5D9D9] bg-[#F7F8F8]"
                >
                  <Image src={item.product.mainImage} alt={item.product.imageAltText} fill sizes="96px" className="object-cover" />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/products/${item.product.slug}`} className="font-semibold text-[#0F1111] hover:text-[#007185]">
                        {item.product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-[#007600]">{item.product.stockStatus}</p>
                      <p className="mt-0.5 text-xs text-[#565959]">
                        SKU: {item.product.sku} · Finish: {item.variantName} · Size: {item.sizeLabel}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-[#0F1111] tabular-nums">
                      {formatPrice(item.unitUsdPrice * item.quantity, currency, exchangeRate)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="inline-flex items-center rounded-full border border-[#D5D9D9] bg-[#F7F8F8] px-1">
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-8 w-8 items-center justify-center text-[#0F1111]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateBagQty(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-8 w-8 items-center justify-center text-[#0F1111]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromBag(item.key)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#007185] hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Amazon-Style Summary Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-5">
              <p className="text-sm text-[#565959]">
                Estimated Subtotal ({currency}):{' '}
                <span className="text-xl font-bold text-[#0F1111] tabular-nums">
                  {formatPrice(bagSubtotalUsd, currency, exchangeRate)}
                </span>
              </p>
              <p className="mt-1 text-xs text-[#565959] tabular-nums">
                {currency === 'USD'
                  ? `Approx. ${formatPrice(bagSubtotalUsd, 'INR', exchangeRate)} INR`
                  : `Base ${formatPrice(bagSubtotalUsd, 'USD', exchangeRate)} USD`}
              </p>

              <div className="mt-4">
                <label htmlFor="bag-notes" className="text-xs font-bold text-[#0F1111]">
                  Destination / Delivery Notes (Optional)
                </label>
                <textarea
                  id="bag-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share country, city, or finish preferences..."
                  className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-2.5 text-xs text-[#0F1111] focus:border-[#007185] focus:outline-none"
                />
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                Send Consolidated Inquiry on WhatsApp
              </a>

              <p className="mt-3 text-[11px] leading-relaxed text-[#565959]">
                Owner {BUSINESS_INFO.owner} ({BUSINESS_INFO.phoneDisplay}) confirms availability, final pricing, and
                shipping before any payment.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
