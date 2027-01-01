import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { formatINR } from '../utils/format';
import { usePageMeta } from '../hooks/usePageMeta';

const FAQ_ITEMS = [
  {
    q: 'How do I place an order?',
    a: 'Add your chosen accessories to your bag, select your preferred colour option, and click "Checkout via WhatsApp". Enter your name, phone number, and delivery address to generate a pre-filled WhatsApp message. Send it to us and we will confirm stock availability and next steps right away.',
  },
  {
    q: 'Do I need to enter card or bank details on the website?',
    a: 'No. Blue Heaven never collects card numbers, CVV codes, UPI PINs, or bank account information on this website. Payment options are shared directly during your WhatsApp order confirmation.',
  },
  {
    q: 'How much does shipping cost?',
    a:
      STORE_CONFIG.freeShippingThreshold > 0
        ? `Orders above ${formatINR(STORE_CONFIG.freeShippingThreshold)} qualify for complimentary shipping across India. Orders below that amount have a flat shipping charge of ${formatINR(STORE_CONFIG.flatShippingFee)}.`
        : 'We offer complimentary standard shipping across India.',
  },
  {
    q: 'How should I care for silk scrunchies and pearl accessories?',
    a: 'Keep pearls, gold-tone leaves, and metal clips away from perfume, hairspray, and direct moisture. Wipe clips gently with a soft dry cloth. Hand wash silk-finish scrunchies gently in cool water with mild soap and air dry flat in the shade.',
  },
  {
    q: 'Are bridal pieces flexible to style?',
    a: 'Yes. Our bridal hair vine is hand-twisted on malleable wire so your hairstylist can curve it around low buns, half-up braids, or open waves. Loop ends secure cleanly with standard bobby pins.',
  },
  {
    q: 'Can I request gift wrapping or shade advice?',
    a: 'Of course. Add a note during checkout or message us on WhatsApp directly with your outfit colour so we can help pair clips, headbands, or bridal pins before your order is dispatched.',
  },
];

export const FaqPage: React.FC = () => {
  usePageMeta(
    'Frequently Asked Questions',
    'Answers about ordering on WhatsApp, shipping fees in India, and caring for your Blue Heaven hair accessories.'
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <header className="mb-10 text-center">
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          Help Centre
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-navy-muted">
          Everything you need to know about ordering, shipping, and caring for your accessories.
        </p>
      </header>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-button-${idx}`;
          return (
            <div
              key={item.q}
              className="rounded-2xl bg-white border border-ivory-dark overflow-hidden"
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-powder-50/40 transition-colors"
              >
                <span className="font-serif text-lg text-navy leading-snug">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-navy-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-navy' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-6 pb-5 text-sm leading-relaxed text-navy-muted border-t border-ivory-dark/60 pt-4"
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center text-sm text-navy-muted">
        Still have a question?{' '}
        <Link to="/contact" className="text-navy font-medium underline underline-offset-4 hover:text-gold-dark">
          Send us a message
        </Link>
        .
      </div>
    </div>
  );
};
