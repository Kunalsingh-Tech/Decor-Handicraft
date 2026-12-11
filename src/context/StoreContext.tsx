'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CurrencyCode } from '@/config/business';
import { getExchangeRateState } from '@/lib/currency';
import { getProductById } from '@/lib/catalog';
import type { Product } from '@/types/catalog';

export interface BagLineItem {
  key: string;
  productId: string;
  variantName: string;
  sizeLabel: string;
  quantity: number;
  unitUsdPrice: number;
}

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;
  exchangeRate: number;
  exchangeTimestamp: string;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  bagItems: BagLineItem[];
  addToBag: (params: {
    product: Product;
    variantName?: string;
    sizeLabel?: string;
    quantity?: number;
    unitUsdPrice?: number;
  }) => void;
  updateBagQty: (key: string, quantity: number) => void;
  removeFromBag: (key: string) => void;
  clearBag: () => void;
  bagTotalQuantity: number;
  bagSubtotalUsd: number;
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  isCompared: (productId: string) => boolean;
  clearCompare: () => void;
  recentlyViewedIds: string[];
  recordViewed: (productId: string) => void;
  recentSearches: string[];
  recordSearch: (term: string) => void;
  clearRecentSearches: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  lowPerfMode: boolean;
  reducedMotion: boolean;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEYS = {
  currency: 'decor_currency_v1',
  wishlist: 'decor_wishlist_v1',
  bag: 'decor_bag_v1',
  compare: 'decor_compare_v1',
  recent: 'decor_recent_v1',
  searches: 'decor_searches_v1',
};

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const rateState = useMemo(() => getExchangeRateState(), []);
  const [hydrated, setHydrated] = useState(false);
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowPerfMode, setLowPerfMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const savedCur = safeReadJson<CurrencyCode>(STORAGE_KEYS.currency, 'USD');
    setCurrencyState(savedCur === 'INR' ? 'INR' : 'USD');
    setWishlistIds(safeReadJson<string[]>(STORAGE_KEYS.wishlist, []));
    setBagItems(safeReadJson<BagLineItem[]>(STORAGE_KEYS.bag, []));
    setCompareIds(safeReadJson<string[]>(STORAGE_KEYS.compare, []));
    setRecentlyViewedIds(safeReadJson<string[]>(STORAGE_KEYS.recent, []));
    setRecentSearches(safeReadJson<string[]>(STORAGE_KEYS.searches, []));

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    // Detect low-memory / save-data Android devices for adaptive performance
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    const isLowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2;
    const isSlowNet = Boolean(nav.connection?.saveData) || nav.connection?.effectiveType === '2g';
    setLowPerfMode(isLowMem || isSlowNet);

    setHydrated(true);
    return () => motionQuery.removeEventListener('change', onMotionChange);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {}
  }, [currency, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bagItems));
    } catch {}
  }, [bagItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
    } catch {}
  }, [compareIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewedIds));
    } catch {}
  }, [recentlyViewedIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.searches, JSON.stringify(recentSearches));
    } catch {}
  }, [recentSearches, hydrated]);

  const setCurrency = useCallback((c: CurrencyCode) => {
    setCurrencyState(c);
    showToast(`Currency switched to ${c === 'USD' ? 'USD ($)' : 'INR (₹)'}`);
  }, [showToast]);

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => {
      const next = prev === 'USD' ? 'INR' : 'USD';
      showToast(`Currency switched to ${next === 'USD' ? 'USD ($)' : 'INR (₹)'}`);
      return next;
    });
  }, [showToast]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return next;
    });
  }, [showToast]);

  const isWishlisted = useCallback((id: string) => wishlistIds.includes(id), [wishlistIds]);

  const addToBag = useCallback(
    ({
      product,
      variantName,
      sizeLabel,
      quantity = 1,
      unitUsdPrice,
    }: {
      product: Product;
      variantName?: string;
      sizeLabel?: string;
      quantity?: number;
      unitUsdPrice?: number;
    }) => {
      const vName = variantName || product.availableVariants[0]?.name || product.finish;
      const sLabel = sizeLabel || product.availableSizes[1]?.label || product.availableSizes[0]?.label || 'Standard';
      const uPrice = unitUsdPrice ?? product.baseUsdPrice;
      const key = `${product.id}__${vName}__${sLabel}`;

      setBagItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            variantName: vName,
            sizeLabel: sLabel,
            quantity: Math.max(product.minimumOrderQuantity, quantity),
            unitUsdPrice: uPrice,
          },
        ];
      });
      showToast(`Added ${product.name} to Bag`);
    },
    [showToast]
  );

  const updateBagQty = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setBagItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBagItems((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const prod = getProductById(item.productId);
        const minQty = prod?.minimumOrderQuantity ?? 1;
        return { ...item, quantity: Math.max(minQty, quantity) };
      })
    );
  }, []);

  const removeFromBag = useCallback((key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
    showToast('Removed from Shopping Bag');
  }, [showToast]);

  const clearBag = useCallback(() => setBagItems([]), []);

  const bagTotalQuantity = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotalUsd = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.unitUsdPrice * item.quantity, 0),
    [bagItems]
  );

  const toggleCompare = useCallback((productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from Comparison');
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('Comparison holds up to 4 pieces');
        return [...prev.slice(1), productId];
      }
      showToast('Added to Comparison');
      return [...prev, productId];
    });
  }, [showToast]);

  const isCompared = useCallback((id: string) => compareIds.includes(id), [compareIds]);
  const clearCompare = useCallback(() => setCompareIds([]), []);

  const recordViewed = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 24));
  }, []);

  const recordSearch = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 8));
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);

  const value: StoreContextValue = {
    currency,
    setCurrency,
    toggleCurrency,
    exchangeRate: rateState.usdToInr,
    exchangeTimestamp: rateState.timestamp,
    wishlistIds,
    toggleWishlist,
    isWishlisted,
    bagItems,
    addToBag,
    updateBagQty,
    removeFromBag,
    clearBag,
    bagTotalQuantity,
    bagSubtotalUsd,
    compareIds,
    toggleCompare,
    isCompared,
    clearCompare,
    recentlyViewedIds,
    recordViewed,
    recentSearches,
    recordSearch,
    clearRecentSearches,
    searchOpen,
    setSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    lowPerfMode,
    reducedMotion,
    toastMessage,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
