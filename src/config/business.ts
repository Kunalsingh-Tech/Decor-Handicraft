export const BUSINESS_INFO = {
  brandName: 'DECOR',
  fullBusinessName: 'DECOR HANDICRAFT',
  owner: 'Abdullah',
  phoneDisplay: '+91-73106-46809',
  phoneRaw: '+917310646809',
  whatsappNumber: '917310646809',
  whatsappBaseUrl: 'https://wa.me/917310646809',
  country: 'India',
  language: 'English',
  defaultCurrency: 'USD' as const,
  secondaryCurrency: 'INR' as const,
  category: 'Handicrafts, decorative products, home décor and artisan merchandise',
  tagline: 'Crafted Beyond Time.',
  secondaryTagline: 'Timeless Craftsmanship. Extraordinary Living.',
  customerAccountsEnabled: false,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://decorhandicraft.example.com',
  defaultUsdToInrRate: 84.5,
  exchangeRateTimestamp: '2026-12-11T00:00:00Z',
} as const;

export const CURRENCY_CONFIG = {
  USD: {
    code: 'USD' as const,
    symbol: '$',
    locale: 'en-US',
    label: 'USD ($)',
  },
  INR: {
    code: 'INR' as const,
    symbol: '₹',
    locale: 'en-IN',
    label: 'INR (₹)',
  },
};

export type CurrencyCode = keyof typeof CURRENCY_CONFIG;
