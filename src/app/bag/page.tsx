import type { Metadata } from 'next';
import { BagView } from '@/components/pages/BagView';

export const metadata: Metadata = {
  title: 'Shopping Bag',
  robots: { index: false, follow: false },
};

export default function BagPage() {
  return <BagView />;
}
