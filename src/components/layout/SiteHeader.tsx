'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  X,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { filterAndSortProducts, getAllCollections } from '@/lib/catalog';
import { formatPrice } from '@/lib/currency';

const SUB_NAV_LINKS = [
  { href: '/shop', label: 'All Products' },
  { href: '/collections', label: 'Collections' },
  { href: '/collections/brass-bowls', label: 'Brass Bowls' },
  { href: '/collections/brass-vases', label: 'Brass Vases' },
  { href: '/collections/decorative-trays', label: 'Decorative Trays' },
  { href: '/collections/candle-holders', label: 'Candle Holders' },
  { href: '/new-arrivals', label: 'New Arrivals' },
  { href: '/featured', label: 'Featured' },
  { href: '/luxury-collection', label: 'Luxury Editions' },
  { href: '/home-decor', label: 'Home Décor' },
  { href: '/bulk-order', label: 'Bulk Orders' },
  { href: '/custom-inquiry', label: 'Custom Design' },
  { href: '/contact', label: 'Contact Abdullah' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { currency, toggleCurrency, wishlistIds, bagTotalQuantity, recordSearch, exchangeRate } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const collections = useMemo(() => getAllCollections(), []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  const liveSuggestions = useMemo(() => {
    const clean = searchTerm.trim();
    if (!clean) return [];
    return filterAndSortProducts({ query: clean, collection: selectedCat || undefined }, 'featured').slice(0, 6);
  }, [searchTerm, selectedCat]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchTerm.trim();
    if (clean) recordSearch(clean);
    setSearchFocused(false);
    if (selectedCat && !clean) {
      router.push(`/collections/${selectedCat}`);
    } else {
      router.push(`/search?q=${encodeURIComponent(clean)}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-md">
        {/* TIER 1: Classic Amazon Charcoal Navy Header (#131921) */}
        <div className="bg-[#131921] text-white">
          <div className="mx-auto flex max-w-[1520px] flex-wrap items-center gap-2.5 px-3 py-2 sm:flex-nowrap sm:gap-3.5 sm:px-5">
            {/* Mobile Drawer Trigger + DECOR Wordmark (NO .in!) */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open all categories menu"
                className="flex h-10 w-10 items-center justify-center rounded border border-transparent text-white hover:border-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <Link
                href="/"
                className="flex flex-col rounded border border-transparent px-2 py-1 hover:border-white"
                aria-label="DECOR HANDICRAFT Home"
              >
                <span className="font-display text-2xl font-bold tracking-[0.2em] text-white leading-none">
                  DECOR
                </span>
                <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.28em] text-[#FEBD69]">
                  Handicraft
                </span>
              </Link>
            </div>

            {/* Origin / Concierge Badge */}
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded border border-transparent px-2 py-1 text-left hover:border-white xl:flex"
            >
              <MapPin className="h-4 w-4 shrink-0 text-white" />
              <div className="leading-tight">
                <span className="block text-[11px] text-[#CCCCCC]">Dispatched from</span>
                <span className="block text-xs font-bold text-white">India · Abdullah</span>
              </div>
            </Link>

            {/* Full-Width Search Bar with Orange/Gold Submit Button */}
            <div className="relative order-3 w-full sm:order-none sm:flex-1">
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-10 w-full overflow-hidden rounded-md bg-white focus-within:ring-2 focus-within:ring-[#FEBD69]"
              >
                <div className="relative hidden sm:block">
                  <select
                    aria-label="Search in collection"
                    value={selectedCat}
                    onChange={(e) => setSelectedCat(e.target.value)}
                    className="h-full max-w-[148px] appearance-none border-r border-[#CDCDCD] bg-[#E6E6E6] pl-3 pr-7 text-xs font-medium text-[#0F1111] hover:bg-[#DADADA] focus:outline-none"
                  >
                    <option value="">All Craft</option>
                    {collections.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#565959]" />
                </div>

                <input
                  type="search"
                  value={searchTerm}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search DECOR HANDICRAFT — brass bowls, vases, trays, candle holders, SKU..."
                  className="w-full bg-transparent px-3.5 text-sm text-[#0F1111] placeholder:text-[#565959] focus:outline-none"
                />

                <button
                  type="submit"
                  aria-label="Search catalog"
                  className="flex w-12 shrink-0 items-center justify-center bg-[#FEBD69] text-[#0F1111] transition hover:bg-[#F3A847]"
                >
                  <Search className="h-5 w-5" />
                </button>
              </form>

              {searchFocused && liveSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-md border border-[#D5D9D9] bg-white text-[#0F1111] shadow-2xl">
                  {liveSuggestions.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      className="flex items-center gap-3 border-b border-[#EAEDED] px-4 py-2.5 hover:bg-[#F7FAFA]"
                    >
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded bg-[#F7FAFA]">
                        <Image src={item.mainImage} alt={item.name} fill sizes="40px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#0F1111]">{item.name}</p>
                        <p className="truncate text-xs text-[#565959]">
                          {item.collection} · {item.sku}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#0F1111] tabular-nums">
                        {formatPrice(item.baseUsdPrice, currency, exchangeRate)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Right Utility Controls */}
            <div className="ml-auto flex items-center gap-1 sm:ml-0 sm:gap-2">
              <button
                type="button"
                onClick={toggleCurrency}
                aria-label={`Switch currency (currently ${currency})`}
                className="flex h-10 items-center gap-1 rounded border border-transparent px-2.5 text-xs font-bold text-white hover:border-white"
              >
                <span>{currency === 'USD' ? '$ USD' : '₹ INR'}</span>
              </button>

              <Link
                href="/wishlist"
                className="hidden items-center gap-1.5 rounded border border-transparent px-2.5 py-1.5 text-left hover:border-white sm:flex"
              >
                <div className="relative">
                  <Heart className="h-5 w-5 text-white" />
                  {wishlistIds.length > 0 && (
                    <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FEBD69] px-1 text-[10px] font-bold text-[#0F1111]">
                      {wishlistIds.length}
                    </span>
                  )}
                </div>
                <div className="hidden leading-tight md:block">
                  <span className="block text-[10px] text-[#CCCCCC]">Saved</span>
                  <span className="block text-xs font-bold text-white">Wishlist</span>
                </div>
              </Link>

              <Link
                href="/bag"
                aria-label="Shopping Bag"
                className="flex items-end gap-1 rounded border border-transparent px-2.5 py-1.5 hover:border-white"
              >
                <div className="relative">
                  <ShoppingCart className="h-7 w-7 text-white" />
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1 text-xs font-extrabold text-[#FEBD69] tabular-nums">
                    {bagTotalQuantity}
                  </span>
                </div>
                <span className="hidden text-xs font-bold text-white md:inline">Bag</span>
              </Link>
            </div>
          </div>
        </div>

        {/* TIER 2: Classic Amazon Slate Navy Sub-Navbar (#232F3E) */}
        <nav aria-label="Category quick links" className="bg-[#232F3E] text-white">
          <div className="no-scrollbar mx-auto flex max-w-[1520px] items-center gap-1 overflow-x-auto px-3 py-1 sm:px-5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="hidden shrink-0 items-center gap-1 rounded border border-transparent px-2.5 py-1 text-xs font-bold text-white hover:border-white lg:inline-flex"
            >
              <Menu className="h-4 w-4" />
              All
            </button>

            {SUB_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition ${
                    active
                      ? 'border-white bg-[#37475A] text-white font-semibold'
                      : 'border-transparent text-white/95 hover:border-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Left Category Slide Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[90] bg-black/60"
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white text-[#0F1111] shadow-2xl"
            >
              <div className="flex items-center justify-between bg-[#232F3E] px-5 py-4 text-white">
                <div>
                  <p className="font-display text-xl font-bold tracking-[0.14em]">DECOR HANDICRAFT</p>
                  <p className="text-[11px] text-[#CCCCCC]">Guest Showroom · No Login Needed</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded border border-white/30 text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="divide-y divide-[#D5D9D9] p-4">
                <div className="pb-4">
                  <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-[#0F1111]">
                    Shop by Collection
                  </p>
                  <div className="space-y-0.5">
                    {collections.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/collections/${c.slug}`}
                        className="flex items-center justify-between rounded px-2.5 py-2 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
                      >
                        <span>{c.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#565959]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="py-4">
                  <p className="px-2 pb-2 text-xs font-bold uppercase tracking-wider text-[#0F1111]">
                    Showroom & Services
                  </p>
                  <div className="space-y-0.5">
                    {[
                      { href: '/shop', label: 'All Products' },
                      { href: '/new-arrivals', label: 'New Arrivals' },
                      { href: '/featured', label: 'Featured Creations' },
                      { href: '/luxury-collection', label: 'Luxury Collection' },
                      { href: '/home-decor', label: 'Home Décor' },
                      { href: '/compare', label: 'Compare Pieces' },
                      { href: '/recent', label: 'Recently Viewed' },
                      { href: '/bulk-order', label: 'Bulk & Wholesale Orders' },
                      { href: '/custom-inquiry', label: 'Custom Design Inquiry' },
                      { href: '/about', label: 'About DECOR HANDICRAFT' },
                      { href: '/faq', label: 'FAQ' },
                      { href: '/contact', label: 'Contact Abdullah' },
                    ].map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="flex items-center justify-between rounded px-2.5 py-2 text-sm text-[#0F1111] hover:bg-[#EAEDED]"
                      >
                        <span>{l.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#565959]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
