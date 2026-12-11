'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  filterAndSortProducts,
  getAllCollections,
  getFilterFacets,
  type CatalogFilters,
  type SortOption,
} from '@/lib/catalog';
import { ProductCard } from '@/components/product/ProductCard';

interface CatalogExplorerProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  initialFilters?: CatalogFilters;
  hideCollectionStrip?: boolean;
}

const PAGE_BATCH = 24;

export function CatalogExplorer({
  title,
  subtitle,
  eyebrow = 'DECOR HANDICRAFT Marketplace',
  initialFilters = {},
  hideCollectionStrip = false,
}: CatalogExplorerProps) {
  const collections = useMemo(() => getAllCollections(), []);
  const facets = useMemo(() => getFilterFacets(), []);

  const [filters, setFilters] = useState<CatalogFilters>(initialFilters);
  const [sort, setSort] = useState<SortOption>('featured');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const matchingProducts = useMemo(() => filterAndSortProducts(filters, sort), [filters, sort]);
  const visibleProducts = matchingProducts.slice(0, visibleLimit);
  const hasMore = visibleLimit < matchingProducts.length;

  const updateFilter = <K extends keyof CatalogFilters>(key: K, val: CatalogFilters[K]) => {
    setVisibleLimit(PAGE_BATCH);
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === val ? undefined : val,
    }));
  };

  const clearFilters = () => {
    setVisibleLimit(PAGE_BATCH);
    setFilters(initialFilters);
  };

  const FilterPanelContent = () => (
    <div className="space-y-5 text-xs text-[#0F1111]">
      {!hideCollectionStrip && (
        <div>
          <p className="font-bold text-[#0F1111]">Collections</p>
          <ul className="mt-2 space-y-1.5">
            <li>
              <button
                type="button"
                onClick={() => {
                  setVisibleLimit(PAGE_BATCH);
                  setFilters((p) => ({ ...p, collection: undefined }));
                }}
                className={`text-left hover:text-[#007185] ${
                  !filters.collection ? 'font-bold text-[#007185]' : 'text-[#565959]'
                }`}
              >
                All Collections
              </button>
            </li>
            {collections.map((c) => (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => updateFilter('collection', c.slug)}
                  className={`text-left hover:text-[#007185] ${
                    filters.collection === c.slug ? 'font-bold text-[#007185]' : 'text-[#565959]'
                  }`}
                >
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="border-t border-[#E7E7E7] pt-4">
        <p className="font-bold text-[#0F1111]">Material</p>
        <ul className="mt-2 space-y-1.5">
          {facets.materials.map((mat) => (
            <li key={mat}>
              <button
                type="button"
                onClick={() => updateFilter('material', mat)}
                className={`text-left hover:text-[#007185] ${
                  filters.material === mat ? 'font-bold text-[#007185]' : 'text-[#565959]'
                }`}
              >
                {mat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E7E7E7] pt-4">
        <p className="font-bold text-[#0F1111]">Finish</p>
        <ul className="mt-2 space-y-1.5">
          {facets.finishes.map((fin) => (
            <li key={fin}>
              <button
                type="button"
                onClick={() => updateFilter('finish', fin)}
                className={`text-left hover:text-[#007185] ${
                  filters.finish === fin ? 'font-bold text-[#007185]' : 'text-[#565959]'
                }`}
              >
                {fin}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E7E7E7] pt-4">
        <p className="font-bold text-[#0F1111]">Room</p>
        <ul className="mt-2 space-y-1.5">
          {facets.rooms.map((rm) => (
            <li key={rm}>
              <button
                type="button"
                onClick={() => updateFilter('room', rm)}
                className={`text-left hover:text-[#007185] ${
                  filters.room === rm ? 'font-bold text-[#007185]' : 'text-[#565959]'
                }`}
              >
                {rm}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E7E7E7] pt-4">
        <p className="font-bold text-[#0F1111]">Price (USD Base)</p>
        <ul className="mt-2 space-y-1.5">
          {[
            { label: 'Under $100', min: undefined, max: 100 },
            { label: '$100 – $220', min: 100, max: 220 },
            { label: '$220 – $380', min: 220, max: 380 },
            { label: '$380 & Above', min: 380, max: undefined },
          ].map((tier) => {
            const active = filters.minPriceUsd === tier.min && filters.maxPriceUsd === tier.max;
            return (
              <li key={tier.label}>
                <button
                  type="button"
                  onClick={() => {
                    setVisibleLimit(PAGE_BATCH);
                    setFilters((p) =>
                      active
                        ? { ...p, minPriceUsd: undefined, maxPriceUsd: undefined }
                        : { ...p, minPriceUsd: tier.min, maxPriceUsd: tier.max }
                    );
                  }}
                  className={`text-left hover:text-[#007185] ${
                    active ? 'font-bold text-[#007185]' : 'text-[#565959]'
                  }`}
                >
                  {tier.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-[#E7E7E7] pt-4">
        <p className="font-bold text-[#0F1111]">Availability</p>
        <ul className="mt-2 space-y-1.5">
          {facets.availability.map((st) => (
            <li key={st}>
              <button
                type="button"
                onClick={() => updateFilter('availability', st)}
                className={`text-left hover:text-[#007185] ${
                  filters.availability === st ? 'font-bold text-[#007185]' : 'text-[#565959]'
                }`}
              >
                {st}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-[1500px] px-3 pb-16 pt-5 sm:px-5">
      {/* Top Amazon-Style Result Toolbar (NO product counts!) */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] px-4 py-3 shadow-xs">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">{eyebrow}</p>
          <h1 className="font-display text-2xl font-bold text-[#0F1111] sm:text-3xl">{title}</h1>
          <p className="text-xs text-[#565959]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D5D9D9] bg-[#F7F8F8] px-3 text-xs font-semibold text-[#0F1111] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-9 rounded-lg border border-[#D5D9D9] bg-[#F7F8F8] px-3 text-xs font-semibold text-[#0F1111] focus:border-[#007185] focus:outline-none"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="newest">Sort by: Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Desktop Amazon-Style Left Sidebar */}
        <aside className="hidden rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-4 lg:col-span-3 lg:block xl:col-span-2">
          <div className="mb-3 flex items-center justify-between border-b border-[#E7E7E7] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F1111]">Department Filters</span>
            <button type="button" onClick={clearFilters} className="text-[11px] font-semibold text-[#007185] hover:underline">
              Clear
            </button>
          </div>
          <FilterPanelContent />
        </aside>

        {/* Main Grid */}
        <div className="lg:col-span-9 xl:col-span-10">
          {visibleProducts.length === 0 ? (
            <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-12 text-center">
              <p className="font-display text-2xl font-bold text-[#0F1111]">No matching pieces found</p>
              <p className="mt-2 text-sm text-[#565959]">
                Clear your selected filters to explore all creations.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="btn-champagne mt-5 rounded-full px-6 py-2.5 text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {visibleProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} priority={idx < 4} />
              ))}
            </div>
          )}

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((n) => n + PAGE_BATCH)}
                className="rounded-full border border-[#D5D9D9] bg-[#FFFFFF] px-10 py-3 text-xs font-bold uppercase tracking-wider text-[#0F1111] shadow-xs hover:bg-[#F7F8F8]"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[95] flex items-end bg-black/55 lg:hidden"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[82vh] w-full flex-col rounded-t-2xl bg-[#FFFFFF] text-[#0F1111]"
            >
              <div className="flex items-center justify-between border-b border-[#E7E7E7] px-5 py-3.5">
                <p className="font-bold text-[#0F1111]">Filter Creations</p>
                <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <FilterPanelContent />
              </div>
              <div className="flex gap-3 border-t border-[#E7E7E7] p-4">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full border border-[#D5D9D9] px-5 py-2.5 text-xs font-bold"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-champagne flex-1 rounded-full py-2.5 text-xs font-bold"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
