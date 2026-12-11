'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, ZoomIn, ZoomOut, X } from 'lucide-react';
import type { ProductGalleryImage } from '@/types/catalog';

interface ProductGalleryProps {
  images: ProductGalleryImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const current = images[activeIndex] || images[0];

  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length]);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      {/* Classic Amazon Vertical Thumbnail Strip */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:w-16 sm:shrink-0 sm:flex-col">
        {images.map((img, idx) => (
          <button
            key={`${img.position}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`relative aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-md border-2 bg-[#F7F8F8] sm:w-full ${
              idx === activeIndex ? 'border-[#007185]' : 'border-[#D5D9D9] opacity-75 hover:opacity-100'
            }`}
          >
            <Image src={img.src} alt={img.label} fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main Clean Gallery Frame */}
      <div
        className="relative aspect-[4/5] flex-1 overflow-hidden rounded-xl border border-[#D5D9D9] bg-[#F7F8F8]"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (dx > 45) prev();
          if (dx < -45) next();
          setTouchStartX(null);
        }}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 42vw"
          className="object-cover"
        />

        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-[#D5D9D9] bg-[#FFFFFF]/90 px-3 py-1 text-[10px] font-semibold text-[#0F1111]">
          {current.label}
        </span>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open full-screen gallery"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D9D9] bg-[#FFFFFF]/90 text-[#0F1111] shadow-xs"
        >
          <Expand className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D5D9D9] bg-[#FFFFFF]/90 text-[#0F1111]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D5D9D9] bg-[#FFFFFF]/90 text-[#0F1111]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[115] flex flex-col justify-between bg-[#131921]/95 p-4 text-[#F7F8F8] sm:p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFD814]">{current.label}</p>
                <p className="font-display text-lg">{productName}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A96E]/40"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    setZoomed(false);
                  }}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A96E]/40"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative mx-auto my-4 flex h-[70vh] w-full max-w-3xl items-center justify-center overflow-auto">
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`relative h-full w-full cursor-zoom-in transition-transform duration-300 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              >
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prev}
                className="rounded-full border border-[#C9A96E]/40 px-4 py-2 text-xs font-semibold"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={next}
                className="rounded-full border border-[#C9A96E]/40 px-4 py-2 text-xs font-semibold"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
