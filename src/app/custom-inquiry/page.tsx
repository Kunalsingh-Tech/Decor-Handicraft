import type { Metadata } from 'next';
import { CustomInquiryView } from '@/components/pages/CustomInquiryView';

export const metadata: Metadata = {
  title: 'Custom Product Inquiry',
  description:
    'Commission bespoke handicraft dimensions, finishes, and decorative objects with DECOR HANDICRAFT.',
  alternates: { canonical: '/custom-inquiry' },
};

export default function CustomInquiryPage() {
  return <CustomInquiryView />;
}
