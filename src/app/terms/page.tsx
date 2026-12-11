import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/config/business';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Showroom usage and inquiry confirmation notice for DECOR HANDICRAFT.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-3 pb-20 pt-6 sm:px-6">
      <div className="space-y-4 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#565959] sm:p-8">
        <h1 className="font-display text-3xl font-bold text-[#0F1111]">Terms & Conditions</h1>
        <div className="rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-3.5 text-xs font-semibold text-[#007185]">
          Unpublished Policy Notice: Complete commercial terms remain unpublished until approved by owner{' '}
          {BUSINESS_INFO.owner}.
        </div>
        <p>
          Items labeled Staging Preview are demonstration catalog entries. Submitting a WhatsApp inquiry does not
          constitute a paid transaction until confirmed directly with {BUSINESS_INFO.fullBusinessName} (
          {BUSINESS_INFO.phoneDisplay}).
        </p>
      </div>
    </section>
  );
}
