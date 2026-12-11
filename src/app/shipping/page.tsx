import type { Metadata } from 'next';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Shipping Information',
  description: 'Direct shipping confirmation notice for DECOR HANDICRAFT orders from India.',
  alternates: { canonical: '/shipping' },
};

export default function ShippingPage() {
  const waHref = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like to confirm shipping options and transit details for my location.'
  );

  return (
    <section className="mx-auto max-w-3xl px-3 pb-20 pt-6 sm:px-6">
      <div className="space-y-4 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#565959] sm:p-8">
        <h1 className="font-display text-3xl font-bold text-[#0F1111]">Shipping Information</h1>
        <div className="rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-3.5 text-xs font-semibold text-[#007185]">
          Policy Publication Notice: Detailed courier schedules and formal shipping clauses are pending final approval
          by owner {BUSINESS_INFO.owner}.
        </div>
        <p>
          All creations ship from {BUSINESS_INFO.country}. Freight quotes, crating, and dispatch timelines are
          confirmed per inquiry directly with {BUSINESS_INFO.owner} ({BUSINESS_INFO.phoneDisplay}).
        </p>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-champagne inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold">
          <MessageCircle className="h-4 w-4" />
          Confirm Shipping on WhatsApp
        </a>
      </div>
    </section>
  );
}
