'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Heart, Home, Search, ShoppingCart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function MobileBottomDock() {
  const pathname = usePathname();
  const { wishlistIds, bagTotalQuantity } = useStore();

  const items = [
    { href: '/', label: 'Home', icon: Home, active: pathname === '/' },
    {
      href: '/collections',
      label: 'Explore',
      icon: Compass,
      active: pathname.startsWith('/collections') || pathname.startsWith('/shop'),
    },
    { href: '/search', label: 'Search', icon: Search, active: pathname === '/search' },
    {
      href: '/wishlist',
      label: 'Wishlist',
      icon: Heart,
      badge: wishlistIds.length,
      active: pathname === '/wishlist',
    },
    {
      href: '/bag',
      label: 'Bag',
      icon: ShoppingCart,
      badge: bagTotalQuantity,
      active: pathname === '/bag',
    },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D5D9D9] bg-white px-2 py-1 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
      style={{ paddingBottom: 'calc(0.35rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className={`relative flex min-w-[56px] flex-col items-center justify-center rounded-lg px-2 py-1 ${
                item.active ? 'text-[#007185] font-bold' : 'text-[#565959]'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" strokeWidth={item.active ? 2.2 : 1.75} />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF9900] px-1 text-[9px] font-bold text-[#0F1111] tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="mt-0.5 text-[10px]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
