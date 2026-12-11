import type { Metadata } from 'next';
import { BulkOrderView } from '@/components/pages/BulkOrderView';

export const metadata: Metadata = {
  title: 'Bulk Order Inquiry',
  description:
    'Request wholesale and bulk handicraft quotations directly from DECOR HANDICRAFT owner Abdullah on +91-73106-46809.',
  alternates: { canonical: '/bulk-order' },
};

export default function BulkOrderPage() {
  return <BulkOrderView />;
}
