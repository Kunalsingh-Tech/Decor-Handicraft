'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Scale, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductById } from '@/lib/catalog';
import { formatPrice } from '@/lib/currency';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import { BUSINESS_INFO } from '@/config/business';
import type { Product } from '@/types/catalog';

export function CompareView() {
  const { compareIds, toggleCompare, clearCompare, currency, exchangeRate } = useStore();
  const items = compareIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="mx-auto max-w-[1440px] px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-5">
        <h1 className="font-display text-2xl font-bold text-[#0F1111] sm:text-3xl">Compare Creations</h1>
        {items.length > 0 && (
          <button type="button" onClick={clearCompare} className="text-xs font-bold text-[#007185] hover:underline">
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-12 text-center">
          <Scale className="mx-auto h-10 w-10 text-[#007185]" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#0F1111]">No pieces selected to compare</h2>
          <Link href="/shop" className="btn-champagne mt-5 inline-block rounded-full px-7 py-2.5 text-xs font-bold">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-4">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs text-[#0F1111]">
            <thead>
              <tr>
                <th className="w-40 border-b border-[#E7E7E7] p-3 font-bold uppercase text-[#565959]">Attribute</th>
                {items.map((p) => (
                  <th key={p.id} className="border-b border-[#E7E7E7] p-3 align-top">
                    <div className="relative mb-2 aspect-[4/5] w-40 overflow-hidden rounded border border-[#D5D9D9] bg-[#F7F8F8]">
                      <Image src={p.mainImage} alt={p.imageAltText} fill sizes="160px" className="object-cover" />
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        aria-label={`Remove ${p.name}`}
                        className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#FFFFFF] text-[#0F1111] shadow"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <Link href={`/products/${p.slug}`} className="text-sm font-bold text-[#0F1111] hover:text-[#007185]">
                      {p.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEDED]">
              {[
                { label: 'SKU', fn: (p: Product) => p.sku },
                { label: 'Price', fn: (p: Product) => formatPrice(p.baseUsdPrice, currency, exchangeRate) },
                { label: 'Collection', fn: (p: Product) => p.collection },
                { label: 'Material', fn: (p: Product) => p.material },
                { label: 'Finish', fn: (p: Product) => p.finish },
                { label: 'Dimensions', fn: (p: Product) => p.dimensions },
                { label: 'Weight', fn: (p: Product) => p.weight },
                { label: 'Origin', fn: (p: Product) => p.countryOfOrigin },
                { label: 'Availability', fn: (p: Product) => p.stockStatus },
              ].map((row) => (
                <tr key={row.label}>
                  <td className="p-3 font-bold text-[#565959]">{row.label}</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3 tabular-nums">{row.fn(p)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-3 font-bold text-[#565959]">WhatsApp</td>
                {items.map((p) => (
                  <td key={p.id} className="p-3">
                    <a
                      href={buildWhatsAppUrl(
                        buildProductInquiryMessage({
                          product: p,
                          variantName: p.finish,
                          sizeLabel: 'Atelier Standard',
                          quantity: p.minimumOrderQuantity,
                          unitUsdPrice: p.baseUsdPrice,
                          currency,
                          pageUrl: `${BUSINESS_INFO.siteUrl}/products/${p.slug}`,
                          rate: exchangeRate,
                        })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-champagne inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Inquire
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
