'use client';

import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { useStore } from '@/context/StoreContext';
import { getAllCollections } from '@/lib/catalog';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export function SiteFooter() {
  const { currency, setCurrency } = useStore();
  const collections = getAllCollections().slice(0, 7);
  const year = new Date().getFullYear();

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like to connect regarding your handicraft collections.'
  );

  return (
    <footer className="pb-20 text-white md:pb-0">
      {/* Classic Amazon "Back to top" (#37475A) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="block w-full bg-[#37475A] py-3.5 text-center text-xs font-semibold tracking-wider text-white transition hover:bg-[#485769]"
      >
        Back to top
      </button>

      {/* Main Slate Footer (#232F3E) */}
      <div className="bg-[#232F3E] py-12">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-bold text-white">Get to Know Us</p>
            <ul className="mt-3 space-y-2 text-xs text-[#DDDDDD]">
              <li><Link href="/about" className="hover:underline">About DECOR HANDICRAFT</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact Owner (Abdullah)</Link></li>
              <li><Link href="/faq" className="hover:underline">Frequently Asked Questions</Link></li>
              <li><Link href="/shipping" className="hover:underline">Shipping Information</Link></li>
              <li><Link href="/returns" className="hover:underline">Return & Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Shop Collections</p>
            <ul className="mt-3 space-y-2 text-xs text-[#DDDDDD]">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link href={`/collections/${c.slug}`} className="hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/collections" className="font-semibold text-[#FEBD69] hover:underline">
                  See all collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Trade & Guest Tools</p>
            <ul className="mt-3 space-y-2 text-xs text-[#DDDDDD]">
              <li><Link href="/bulk-order" className="hover:underline">Bulk & Wholesale Orders</Link></li>
              <li><Link href="/custom-inquiry" className="hover:underline">Custom Product Inquiry</Link></li>
              <li><Link href="/bag" className="hover:underline">Your Shopping Bag</Link></li>
              <li><Link href="/wishlist" className="hover:underline">Your Wishlist</Link></li>
              <li><Link href="/compare" className="hover:underline">Compare Pieces</Link></li>
              <li><Link href="/recent" className="hover:underline">Recently Viewed</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Direct Concierge</p>
            <div className="mt-3 space-y-2 text-xs text-[#DDDDDD]">
              <p className="text-white">Owner: {BUSINESS_INFO.owner}</p>
              <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="flex items-center gap-1.5 text-[#FEBD69] hover:underline">
                <Phone className="h-3.5 w-3.5" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <p>Country: {BUSINESS_INFO.country}</p>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#FFD814] px-3 py-1.5 text-xs font-bold text-[#0F1111] hover:bg-[#F7CA00]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Currency Strip (#131921) */}
      <div className="border-t border-[#3A4553] bg-[#131921] py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#CCCCCC] sm:flex-row">
          <div className="flex items-center gap-4">
            <span className="font-display text-lg font-bold tracking-[0.2em] text-white">DECOR</span>
            <div className="inline-flex rounded border border-[#565959] bg-[#232F3E] p-0.5">
              {(['USD', 'INR'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`rounded px-2.5 py-1 text-[11px] font-bold transition ${
                    currency === code ? 'bg-[#FEBD69] text-[#0F1111]' : 'text-[#DDDDDD]'
                  }`}
                >
                  {code === 'USD' ? '$ USD' : '₹ INR'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
            <span>© {year} {BUSINESS_INFO.fullBusinessName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
