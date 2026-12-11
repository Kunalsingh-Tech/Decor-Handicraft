import { BUSINESS_INFO, CURRENCY_CONFIG, type CurrencyCode } from '@/config/business';

export interface ExchangeRateState {
  usdToInr: number;
  timestamp: string;
  source: 'configured' | 'fallback';
}

export function getExchangeRateState(): ExchangeRateState {
  const envRate = Number(process.env.NEXT_PUBLIC_USD_TO_INR_RATE);
  if (Number.isFinite(envRate) && envRate > 10 && envRate < 500) {
    return {
      usdToInr: envRate,
      timestamp: BUSINESS_INFO.exchangeRateTimestamp,
      source: 'configured',
    };
  }
  return {
    usdToInr: BUSINESS_INFO.defaultUsdToInrRate,
    timestamp: BUSINESS_INFO.exchangeRateTimestamp,
    source: 'fallback',
  };
}

export function convertPrice(baseUsdPrice: number, currency: CurrencyCode, rate = getExchangeRateState().usdToInr): number {
  if (currency === 'USD') {
    return baseUsdPrice;
  }
  return Math.round(baseUsdPrice * rate);
}

export function formatPrice(
  baseUsdPrice: number,
  currency: CurrencyCode,
  rate = getExchangeRateState().usdToInr
): string {
  const value = convertPrice(baseUsdPrice, currency, rate);
  const cfg = CURRENCY_CONFIG[currency];
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    maximumFractionDigits: 0,
  }).format(value);
}
