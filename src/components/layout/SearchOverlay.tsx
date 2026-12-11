'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Clock, Search, Sparkles, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { filterAndSortProducts, getAllCollections } from '@/lib/catalog';
import { formatPrice } from '@/lib/currency';

const QUICK_TERMS = ['Brass Bowl', 'Hammered Tray', 'Horn Mug', 'Candle Holder', 'Brushed Copper', 'Wall Medallion'];

export function SearchOverlay() {
  const router = useRouter();
  const { searchOpen, setSearchOpen, recentSearches, recordSearch, clearRecentSearches, currency, exchangeRate } =
    useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const collections = useMemo(() => getAllCollections().slice(0, 6), []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const instantResults = useMemo(() => {
    if (!query.trim()) return [];
    return filterAndSortProducts({ query }, 'featured').slice(0, 8);
  }, [query]);

  const submitSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    recordSearch(clean);
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(clean)}`);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search DECOR HANDICRAFT catalog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-[#140C07]/95 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-8 sm:pt-10">
            <div className="flex items-center justify-between border-b border-[#C9A96E]/25 pb-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A96E]">
                Atelier Discovery
              </p>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A96E]/30 text-[#FAF3E6] transition hover:border-[#C9A96E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitSearch(query);
              }}
              className="relative mt-6 flex items-center gap-3 border-b border-[#C9A96E]/35 pb-3"
            >
              <Search className="h-6 w-6 shrink-0 text-[#C9A96E]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by piece, material, collection, or SKU..."
                className="w-full bg-transparent font-display text-2xl text-[#FAF3E6] placeholder:text-[#DCCBB3]/50 focus:outline-none sm:text-4xl"
              />
              {query && (
                <button
                  type="submit"
                  className="btn-champagne shrink-0 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  Explore
                </button>
              )}
            </form>

            {/* Suggestions when query is empty */}
            {!query.trim() && (
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
                    <Sparkles className="h-3.5 w-3.5" /> Curated Queries
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {QUICK_TERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-[#C9A96E]/25 bg-[#2F1E13] px-4 py-2 text-xs text-[#FAF3E6] transition hover:border-[#C9A96E] hover:text-[#E6C487]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>

                  {recentSearches.length > 0 && (
                    <div className="mt-8">
                      <div className="flex items-center justify-between">
                        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DCCBB3]">
                          <Clock className="h-3.5 w-3.5" /> Recent Searches
                        </p>
                        <button
                          type="button"
                          onClick={clearRecentSearches}
                          className="text-[11px] text-[#C9A96E] hover:underline"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => setQuery(term)}
                            className="rounded-full border border-[#412A1C] bg-[#28180F] px-3.5 py-1.5 text-xs text-[#DCCBB3] hover:border-[#C9A96E]/40 hover:text-[#FAF3E6]"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
                    Featured Collections
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {collections.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/collections/${c.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-xl border border-[#C9A96E]/15 bg-[#2A1A10] p-2.5 transition hover:border-[#C9A96E]/50"
                      >
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-[#140C07]">
                          <Image src={c.heroImage} alt={c.name} fill sizes="40px" className="object-cover" />
                        </div>
                        <span className="text-xs font-medium text-[#FAF3E6]">{c.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Instant Search Results (ZERO product count counters) */}
            {query.trim() && (
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
                    Matching Creations
                  </p>
                  <button
                    type="button"
                    onClick={() => submitSearch(query)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E6C487] hover:underline"
                  >
                    Open Full Discovery <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {instantResults.length === 0 ? (
                  <div className="rounded-2xl border border-[#C9A96E]/20 bg-[#28180F] p-8 text-center">
                    <p className="font-display text-2xl text-[#FAF3E6]">No matching pieces found</p>
                    <p className="mt-2 text-sm text-[#DCCBB3]">
                      Try searching by material (Brass, Copper, Resin, Horn) or explore our signature collections.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                    {instantResults.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={() => {
                          recordSearch(query);
                          setSearchOpen(false);
                        }}
                        className="group overflow-hidden rounded-2xl border border-[#C9A96E]/18 bg-[#28180F] transition hover:border-[#C9A96E]/60"
                      >
                        <div className="relative aspect-[4/5] bg-[#140C07]">
                          <Image
                            src={p.mainImage}
                            alt={p.imageAltText}
                            fill
                            sizes="(max-width: 640px) 46vw, 22vw"
                            className="object-cover transition duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#C9A96E]">{p.sku}</p>
                          <p className="mt-0.5 line-clamp-1 font-display text-base text-[#FAF3E6]">{p.name}</p>
                          <p className="mt-1 text-xs font-semibold text-[#E6C487] tabular-nums">
                            {formatPrice(p.baseUsdPrice, currency, exchangeRate)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
