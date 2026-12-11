import { BUSINESS_INFO, type CurrencyCode } from '@/config/business';
import { formatPrice } from '@/lib/currency';
import type { Product } from '@/types/catalog';

export interface BagItemInput {
  product: Product;
  variantName: string;
  sizeLabel: string;
  quantity: number;
  unitUsdPrice: number;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryMessage(params: {
  product: Product;
  variantName: string;
  sizeLabel: string;
  quantity: number;
  unitUsdPrice: number;
  currency: CurrencyCode;
  pageUrl: string;
  rate?: number;
}): string {
  const totalUsd = params.unitUsdPrice * params.quantity;
  const displayedUnit = formatPrice(params.unitUsdPrice, params.currency, params.rate);
  const displayedTotal = formatPrice(totalUsd, params.currency, params.rate);

  return [
    'Hello DECOR HANDICRAFT, I am interested in the following product. Please confirm its availability, final price and shipping details.',
    '',
    `Product Name: ${params.product.name}`,
    `SKU: ${params.product.sku}`,
    `Collection: ${params.product.collection}`,
    `Selected Finish/Variant: ${params.variantName}`,
    `Selected Size: ${params.sizeLabel}`,
    `Quantity: ${params.quantity}`,
    `Displayed Unit Price (${params.currency}): ${displayedUnit}`,
    `Estimated Total (${params.currency}): ${displayedTotal}`,
    `Status: ${params.product.verificationStatus === 'verified' ? 'Verified Listing' : 'Staging Catalog Preview'}`,
    `Product URL: ${params.pageUrl}`,
    '',
    'Kindly advise availability, final quotation, and dispatch timeline.',
  ].join('\n');
}

export function buildBagInquiryMessage(params: {
  items: BagItemInput[];
  currency: CurrencyCode;
  subtotalUsd: number;
  rate?: number;
  notes?: string;
}): string {
  const lines = [
    'Hello DECOR HANDICRAFT, I would like to inquire about availability, final pricing, and shipping for my curated selection:',
    '',
  ];

  params.items.forEach((item, index) => {
    const lineTotal = formatPrice(item.unitUsdPrice * item.quantity, params.currency, params.rate);
    lines.push(
      `${index + 1}. ${item.product.name} (${item.product.sku})`,
      `   Variant: ${item.variantName} | Size: ${item.sizeLabel} | Qty: ${item.quantity} | Est. ${lineTotal}`
    );
  });

  lines.push(
    '',
    `Selected Currency: ${params.currency}`,
    `Estimated Selection Subtotal: ${formatPrice(params.subtotalUsd, params.currency, params.rate)}`
  );

  if (params.notes?.trim()) {
    lines.push(`Additional Notes: ${params.notes.trim()}`);
  }

  lines.push('', 'Please confirm item availability, final pricing, packaging, and shipping details.');
  return lines.join('\n');
}

export function buildBulkInquiryMessage(params: {
  companyOrBuyer: string;
  contactPhone: string;
  country: string;
  categories: string;
  estimatedQuantity: string;
  targetTimeline: string;
  notes: string;
}): string {
  return [
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I would like to request a Bulk / Wholesale quotation:',
    '',
    `Name / Studio / Business: ${params.companyOrBuyer || 'Not specified'}`,
    `Contact Phone / WhatsApp: ${params.contactPhone || 'Not specified'}`,
    `Destination Country: ${params.country || 'Not specified'}`,
    `Categories of Interest: ${params.categories || 'General Handicraft Collection'}`,
    `Estimated Order Quantity: ${params.estimatedQuantity || 'To be discussed'}`,
    `Target Timeline: ${params.targetTimeline || 'Flexible'}`,
    `Project Notes: ${params.notes || 'None'}`,
  ].join('\n');
}

export function buildCustomInquiryMessage(params: {
  name: string;
  projectType: string;
  material: string;
  dimensions: string;
  finish: string;
  quantity: string;
  notes: string;
}): string {
  return [
    'Hello DECOR HANDICRAFT (Attn: Abdullah), I have a Custom Product / Bespoke Design inquiry:',
    '',
    `Client / Designer Name: ${params.name || 'Not specified'}`,
    `Project Type: ${params.projectType || 'Bespoke Décor'}`,
    `Preferred Material: ${params.material || 'Solid Brass'}`,
    `Target Dimensions: ${params.dimensions || 'To be discussed'}`,
    `Preferred Finish: ${params.finish || 'Champagne Gold'}`,
    `Estimated Quantity: ${params.quantity || '1'}`,
    `Design Brief: ${params.notes || 'Please share feasibility and quotation.'}`,
  ].join('\n');
}
