import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config';
import { calculateShipping, formatINR } from '../utils/format';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export const CheckoutPage: React.FC = () => {
  usePageMeta(
    'WhatsApp Checkout',
    'Complete your Blue Heaven hair accessories order with a pre-filled WhatsApp message. No card or bank details required.'
  );

  const { cart, cartSubtotal, clearCart, showToast } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const shipping = calculateShipping(cartSubtotal);
  const total = cartSubtotal + shipping;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (address.trim().length < 10) {
      next.address = 'Please enter your full delivery address including city and PIN code.';
    }
    return next;
  };

  const composeOrderMessage = (): string => {
    const lines: string[] = [
      `Hello ${STORE_CONFIG.brandName}! I would like to place an order:`,
      '',
      ...cart.map(
        (item, index) =>
          `${index + 1}. ${item.name} (${item.colorName}) × ${item.quantity} — ${formatINR(item.price * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatINR(cartSubtotal)}`,
      `Shipping: ${shipping === 0 ? 'Free' : formatINR(shipping)}`,
      `Total: ${formatINR(total)}`,
      '',
      'Customer Details:',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Address: ${address.trim()}`,
    ];

    if (note.trim()) {
      lines.push(`Note: ${note.trim()}`);
    }

    lines.push('', 'Please confirm availability and payment/delivery details. Thank you!');
    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const message = composeOrderMessage();
    const url = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setWhatsappUrl(url);
    showToast('Order message ready for WhatsApp');
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      showToast('Order message copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Unable to copy automatically');
    }
  };

  if (cart.length === 0 && !submittedMessage) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-powder-100 text-navy-muted flex items-center justify-center mb-5">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl text-navy mb-3">Nothing to check out yet</h1>
        <p className="text-navy-muted mb-8 max-w-md mx-auto">
          Add your favourite hair accessories to the bag first, then return here to send your order
          on WhatsApp.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          WhatsApp Order
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl text-navy">Checkout</h1>
        <p className="text-sm sm:text-base text-navy-muted mt-2 max-w-2xl">
          Share your delivery details below to prepare a pre-filled WhatsApp message. We never ask
          for card or bank details on this website.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Form or Prepared Confirmation */}
        <div className="lg:col-span-7">
          {submittedMessage && whatsappUrl ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_2px_18px_rgba(20,35,60,0.05)] space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-full bg-powder-100 text-navy flex items-center justify-center shrink-0">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-navy">Your order message is ready</h2>
                  <p className="text-sm text-navy-muted mt-1">
                    Tap the button below to open WhatsApp with your complete order pre-filled, then
                    hit Send to confirm with {STORE_CONFIG.brandName}.
                  </p>
                </div>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-navy bg-powder-50/80 border border-powder-100 rounded-2xl p-4 sm:p-5 overflow-x-auto">
                {submittedMessage}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 px-5 py-3 text-sm font-medium text-navy hover:bg-powder-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-ivory-dark flex flex-wrap items-center justify-between gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => setSubmittedMessage(null)}
                  className="text-navy-muted underline underline-offset-4 hover:text-navy"
                >
                  Edit delivery details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    showToast('Shopping bag cleared');
                  }}
                  className="text-navy font-medium underline underline-offset-4 hover:text-gold-dark"
                >
                  Clear bag after sending
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_2px_18px_rgba(20,35,60,0.04)] space-y-5"
            >
              <h2 className="font-serif text-2xl text-navy mb-1">Delivery Details</h2>

              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium text-navy mb-1.5">
                  Full Name <span className="text-gold-dark">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Ananya Sharma"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/65 focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70"
                />
                {errors.name && (
                  <p id="error-name" className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-medium text-navy mb-1.5">
                  Phone Number <span className="text-gold-dark">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="e.g. +91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                  className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/65 focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70"
                />
                {errors.phone && (
                  <p id="error-phone" className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-medium text-navy mb-1.5">
                  Delivery Address <span className="text-gold-dark">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  autoComplete="street-address"
                  required
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  placeholder="House/Flat no., Street, Landmark, City, State, PIN Code"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'error-address' : undefined}
                  className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/65 focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70 resize-y"
                />
                {errors.address && (
                  <p id="error-address" className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-note" className="block text-sm font-medium text-navy mb-1.5">
                  Order Note <span className="text-navy-muted font-normal">(optional)</span>
                </label>
                <input
                  id="checkout-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Gift wrap request or delivery timing preference"
                  className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy placeholder:text-navy-muted/65 focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70"
                />
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl bg-powder-50 px-4 py-3.5 text-xs leading-relaxed text-navy-muted">
                <ShieldCheck className="h-4 w-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  No card, UPI, or bank account details are requested on this page. After reviewing
                  your pre-filled message, you confirm everything directly with our team on WhatsApp.
                </span>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-4 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Prepare WhatsApp Order · {formatINR(total)}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 shadow-[0_2px_18px_rgba(20,35,60,0.04)] space-y-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-2xl text-navy">Order Summary</h2>
            <Link to="/cart" className="text-xs font-medium text-navy-muted underline underline-offset-4 hover:text-navy">
              Edit bag
            </Link>
          </div>

          <ul className="divide-y divide-ivory-dark max-h-[340px] overflow-y-auto pr-1">
            {cart.map((item) => (
              <li key={item.key} className="py-3.5 first:pt-0 flex items-center gap-3.5">
                <div className="h-16 w-16 rounded-xl overflow-hidden bg-powder-50 shrink-0">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-base text-navy leading-snug truncate">{item.name}</p>
                  <p className="text-xs text-navy-muted mt-0.5">
                    {item.colorName} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-navy tabular-nums shrink-0">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 text-sm pt-4 border-t border-ivory-dark">
            <div className="flex justify-between text-navy-muted">
              <dt>Subtotal</dt>
              <dd className="tabular-nums font-medium text-navy">{formatINR(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between text-navy-muted">
              <dt>Shipping</dt>
              <dd className="tabular-nums font-medium text-navy">
                {shipping === 0 ? 'Free' : formatINR(shipping)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-ivory-dark text-base font-semibold text-navy">
              <dt>Order Total</dt>
              <dd className="tabular-nums">{formatINR(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};
