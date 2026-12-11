import type { Metadata } from 'next';
import { BUSINESS_INFO } from '@/config/business';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Guest-first localStorage privacy disclosure for DECOR HANDICRAFT.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-3 pb-20 pt-6 sm:px-6">
      <div className="space-y-4 rounded-lg border border-[#D5D9D9] bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#565959] sm:p-8">
        <h1 className="font-display text-3xl font-bold text-[#0F1111]">Privacy Policy</h1>
        <div className="rounded-md border border-[#D5D9D9] bg-[#F7F8F8] p-3.5 text-xs font-semibold text-[#007185]">
          Pending Owner Approval: Full statutory privacy clauses await publication approval by {BUSINESS_INFO.owner}.
        </div>
        <p>
          {BUSINESS_INFO.fullBusinessName} does not require customer accounts, passwords, OTP logins, or user
          registration.
        </p>
        <p>
          Non-sensitive preferences (display currency, wishlist, bag, comparison tray, and recently viewed items) are
          stored locally in your browser&apos;s <code>localStorage</code>.
        </p>
      </div>
    </section>
  );
}
