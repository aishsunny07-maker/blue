/**
 * Central store configuration for Blue Heaven.
 * Update your WhatsApp number, email, social handles, and shipping rules here.
 */

export const STORE_CONFIG = {
  brandName: 'Blue Heaven',
  tagline: 'Thoughtfully crafted hair accessories for everyday grace and special occasions.',

  /**
   * WhatsApp number in international format WITHOUT '+' or spaces.
   * Example for India (+91 98765 43210): '919876543210'
   * Replace this sample number with your real business WhatsApp number.
   */
  whatsappNumber: '919876543210',
  displayPhone: '+91 98765 43210',

  /** Contact email and location */
  email: 'hello@blueheavenaccessories.example',
  location: 'Jaipur, Rajasthan, India',
  supportHours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST',

  /**
   * Shipping rules (in Indian Rupees).
   * Set freeShippingThreshold to 0 to always offer free shipping.
   */
  currencySymbol: '₹',
  freeShippingThreshold: 1499,
  flatShippingFee: 89,

  /** Social media links — replace with your own profile URLs */
  social: {
    instagram: 'https://instagram.com/blueheaven.accessories',
    pinterest: 'https://pinterest.com/blueheavenaccessories',
    facebook: 'https://facebook.com/blueheavenaccessories',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
