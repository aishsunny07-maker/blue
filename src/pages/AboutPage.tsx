import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STORE_IMAGES } from '../data/products';
import { STORE_CONFIG } from '../config';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Us',
    'Learn about Blue Heaven, our design approach, and why we focus on calm, comfortable hair accessories.'
  );

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-medium tracking-widest uppercase text-gold-dark">
            Our Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-navy leading-tight">
            Quiet elegance designed for the way you wear your hair every day.
          </h1>
          <p className="text-base leading-relaxed text-navy-muted">
            {STORE_CONFIG.brandName} began with a simple idea: hair accessories should feel light,
            look refined, and hold reliably without tugging or leaving harsh creases behind.
          </p>
          <p className="text-base leading-relaxed text-navy-muted">
            Inspired by soft morning skies and heirloom bridal accents, every collection centres on
            powder blue, deep navy, warm ivory, and understated gold tones that pair effortlessly
            with both daily outfits and celebratory attire.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_14px_40px_rgba(20,35,60,0.08)] bg-powder-50">
            <SafeImage
              src={STORE_IMAGES.headbands}
              alt="Ivory satin and powder blue velvet padded headbands with pearl details"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-ivory-dark">
        <div className="space-y-2.5">
          <h2 className="font-serif text-2xl text-navy">01. Comfort First</h2>
          <p className="text-sm leading-relaxed text-navy-muted">
            From rounded acetate claw teeth to satin-wrapped headband tips, we prioritize pieces you
            can comfortably wear from morning errands through evening dinners.
          </p>
        </div>
        <div className="space-y-2.5">
          <h2 className="font-serif text-2xl text-navy">02. Timeless Palette</h2>
          <p className="text-sm leading-relaxed text-navy-muted">
            Instead of fleeting novelty shades, our curated hues stay soft and versatile so every
            clip, scrunchie, and bow integrates naturally into your wardrobe.
          </p>
        </div>
        <div className="space-y-2.5">
          <h2 className="font-serif text-2xl text-navy">03. Personal Service</h2>
          <p className="text-sm leading-relaxed text-navy-muted">
            Because orders come directly to us on WhatsApp, you can always ask for colour pairings,
            bridal styling suggestions, or gift-wrapping requests before confirming.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="rounded-3xl bg-powder-50 border border-powder-100 px-6 py-12 sm:px-12 text-center space-y-5">
        <h2 className="font-serif text-3xl text-navy">Explore the collection</h2>
        <p className="text-sm sm:text-base text-navy-muted max-w-xl mx-auto">
          Browse our hair clips, claw clips, silk scrunchies, headbands, hair ties, and bridal
          pieces — priced clearly in Indian Rupees.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
          >
            <span>Shop Accessories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full border border-navy/25 bg-white px-6 py-3.5 text-sm font-medium text-navy hover:bg-ivory transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};
