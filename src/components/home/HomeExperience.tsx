'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MessageCircle,
  Phone,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { CollectionMeta, Product } from '@/types/catalog';
import { BUSINESS_INFO } from '@/config/business';
import { useStore } from '@/context/StoreContext';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { ProductCard } from '@/components/product/ProductCard';

interface HomeExperienceProps {
  collections: CollectionMeta[];
  featured: Product[];
  newArrivals: Product[];
  luxuryPieces: Product[];
  spotlightProducts: Product[];
}

const HERO_SLIDES = [
  {
    eyebrow: 'DECOR HANDICRAFT · ATELIER COLLECTION',
    title: 'Crafted Beyond Time.',
    subtitle: 'Hand-hammered golden brass bowls, fluted vases, decorative trays, and sculptural home décor.',
    ctaLabel: 'Explore All Collections',
    ctaHref: '/collections',
    secondaryLabel: 'Shop All Pieces',
    secondaryHref: '/shop',
    image: '/images/banners/banner-artisan-craft.webp',
  },
  {
    eyebrow: 'DINING & HOSTING SANCTUARY',
    title: 'Timeless Craftsmanship.',
    subtitle: 'Hammered brass serving platters, rose-copper pitchers, horn mugs, and artisan cutlery.',
    ctaLabel: 'Explore Dining & Table',
    ctaHref: '/home-decor?room=Dining%20%26%20Table',
    secondaryLabel: 'New Arrivals',
    secondaryHref: '/new-arrivals',
    image: '/images/banners/banner-dining-poster.webp',
  },
  {
    eyebrow: 'FESTIVE & ARCHITECTURAL GIFTING',
    title: 'Extraordinary Living.',
    subtitle: 'Curated gift sets, pillar candle holders, keepsake boxes, and custom wholesale commissions.',
    ctaLabel: 'Explore Gift Collections',
    ctaHref: '/collections/gift-collections',
    secondaryLabel: 'Bulk & Custom Orders',
    secondaryHref: '/bulk-order',
    image: '/images/banners/banner-gifting-poster.webp',
  },
  {
    eyebrow: 'LIVING ROOM & GALLERY',
    title: 'Sculptural Metalwork.',
    subtitle: 'Direct concierge inquiries with owner Abdullah — zero login required, USD & INR ready.',
    ctaLabel: 'Explore Luxury Editions',
    ctaHref: '/luxury-collection',
    secondaryLabel: 'Discover Our Craft',
    secondaryHref: '/about',
    image: '/images/editorial/living-room-editorial.webp',
  },
];

const HOME_FAQS = [
  {
    q: 'Do I need a customer account or login to browse and order?',
    a: 'No. DECOR HANDICRAFT works completely without accounts, passwords, or OTPs. Your shopping bag, wishlist, comparison tray, and currency choice are saved locally in your browser.',
  },
  {
    q: 'How do I confirm availability, final pricing, and shipping?',
    a: 'Add items to your Shopping Bag or open any product page and tap "Inquire on WhatsApp" to send your exact SKU, finish, size, and quantity directly to owner Abdullah on +91-73106-46809.',
  },
  {
    q: 'Can I switch between USD ($) and INR (₹)?',
    a: 'Yes. USD ($) is the default display currency and INR (₹) is available anytime from the top header, footer, and shopping bag.',
  },
  {
    q: 'Do you accept bulk wholesale or custom design inquiries?',
    a: 'Yes. Visit Bulk Orders or Custom Design in the navigation bar to send project dimensions, finishes, and volume quantities directly to Abdullah.',
  },
];

