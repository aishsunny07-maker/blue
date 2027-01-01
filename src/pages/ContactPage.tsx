import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config';
import { usePageMeta } from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact Us',
    'Reach Blue Heaven via WhatsApp or email for order help, colour matching, or bridal accessory inquiries.'
  );

  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Product or Shade Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before continuing.');
      return;
    }
    setError(null);
    const composed = `Hello ${STORE_CONFIG.brandName}!\n\nName: ${name.trim()}\nTopic: ${topic}\nMessage: ${message.trim()}`;
    setReadyUrl(buildWhatsAppUrl(composed));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          We&apos;re Here to Help
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-navy mb-3">Contact Us</h1>
        <p className="text-base text-navy-muted leading-relaxed">
          Have a question about an accessory, shipping timing, or custom bridal pairing? Reach out
          directly via WhatsApp or email.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Direct Info */}
        <div className="lg:col-span-5 space-y-6 bg-powder-50/80 border border-powder-100 rounded-3xl p-6 sm:p-8">
          <div className="flex items-start gap-3.5">
            <MessageCircle className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg text-navy">WhatsApp</h2>
              <a
                href={buildWhatsAppUrl('Hello Blue Heaven! I have a question.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-navy-muted hover:text-navy underline underline-offset-4"
              >
                {STORE_CONFIG.displayPhone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Mail className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg text-navy">Email</h2>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="text-sm text-navy-muted hover:text-navy underline underline-offset-4 break-all"
              >
                {STORE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg text-navy">Support Hours</h2>
              <p className="text-sm text-navy-muted">{STORE_CONFIG.supportHours}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-lg text-navy">Location</h2>
              <p className="text-sm text-navy-muted">{STORE_CONFIG.location}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-powder-200/70">
            <p className="text-xs font-medium uppercase tracking-wider text-navy-muted mb-2.5">
              Follow Along
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-navy">
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-gold-dark"
              >
                Instagram
              </a>
              <a
                href={STORE_CONFIG.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-gold-dark"
              >
                Pinterest
              </a>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-gold-dark"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Quick WhatsApp Message Composer */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_2px_18px_rgba(20,35,60,0.04)] space-y-5"
        >
          <h2 className="font-serif text-2xl text-navy">Send a Message</h2>

          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-navy mb-1.5">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Meera Iyer"
              className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70"
            />
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-sm font-medium text-navy mb-1.5">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70"
            >
              <option>Product or Shade Question</option>
              <option>Bridal Styling Inquiry</option>
              <option>Order or Shipping Update</option>
              <option>Bulk or Gift Hamper Request</option>
              <option>General Feedback</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-navy mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              className="w-full rounded-xl border border-ivory-dark bg-ivory/40 px-4 py-3 text-sm text-navy focus:border-powder-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-powder-200/70 resize-y"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-700">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
            >
              <span>Prepare WhatsApp Message</span>
            </button>

            {readyUrl && (
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-navy bg-powder-50 px-6 py-3 text-sm font-medium text-navy hover:bg-powder-100 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open WhatsApp</span>
              </a>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
