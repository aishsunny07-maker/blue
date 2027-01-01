import { STORE_CONFIG } from '../config';

/** Format a numeric price in Indian Rupees (e.g. ₹1,299). */
export function formatINR(amount: number): string {
  return `${STORE_CONFIG.currencySymbol}${amount.toLocaleString('en-IN')}`;
}

/** Calculate shipping fee based on subtotal and store configuration. */
export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  if (STORE_CONFIG.freeShippingThreshold <= 0) return 0;
  return subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.flatShippingFee;
}
