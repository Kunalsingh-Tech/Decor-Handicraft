'use client';

import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { buildBulkInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';

export function BulkOrderView() {
  const [companyOrBuyer, setCompanyOrBuyer] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [country, setCountry] = useState('');
  const [categories, setCategories] = useState('Brass Bowls & Decorative Trays');
  const [estimatedQuantity, setEstimatedQuantity] = useState('25 – 100 units');
  const [targetTimeline, setTargetTimeline] = useState('');
  const [notes, setNotes] = useState('');

  const waHref = buildWhatsAppUrl(
    buildBulkInquiryMessage({
      companyOrBuyer,
      contactPhone,
      country,
      categories,
      estimatedQuantity,
      targetTimeline,
      notes,
    })
  );

  return (
    <section className="mx-auto max-w-4xl px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">Trade & Wholesale</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111]">Bulk Order Inquiry</h1>
        <p className="mt-2 text-sm text-[#565959]">
          Prepare your wholesale specification brief below to send directly to owner {BUSINESS_INFO.owner} on WhatsApp.
        </p>
      </div>

      <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Your Name / Studio / Company</label>
            <input
              type="text"
              value={companyOrBuyer}
              onChange={(e) => setCompanyOrBuyer(e.target.value)}
              placeholder="e.g. Atelier Studio"
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Phone / WhatsApp Number</label>
            <input
              type="tel"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              placeholder="+1 / +91 ..."
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Destination Country</label>
            <input
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g. India, UAE, USA, UK"
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Estimated Quantity</label>
            <input
              type="text"
              value={estimatedQuantity}
              onChange={(e) => setEstimatedQuantity(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Collections of Interest</label>
            <input
              type="text"
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Target Dispatch Timeline</label>
            <input
              type="text"
              value={targetTimeline}
              onChange={(e) => setTargetTimeline(e.target.value)}
              placeholder="e.g. Within 45 days"
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-xs font-bold text-[#0F1111]">Project Notes / SKU References</label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share product SKUs, finish preferences, packaging requirements..."
            className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-3 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" />
            Send Bulk Brief on WhatsApp
          </a>
          <a
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#D5D9D9] bg-[#F7F8F8] px-6 py-3 text-xs font-bold text-[#0F1111]"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
