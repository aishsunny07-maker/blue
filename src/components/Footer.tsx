import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-ivory mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="font-serif text-2xl font-semibold text-ivory tracking-tight inline-block">
              {STORE_CONFIG.brandName}
            </Link>
            <p className="text-sm leading-relaxed text-powder-100/85 max-w-xs">
              {STORE_CONFIG.tagline}
            </p>
            <div className="flex items-center gap-4 pt-1 text-sm text-powder-200">
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light transition-colors underline underline-offset-4 decoration-powder-300/40"
              >
                Instagram
              </a>
              <a
                href={STORE_CONFIG.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light transition-colors underline underline-offset-4 decoration-powder-300/40"
              >
                Pinterest
              </a>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light transition-colors underline underline-offset-4 decoration-powder-300/40"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="font-serif text-base text-gold-light mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-powder-100/85">
              <li>
                <Link to="/shop" className="hover:text-ivory transition-colors">
                  All Accessories
                </Link>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category.name)}`}
                    className="hover:text-ivory transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Policies */}
          <div>
            <h3 className="font-serif text-base text-gold-light mb-4">Information</h3>
            <ul className="space-y-2.5 text-sm text-powder-100/85">
              <li>
                <Link to="/about" className="hover:text-ivory transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-ivory transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-ivory transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-ivory transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-base text-gold-light mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-powder-100/85">
              <li>
                <a
                  href={buildWhatsAppUrl('Hello Blue Heaven! I have a question about your hair accessories.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ivory transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light shrink-0" aria-hidden="true" />
                  <span>{STORE_CONFIG.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="inline-flex items-start gap-2 hover:text-ivory transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{STORE_CONFIG.email}</span>
                </a>
              </li>
              <li className="text-powder-200/80 leading-relaxed pt-1">
                {STORE_CONFIG.location}
                <br />
                {STORE_CONFIG.supportHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-powder-200/80">
          <p>© {currentYear} {STORE_CONFIG.brandName}. All rights reserved.</p>
          <p>All prices displayed in Indian Rupees (INR).</p>
        </div>
      </div>
    </footer>
  );
};
