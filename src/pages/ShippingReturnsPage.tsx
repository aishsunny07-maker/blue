import React from 'react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config';
import { formatINR } from '../utils/format';
import { usePageMeta } from '../hooks/usePageMeta';

export const ShippingReturnsPage: React.FC = () => {
  usePageMeta(
    'Shipping & Returns',
    'Read Blue Heaven delivery timelines, shipping rates in India, and return guidelines.'
  );

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header>
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          Store Policies
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy">Shipping &amp; Returns</h1>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-navy-muted">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Shipping Rates</h2>
          <p>
            {STORE_CONFIG.freeShippingThreshold > 0
              ? `We offer complimentary standard shipping across India on orders of ${formatINR(STORE_CONFIG.freeShippingThreshold)} and above. For orders below that amount, a flat shipping charge of ${formatINR(STORE_CONFIG.flatShippingFee)} applies.`
              : 'All standard orders within India ship free of charge.'}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Order Dispatch &amp; Delivery</h2>
          <p>
            Once your order is confirmed on WhatsApp, parcels are typically prepared and dispatched
            within 1–3 working days. Exact estimated delivery times depend on your PIN code and
            will be shared along with tracking details after dispatch.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Damaged Items &amp; Exchanges</h2>
          <p>
            Because hair accessories are personal-care items, we do not accept general returns for
            hygiene reasons. However, if any item arrives damaged or differs from what you ordered,
            please message us on WhatsApp or email within 48 hours of delivery with a clear photo of
            the parcel and item so we can arrange a replacement or resolution.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Cancellations</h2>
          <p>
            To update shades or cancel an order before it ships, reply directly to your WhatsApp
            order thread as soon as possible. Orders already handed to the courier cannot be
            cancelled.
          </p>
        </section>
      </div>

      <div className="pt-6 border-t border-ivory-dark text-sm text-navy-muted">
        Need help with an order?{' '}
        <Link to="/contact" className="text-navy font-medium underline underline-offset-4 hover:text-gold-dark">
          Contact our team
        </Link>
        .
      </div>
    </div>
  );
};
