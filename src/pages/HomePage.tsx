import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Feather, Gift, MessageCircle, Truck } from 'lucide-react';
import { CATEGORIES, PRODUCTS, STORE_IMAGES } from '../data/products';
import { STORE_CONFIG } from '../config';
import { formatINR } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

const PROMISES = [
  {
    icon: Feather,
    title: 'Gentle on Hair',
    text: 'Smooth edges, satin finishes, and snag-free clasps crafted for comfortable all-day wear.',
  },
  {
    icon: Gift,
    title: 'Thoughtful Packaging',
    text: 'Every order arrives neatly tucked in protective wrap, ready to wear or gift to someone special.',
  },
  {
    icon: MessageCircle,
    title: 'Direct WhatsApp Care',
    text: 'Questions about shade matching or bridal styling? Order and chat directly with us on WhatsApp.',
  },
  {
    icon: Truck,
    title: 'Clear India Delivery',
    text:
      STORE_CONFIG.freeShippingThreshold > 0
        ? `Complimentary shipping on orders above ${formatINR(STORE_CONFIG.freeShippingThreshold)}, or ${formatINR(STORE_CONFIG.flatShippingFee)} flat across India.`
        : 'Complimentary shipping across India on every order.',
  },
];

export const HomePage: React.FC = () => {
  usePageMeta(
    'Blue Heaven — Hair Accessories',
    'Shop elegant hair clips, claw clips, silk scrunchies, headbands, hair ties, and bridal accessories in India.'
  );

  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-powder-50 via-ivory to-powder-100/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-widest uppercase text-gold-dark">
                Everyday Grace · Bridal Finishing Touches
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-navy">
                Effortless hair pieces in soft sky, ivory, and gold.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-navy-muted max-w-xl">
                Curated clips, sculptural claw clips, silk-finish scrunchies, padded headbands, and
                hand-twisted bridal vines designed to sit lightly and hold securely.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors shadow-sm"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/shop?category=Bridal%20Accessories"
                  className="inline-flex items-center justify-center rounded-full border border-navy/25 bg-white/70 px-6 py-3.5 text-sm font-medium text-navy hover:bg-white transition-colors"
                >
                  Explore Bridal
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(20,35,60,0.12)] bg-powder-100">
                  <SafeImage
                    src={STORE_IMAGES.bridal}
                    alt="Handcrafted gold leaf and freshwater pearl bridal hair vine with matching pins by Blue Heaven"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 -left-6 w-44 aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_12px_30px_rgba(20,35,60,0.14)] ring-4 ring-ivory bg-ivory">
                  <SafeImage
                    src={STORE_IMAGES.scrunchies}
                    alt="Powder blue, champagne ivory, and deep navy silk scrunchies"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
              Explore
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">Shop by Category</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-gold-dark transition-colors self-start sm:self-auto"
          >
            <span>View all accessories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category.name).length;
            return (
              <Link
                key={category.slug}
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col rounded-2xl overflow-hidden bg-white shadow-[0_2px_14px_rgba(20,35,60,0.04)] hover:shadow-[0_10px_28px_rgba(20,35,60,0.08)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-powder-50">
                  <SafeImage
                    src={category.image}
                    alt={`${category.name} collection`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-navy group-hover:text-navy-light transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-navy-muted mt-1">{category.description}</p>
                  </div>
                  <span className="text-xs text-navy-muted shrink-0 mt-1 tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
              Signature Picks
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">Bestsellers</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-gold-dark transition-colors self-start sm:self-auto"
          >
            <span>Shop all</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
              Just Added
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">New Arrivals</h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-gold-dark transition-colors self-start sm:self-auto"
          >
            <span>See latest pieces</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Promise */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
        <div className="rounded-3xl bg-powder-50/90 border border-powder-100 px-6 py-12 sm:px-10 sm:py-14">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
              The Blue Heaven Promise
            </p>
            <h2 className="font-serif text-3xl text-navy">
              Simple, thoughtful shopping from browsing to unboxing.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="text-center sm:text-left space-y-2.5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-gold-dark shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg text-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-muted">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
