import type { Metadata } from 'next';
import { CompareView } from '@/components/pages/CompareView';

export const metadata: Metadata = {
  title: 'Compare Pieces',
  robots: { index: false, follow: false },
};

export default function ComparePage() {
  return <CompareView />;
}
