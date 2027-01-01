import React from 'react';
import { STORE_CONFIG } from '../config';
import { usePageMeta } from '../hooks/usePageMeta';

export const PrivacyPolicyPage: React.FC = () => {
  usePageMeta(
    'Privacy Policy',
    'How Blue Heaven handles shopping bag data, wishlist preferences, and WhatsApp checkout.'
  );

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header>
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          Store Policies
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy">Privacy Policy</h1>
        <p className="text-sm text-navy-muted mt-3">
          Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-navy-muted">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">No Account or Payment Storage</h2>
          <p>
            This website is a static storefront. {STORE_CONFIG.brandName} does not require account
            registration, does not store your personal information in a remote database, and never
            collects credit card, debit card, UPI, or bank details on this site.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Local Browser Storage</h2>
          <p>
            Your shopping bag and wishlist items are saved solely inside your browser&apos;s{' '}
            <code className="text-sm bg-powder-50 px-1.5 py-0.5 rounded text-navy">localStorage</code>{' '}
            so they remain available when you refresh the page. You can clear them at any time using
            the &ldquo;Clear bag&rdquo; or &ldquo;Clear wishlist&rdquo; buttons, or through your
            browser settings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">WhatsApp Checkout</h2>
          <p>
            When you fill in your name, phone number, and delivery address on the Checkout page,
            those details are used exclusively in your browser to compose a pre-filled WhatsApp
            message. Nothing is transmitted until you choose to open WhatsApp and send the message
            yourself. WhatsApp&apos;s own privacy policy applies once you use their service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-navy">Contact</h2>
          <p>
            If you have any questions about this privacy policy, email us at{' '}
            <a
              href={`mailto:${STORE_CONFIG.email}`}
              className="text-navy underline underline-offset-4 hover:text-gold-dark"
            >
              {STORE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