function ProductCarouselRow({
  title,
  badge,
  linkLabel,
  linkHref,
  products,
  autoPlay = false,
}: {
  title: string;
  badge?: string;
  linkLabel: string;
  linkHref: string;
  products: Product[];
  autoPlay?: boolean;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollBy = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    if (dir === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 20) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: dir * 520, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!autoPlay || paused) return;
    const id = window.setInterval(() => {
      scrollBy(1);
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoPlay, paused]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mx-auto max-w-[1500px] px-3 sm:px-5"
    >
      <div className="rounded-md border border-[#D5D9D9] bg-white p-4 shadow-xs sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-xl font-bold text-[#0F1111] sm:text-2xl">{title}</h2>
            {badge && (
              <span className="rounded bg-[#CC0C39] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {badge}
              </span>
            )}
          </div>
          <Link href={linkHref} className="text-xs font-semibold text-[#007185] hover:text-[#C7511F] hover:underline">
            {linkLabel}
          </Link>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={`Scroll ${title} left`}
            className="absolute left-0 top-1/2 z-20 hidden h-20 w-10 -translate-y-1/2 items-center justify-center rounded-r-md border border-[#D5D9D9] bg-white/95 text-[#0F1111] shadow-md hover:bg-[#F7F8F8] md:flex"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div ref={railRef} className="no-scrollbar flex gap-3 overflow-x-auto pb-2 sm:gap-4">
            {products.map((product) => (
              <div key={product.id} className="w-[48vw] shrink-0 sm:w-[225px] md:w-[240px]">
                <ProductCard product={product} compact />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={`Scroll ${title} right`}
            className="absolute right-0 top-1/2 z-20 hidden h-20 w-10 -translate-y-1/2 items-center justify-center rounded-l-md border border-[#D5D9D9] bg-white/95 text-[#0F1111] shadow-md hover:bg-[#F7F8F8] md:flex"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}

export function HomeExperience({
  collections,
  featured,
  newArrivals,
  luxuryPieces,
}: HomeExperienceProps) {
  const { reducedMotion } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Smooth auto-advancing Hero Banner Carousel
  useEffect(() => {
    if (heroPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [heroPaused, reducedMotion]);

  const slide = HERO_SLIDES[slideIdx];
  const whatsappDirect = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I am browsing your showroom and would like to inquire about your collections.'
  );

  const bentoGroups = [
    {
      title: 'Brass & Copper Craftsmanship',
      cta: 'See brass & copper',
      href: '/collections',
      items: collections.slice(0, 4),
    },
    {
      title: 'Tableware, Trays & Candles',
      cta: 'Explore dining & décor',
      href: '/home-decor',
      items: collections.slice(2, 6),
    },
    {
      title: 'Sculptures, Boxes & Wall Art',
      cta: 'Explore statement pieces',
      href: '/luxury-collection',
      items: collections.slice(7, 11),
    },
  ];

  const secondRowGroups = [
    {
      title: 'Shop by Room Sanctuary',
      cta: 'Explore Home Décor',
      href: '/home-decor',
      tiles: [
        { name: 'Living Room', image: '/images/editorial/living-room-editorial.webp', href: '/home-decor?room=Living%20Room' },
        { name: 'Dining & Table', image: '/images/banners/banner-dining-poster.webp', href: '/home-decor?room=Dining%20%26%20Table' },
        { name: 'Study & Atelier', image: '/images/showcase/prod-decorative-box.webp', href: '/home-decor?room=Study%20%26%20Atelier' },
        { name: 'Foyer & Gallery', image: '/images/showcase/prod-gift-set.webp', href: '/home-decor?room=Foyer%20%26%20Gallery' },
      ],
    },
    {
      title: 'Shop by Artisan Material',
      cta: 'Filter all materials',
      href: '/shop',
      tiles: [
        { name: 'Solid Brass', image: '/images/showcase/prod-candle-holder.webp', href: '/shop?material=Solid%20Brass' },
        { name: 'Brushed Copper', image: '/images/showcase/prod-copper-pitcher.webp', href: '/collections/copper-handicrafts' },
        { name: 'Artisan Resin', image: '/images/showcase/prod-resin-bowl.webp', href: '/collections/resin-bowls' },
        { name: 'Hammered Trays', image: '/images/showcase/prod-decorative-tray.webp', href: '/collections/decorative-trays' },
      ],
    },
    {
      title: 'Collector & Gift Editions',
      cta: 'View Gift Collections',
      href: '/collections/gift-collections',
      tiles: [
        { name: 'Gift Ensembles', image: '/images/showcase/prod-gift-set.webp', href: '/collections/gift-collections' },
        { name: 'Festive Display', image: '/images/banners/banner-gifting-poster.webp', href: '/luxury-collection' },
        { name: 'Keepsake Boxes', image: '/images/showcase/prod-decorative-box.webp', href: '/collections/decorative-boxes' },
        { name: 'Candle Trio', image: '/images/showcase/prod-candle-holder.webp', href: '/collections/candle-holders' },
      ],
    },
    {
      title: 'Atelier Shelf Highlights',
      cta: 'Explore All Collections',
      href: '/collections',
      tiles: [
        { name: 'Brass Bowls', image: '/images/banners/banner-artisan-craft.webp', href: '/collections/brass-bowls' },
        { name: 'Copper Pitchers', image: '/images/showcase/prod-copper-pitcher.webp', href: '/collections/copper-handicrafts' },
        { name: 'Resin Bowls', image: '/images/showcase/prod-resin-bowl.webp', href: '/collections/resin-bowls' },
        { name: 'Serving Trays', image: '/images/showcase/prod-decorative-tray.webp', href: '/collections/decorative-trays' },
      ],
    },
  ];

  return (
    <div className="space-y-5 bg-[#EAEDED] pb-12 text-[#0F1111]">
      {/* 1. AUTO-ANIMATED AMAZON HERO BANNER CAROUSEL */}
      <section
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        className="relative mx-auto max-w-[1520px] overflow-hidden bg-[#131921]"
      >
        <div className="relative h-[380px] w-full sm:h-[470px] lg:h-[540px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={{ opacity: 0.35, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="(max-width: 1520px) 100vw, 1520px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Left-to-right gradient & classic Amazon bottom fade into #EAEDED */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#131921]/85 via-[#131921]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#EAEDED] via-[#EAEDED]/65 to-transparent" />

          {/* Animated Slide Text */}
          <div className="relative z-10 flex h-full max-w-2xl flex-col justify-center px-6 pb-20 sm:px-14">
            <motion.p
              key={`eyebrow-${slideIdx}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#FEBD69]"
            >
              {slide.eyebrow}
            </motion.p>
            <motion.h1
              key={`title-${slideIdx}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl lg:text-6xl"
            >
              {slide.title}
            </motion.h1>
            <motion.p
              key={`sub-${slideIdx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-3 text-sm leading-relaxed text-[#F0F2F2] sm:text-base"
            >
              {slide.subtitle}
            </motion.p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={slide.ctaHref}
                className="btn-champagne rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                {slide.ctaLabel}
              </Link>
              <Link
                href={slide.secondaryHref}
                className="rounded-full border border-white/60 bg-[#131921]/65 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#232F3E]"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Left / Right Arrows + Slide Dots */}
          <button
            type="button"
            onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous hero banner"
            className="absolute left-2 top-1/3 z-20 flex h-12 w-10 items-center justify-center rounded text-white/90 hover:bg-black/30"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
            aria-label="Next hero banner"
            className="absolute right-2 top-1/3 z-20 flex h-12 w-10 items-center justify-center rounded text-white/90 hover:bg-black/30"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <div className="absolute bottom-24 right-6 z-20 flex gap-2 sm:bottom-32 sm:right-10">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-[#FFD814]' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ICONIC AMAZON OVERLAPPING 4-CARD QUADRANT ROW */}
      <section className="relative z-20 mx-auto -mt-20 max-w-[1500px] px-3 sm:-mt-28 sm:px-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bentoGroups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col justify-between rounded-md border border-[#D5D9D9] bg-white p-4 shadow-sm"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F1111]">{group.title}</h2>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {group.items.map((col) => (
                    <Link key={col.slug} href={`/collections/${col.slug}`} className="group block">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-[#F7F8F8]">
                        <Image
                          src={col.heroImage}
                          alt={col.name}
                          fill
                          sizes="(max-width: 640px) 42vw, 180px"
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-1 truncate text-[11px] font-medium text-[#0F1111] group-hover:text-[#007185]">
                        {col.name}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={group.href}
                className="mt-4 inline-block text-xs font-semibold text-[#007185] hover:text-[#C7511F] hover:underline"
              >
                {group.cta}
              </Link>
            </div>
          ))}

          {/* 4th Card: Direct Guest Concierge Card */}
          <div className="flex flex-col justify-between rounded-md border border-[#D5D9D9] bg-white p-5 shadow-sm">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">
                Guest Showroom · No Login
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#0F1111]">
                Direct Concierge with Abdullah
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#565959]">
                Browse freely in USD ($) or INR (₹), save to Wishlist or Bag, and confirm availability directly on
                WhatsApp.
              </p>

              <div className="mt-4 space-y-2">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-champagne flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
                <Link
                  href="/bulk-order"
                  className="btn-amber-secondary flex w-full items-center justify-center rounded-full py-2 text-xs font-bold"
                >
                  Bulk & Wholesale Inquiry
                </Link>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-[#EAEDED] pt-3 text-[11px] text-[#565959]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#007600]" />
              <span>Crafted in India · Direct Owner Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AUTO-ANIMATED COLLECTION THUMBNAIL STRIP */}
      <section className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="rounded-md border border-[#D5D9D9] bg-white p-4 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F1111] sm:text-xl">
              Explore Departments by Thumbnail
            </h2>
            <Link href="/collections" className="text-xs font-semibold text-[#007185] hover:underline">
              All Departments
            </Link>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {collections.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group flex w-24 shrink-0 flex-col items-center text-center sm:w-28"
              >
                <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#D5D9D9] bg-[#F7F8F8] transition group-hover:border-[#FFA41C] sm:h-24 sm:w-24">
                  <Image src={col.heroImage} alt={col.name} fill sizes="96px" className="object-cover" />
                </div>
                <span className="mt-1.5 line-clamp-2 text-[11px] font-medium text-[#0F1111] group-hover:text-[#007185]">
                  {col.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AUTO-ANIMATED SHOWROOM MARQUEE BANNER */}
      <div className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="overflow-hidden rounded-md bg-[#232F3E] py-2.5 text-white">
          <div className="animate-marquee items-center gap-8 text-xs font-semibold tracking-wider">
            {[
              'SOLID BRASS BOWLS',
              'FLUTED BRASS VASES',
              'HAMMERED DECORATIVE TRAYS',
              'ARTISAN RESIN VESSELS',
              'POLISHED HORN MUGS',
              'PILLAR CANDLE HOLDERS',
              'COPPER CARAFES & PITCHERS',
              'CUSTOM & BULK COMMISSIONS',
              'SOLID BRASS BOWLS',
              'FLUTED BRASS VASES',
              'HAMMERED DECORATIVE TRAYS',
              'ARTISAN RESIN VESSELS',
              'POLISHED HORN MUGS',
              'PILLAR CANDLE HOLDERS',
            ].map((label, idx) => (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-2 whitespace-nowrap px-4">
                <Sparkles className="h-3.5 w-3.5 text-[#FEBD69]" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 5. AUTO-DRIFTING FEATURED CREATIONS CAROUSEL */}
      <ProductCarouselRow
        title="Featured Creations from Our Atelier"
        badge="Curated"
        linkLabel="See all featured"
        linkHref="/featured"
        products={featured}
        autoPlay
      />

      {/* 6. WIDE PROMOTIONAL POSTER BANNER #1 (ARTISAN ATELIER) */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-[1500px] px-3 sm:px-5"
      >
        <Link
          href="/collections/brass-bowls"
          className="group relative block overflow-hidden rounded-md border border-[#D5D9D9] bg-[#131921] shadow-sm"
        >
          <div className="relative h-52 w-full sm:h-72">
            <Image
              src="/images/banners/banner-artisan-craft.webp"
              alt="Hand-hammered brass bowls and trays atelier poster"
              fill
              sizes="(max-width: 1500px) 100vw, 1500px"
              className="object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131921]/90 via-[#131921]/45 to-transparent" />
            <div className="relative z-10 flex h-full max-w-xl flex-col justify-center px-6 sm:px-10">
              <span className="w-fit rounded bg-[#FEBD69] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0F1111]">
                Signature Brassware Poster
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                Hand-Hammered Brass Bowls & Vases
              </h2>
              <p className="mt-1.5 text-xs text-[#E7E7E7] sm:text-sm">
                Warm champagne patina and architectural silhouettes crafted in India.
              </p>
              <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#FFD814] px-5 py-2 text-xs font-bold text-[#0F1111]">
                Shop Brass Bowls <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </Link>
      </motion.section>

      {/* 7. NEW ARRIVALS CAROUSEL */}
      <ProductCarouselRow
        title="New Arrivals in Handicrafts & Décor"
        badge="New"
        linkLabel="Explore new arrivals"
        linkHref="/new-arrivals"
        products={newArrivals}
      />

      {/* 8. SECOND 4-CARD AMAZON QUADRANT ROW */}
      <section className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {secondRowGroups.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-md border border-[#D5D9D9] bg-white p-4 shadow-xs"
            >
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F1111]">{card.title}</h2>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {card.tiles.map((t) => (
                    <Link key={t.name} href={t.href} className="group block">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded bg-[#F7F8F8]">
                        <Image
                          src={t.image}
                          alt={t.name}
                          fill
                          sizes="(max-width: 640px) 42vw, 180px"
                          className="object-cover"
                        />
                      </div>
                      <p className="mt-1 truncate text-[11px] font-medium text-[#0F1111] group-hover:text-[#007185]">
                        {t.name}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href={card.href}
                className="mt-4 inline-block text-xs font-semibold text-[#007185] hover:text-[#C7511F] hover:underline"
              >
                {card.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DUAL PROMOTIONAL POSTERS (DINING & GIFTING) */}
      <section className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/collections/decorative-trays"
            className="group relative block overflow-hidden rounded-md border border-[#D5D9D9] bg-[#131921]"
          >
            <div className="relative h-56 w-full sm:h-64">
              <Image
                src="/images/banners/banner-dining-poster.webp"
                alt="Dining table brass trays and copper pitchers poster"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131921] via-[#131921]/40 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FEBD69]">
                  Tabletop & Hosting Poster
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Decorative Trays & Copper Pitchers
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#FFD814]">
                  Explore Trays <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/collections/gift-collections"
            className="group relative block overflow-hidden rounded-md border border-[#D5D9D9] bg-[#131921]"
          >
            <div className="relative h-56 w-full sm:h-64">
              <Image
                src="/images/banners/banner-gifting-poster.webp"
                alt="Luxury brass gift collections poster"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131921] via-[#131921]/40 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FEBD69]">
                  Corporate & Milestone Poster
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Curated Luxury Gift Collections
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#FFD814]">
                  Explore Gift Sets <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 10. LUXURY ARCHITECTURAL EDITIONS CAROUSEL */}
      <ProductCarouselRow
        title="Luxury Architectural Editions"
        linkLabel="View luxury collection"
        linkHref="/luxury-collection"
        products={luxuryPieces}
        autoPlay
      />

      {/* 11. TRADE, BESPOKE & BRAND STORY BANNER */}
      <section className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-md border border-[#D5D9D9] bg-[#232F3E] p-6 text-white sm:p-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FEBD69]">
                Hospitality & Retail Sourcing
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold sm:text-3xl">
                Bulk, Wholesale & Custom Design Commissions
              </h2>
              <p className="mt-2 text-sm text-[#DDDDDD]">
                Sourcing bespoke dimensions, custom brass finishes, or volume gift collections? Submit your
                specification directly to owner {BUSINESS_INFO.owner}.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/bulk-order" className="btn-champagne rounded-full px-5 py-2 text-xs font-bold">
                Bulk Order Inquiry
              </Link>
              <Link
                href="/custom-inquiry"
                className="rounded-full border border-white/50 px-5 py-2 text-xs font-semibold text-white hover:bg-[#37475A]"
              >
                Custom Product Inquiry
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[#D5D9D9] bg-white p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">
                {BUSINESS_INFO.fullBusinessName} · {BUSINESS_INFO.country}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F1111] sm:text-3xl">
                {BUSINESS_INFO.secondaryTagline}
              </h2>
              <p className="mt-2 text-sm text-[#565959]">
                All prices default to USD ($) with INR (₹) conversion available. For immediate assistance, call{' '}
                {BUSINESS_INFO.phoneDisplay} or message on WhatsApp.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D5D9D9] bg-[#F7F8F8] px-5 py-2 text-xs font-bold text-[#0F1111] hover:bg-[#EAEDED]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#007185] hover:underline"
              >
                About DECOR HANDICRAFT <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ ACCORDION */}
      <section className="mx-auto max-w-[1500px] px-3 sm:px-5">
        <div className="rounded-md border border-[#D5D9D9] bg-white p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAEDED] pb-4">
            <h2 className="font-display text-xl font-bold text-[#0F1111] sm:text-2xl">
              Frequently Asked Questions
            </h2>
            <Link href="/faq" className="text-xs font-semibold text-[#007185] hover:underline">
              View all FAQs
            </Link>
          </div>
          <div className="divide-y divide-[#EAEDED]">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-3.5 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0F1111] sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#565959] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && <p className="pb-4 text-xs leading-relaxed text-[#565959] sm:text-sm">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
