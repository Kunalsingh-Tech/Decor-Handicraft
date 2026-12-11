import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/config/business';
import { FaqView, type FaqEntry } from '@/components/pages/FaqView';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers on ordering without login, USD/INR currency conversion, material care, bulk inquiries, and WhatsApp confirmation at DECOR HANDICRAFT.',
  alternates: { canonical: '/faq' },
};

const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'Do I need an account, login, or OTP to browse or inquire?',
    answer:
      'No. Customer login, registration, and OTP verification are completely disabled. You can browse all collections, save wishlist items, compare pieces, and send shopping bag inquiries freely as a guest.',
  },
  {
    question: 'How does ordering via WhatsApp work?',
    answer: `Every product page and the Shopping Bag generate a structured inquiry message containing the SKU, variant, size, quantity, currency, and product URL. Sending it opens WhatsApp with owner ${BUSINESS_INFO.owner} (${BUSINESS_INFO.phoneDisplay}) so availability, final pricing, and dispatch can be confirmed directly.`,
  },
  {
    question: 'Does sending a WhatsApp message mean my order is paid or confirmed?',
    answer:
      'No. Generating or sending a WhatsApp inquiry requests availability and quotation confirmation only. No order is considered paid or finalized until confirmed directly with the business owner.',
  },
  {
    question: 'How are USD ($) and INR (₹) prices handled?',
    answer:
      'USD ($) is the default display currency across DECOR HANDICRAFT, and INR (₹) can be toggled from the header, footer, or bag. Converted INR figures are transparent estimates calculated from our configured exchange rate.',
  },
  {
    question: 'Are all catalog listings currently verified live inventory?',
    answer:
      'Items labeled as Staging Preview represent demonstration catalog records awaiting final owner confirmation of stock, photography, and final commercial pricing.',
  },
  {
    question: 'How should I care for solid brass, copper, horn, and resin handicrafts?',
    answer:
      'Wipe solid brass and copper gently with a dry microfibre cloth; avoid abrasive chemicals that strip natural patinas. Natural horn pieces should only be rinsed with cool water and never exposed to hot liquids or dishwashers.',
  },
  {
    question: 'Can architects, retailers, or hospitality teams request bulk or custom pieces?',
    answer:
      'Yes. Visit our Bulk Order Inquiry or Custom Product Inquiry pages to submit your specifications directly to Abdullah on WhatsApp.',
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ENTRIES.map((e) => ({
      '@type': 'Question',
      name: e.question,
      acceptedAnswer: { '@type': 'Answer', text: e.answer },
    })),
  };

  return (
    <section className="mx-auto max-w-4xl px-3 pb-20 pt-6 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mb-5 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#007185]">Client Clarity</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#0F1111]">Frequently Asked Questions</h1>
      </div>
      <FaqView entries={FAQ_ENTRIES} />
    </section>
  );
}
