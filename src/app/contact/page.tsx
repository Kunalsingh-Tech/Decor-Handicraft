import type { Metadata } from 'next';
import Link from 'next/link';
import { Globe, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact DECOR HANDICRAFT owner ${BUSINESS_INFO.owner} directly by phone or WhatsApp at ${BUSINESS_INFO.phoneDisplay}.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const waHref = buildWhatsAppUrl(
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like to discuss a product or order inquiry.'
  );

  return (
    <section className="mx-auto max-w-5xl px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">Direct Concierge</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111]">Contact DECOR HANDICRAFT</h1>
        <p className="mt-2 text-sm text-[#565959]">
          Reach owner {BUSINESS_INFO.owner} directly for availability, quotations, bulk orders, and dispatch details.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
          <UserCheck className="h-5 w-5 text-[#007185]" />
          <p className="mt-3 text-xs font-bold uppercase text-[#007185]">Business Principal</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1111]">{BUSINESS_INFO.owner}</h2>
          <p className="mt-1 text-sm text-[#565959]">{BUSINESS_INFO.fullBusinessName}</p>
        </div>

        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
          <Globe className="h-5 w-5 text-[#007185]" />
          <p className="mt-3 text-xs font-bold uppercase text-[#007185]">Origin & Language</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1111]">{BUSINESS_INFO.country}</h2>
          <p className="mt-1 text-sm text-[#565959]">Language: {BUSINESS_INFO.language}</p>
        </div>

        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
          <Phone className="h-5 w-5 text-[#007185]" />
          <p className="mt-3 text-xs font-bold uppercase text-[#007185]">Telephone</p>
          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="mt-1 block font-display text-2xl font-bold text-[#0F1111] hover:text-[#007185]">
            {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>

        <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
          <MessageCircle className="h-5 w-5 text-[#007185]" />
          <p className="mt-3 text-xs font-bold uppercase text-[#007185]">Official WhatsApp</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#0F1111]">{BUSINESS_INFO.phoneDisplay}</p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" />
            Open WhatsApp Chat
          </a>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-5 text-xs font-bold text-[#007185]">
        <Link href="/bulk-order" className="hover:underline">Bulk & Wholesale Inquiry →</Link>
        <Link href="/custom-inquiry" className="hover:underline">Custom Product Inquiry →</Link>
      </div>
    </section>
  );
}
