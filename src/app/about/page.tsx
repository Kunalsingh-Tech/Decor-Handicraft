import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About DECOR HANDICRAFT',
  description:
    'Learn about DECOR HANDICRAFT — an Indian artisan décor house led by Abdullah, crafting decorative brass, copper, resin, and horn objects.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const waHref = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like to learn more about your craftsmanship and collections.'
  );

  return (
    <section className="mx-auto max-w-[1440px] px-3 pb-20 pt-6 sm:px-6">
      <div className="grid items-center gap-8 rounded-xl border border-[#D5D9D9] bg-[#FFFFFF] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">The House of DECOR</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111] sm:text-5xl">
            {BUSINESS_INFO.tagline}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#565959] sm:text-base">
            {BUSINESS_INFO.fullBusinessName} is an Indian decorative handicraft enterprise founded and led by{' '}
            <strong className="text-[#0F1111]">{BUSINESS_INFO.owner}</strong>. Specializing in{' '}
            {BUSINESS_INFO.category.toLowerCase()}, our storefront delivers effortless marketplace convenience with
            direct owner stewardship.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 rounded-lg border border-[#D5D9D9] bg-[#F7F8F8] p-4 text-xs">
            <div>
              <p className="font-bold uppercase text-[#007185]">Owner</p>
              <p className="mt-0.5 text-sm font-semibold text-[#0F1111]">{BUSINESS_INFO.owner}</p>
            </div>
            <div>
              <p className="font-bold uppercase text-[#007185]">Country</p>
              <p className="mt-0.5 text-sm font-semibold text-[#0F1111]">{BUSINESS_INFO.country}</p>
            </div>
            <div>
              <p className="font-bold uppercase text-[#007185]">Direct Contact</p>
              <p className="mt-0.5 text-sm font-semibold text-[#0F1111]">{BUSINESS_INFO.phoneDisplay}</p>
            </div>
            <div>
              <p className="font-bold uppercase text-[#007185]">Currencies</p>
              <p className="mt-0.5 text-sm font-semibold text-[#0F1111]">USD ($) & INR (₹)</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold">
              <MessageCircle className="h-4 w-4" />
              Connect on WhatsApp
            </a>
            <Link href="/collections" className="rounded-full border border-[#D5D9D9] bg-[#F7F8F8] px-6 py-2.5 text-xs font-bold text-[#0F1111]">
              Explore Collections
            </Link>
          </div>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#D5D9D9] lg:col-span-6">
          <Image
            src="/images/editorial/craftsmanship-atelier.webp"
            alt="Hand-chased solid brass craftsmanship"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
