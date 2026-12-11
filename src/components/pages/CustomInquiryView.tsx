'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '@/config/business';
import { buildCustomInquiryMessage, buildWhatsAppUrl } from '@/lib/whatsapp';

export function CustomInquiryView() {
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('Architectural Residence');
  const [material, setMaterial] = useState('Solid Brass');
  const [dimensions, setDimensions] = useState('');
  const [finish, setFinish] = useState('Burnished Champagne Gold');
  const [quantity, setQuantity] = useState('1');
  const [notes, setNotes] = useState('');

  const waHref = buildWhatsAppUrl(
    buildCustomInquiryMessage({
      name,
      projectType,
      material,
      dimensions,
      finish,
      quantity,
      notes,
    })
  );

  return (
    <section className="mx-auto max-w-4xl px-3 pb-20 pt-6 sm:px-6">
      <div className="mb-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">Bespoke Commissions</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111]">Custom Product Inquiry</h1>
        <p className="mt-2 text-sm text-[#565959]">
          Consult directly with owner {BUSINESS_INFO.owner} on custom dimensions, finishes, and designs.
        </p>
      </div>

      <div className="rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Your Name / Design Studio</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Client or Architect Name"
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Project Context</label>
            <input
              type="text"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Preferred Material</label>
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            >
              <option>Solid Brass</option>
              <option>Solid Copper</option>
              <option>Cast Bronze</option>
              <option>Artisan Resin</option>
              <option>Natural Horn & Brass</option>
              <option>Mixed Materials</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Preferred Finish</label>
            <input
              type="text"
              value={finish}
              onChange={(e) => setFinish(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Target Dimensions</label>
            <input
              type="text"
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              placeholder="e.g. 45 cm diameter × 18 cm H"
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-[#0F1111]">Quantity</label>
            <input
              type="text"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] px-3 py-2.5 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-xs font-bold text-[#0F1111]">Design Concept / Reference Notes</label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe silhouette, surface texture, or reference piece..."
            className="mt-1.5 w-full rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-3 text-sm text-[#0F1111] focus:border-[#007185] focus:outline-none"
          />
        </div>

        <div className="mt-6">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" />
            Send Custom Brief on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
