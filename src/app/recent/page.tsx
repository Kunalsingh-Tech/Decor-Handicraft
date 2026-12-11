import type { Metadata } from 'next';
import { RecentView } from '@/components/pages/RecentView';

export const metadata: Metadata = {
  title: 'Recently Viewed',
  robots: { index: false, follow: false },
};

export default function RecentPage() {
  return <RecentView />;
}
