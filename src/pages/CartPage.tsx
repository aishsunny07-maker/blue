import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config';
import { calculateShipping, formatINR } from '../utils/format';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

export const CartPage: React.FC = () => {
  usePageMeta('Shopping Bag', 'Review the hair accessories in your Blue Heaven bag before ordering on WhatsApp.');

  const { cart, cartCount, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useStore();
  const shipping = calculateShipping(cartSubtotal);
  const total = cartSubtotal + shipping;
  const remainingForFree = Math.max(0, STORE_CONFIG.freeShippingThreshold - cartSubtotal);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-powder-100 text-navy-muted flex items-center justify-center mb-5">
          <ShoppingBag className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl text-navy mb-3">Your shopping bag is empty</h1>
        <p className="text-navy-muted mb-8 max-w-md mx-auto">
          Add clips, claw clips, scrunchies, headbands, or bridal pieces to begin your order.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
        >
          <span>Explore Shop</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
            Review Order
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy">
            Shopping Bag ({cartCount})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-navy-muted underline underline-offset-4 hover:text-navy transition-colors"
        >
          Clear bag
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Line items */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-5 sm:p-8 shadow-[0_2px_18px_rgba(20,35,60,0.04)]">
          <ul className="divide-y divide-ivory-dark">
            {cart.map((item) => (
              <li key={item.key} className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4 sm:gap-5">
                <Link
                  to={`/product/${item.slug}`}
                  className="h-24 w-28 sm:h-28 sm:w-32 rounded-2xl overflow-hidden bg-powder-50 shrink-0"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-navy-muted mb-0.5">{item.category}</p>
                      <h2 className="font-serif text-xl text-navy">
                        <Link to={`/product/${item.slug}`} className="hover:text-navy-light">
                          {item.name}
                        </Link>
                      </h2>
                      <div className="flex items-center gap-1.5 text-sm text-navy-muted mt-1">
                        <span
                          className="h-3 w-3 rounded-full border border-navy/20 shrink-0"
                          style={{ backgroundColor: item.colorHex }}
                          aria-hidden="true"
                        />
                        <span>{item.colorName}</span>
                      </div>
                    </div>
                    <p className="text-base font-semibold text-navy tabular-nums shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-full border border-ivory-dark bg-ivory/60">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="h-9 w-9 flex items-center justify-center text-navy-muted hover:text-navy rounded-l-full"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-navy tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="h-9 w-9 flex items-center justify-center text-navy-muted hover:text-navy rounded-r-full"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-muted hover:text-navy transition-colors"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 shadow-[0_2px_18px_rgba(20,35,60,0.04)] space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl text-navy">Order Summary</h2>

          {STORE_CONFIG.freeShippingThreshold > 0 && (
            <p className="text-xs text-navy bg-powder-50 rounded-xl px-4 py-3">
              {remainingForFree > 0 ? (
                <>
                  Add <strong className="tabular-nums">{formatINR(remainingForFree)}</strong> more for
                  complimentary shipping.
                </>
              ) : (
                'Complimentary shipping applied to your order.'
              )}
            </p>
          )}

          <dl className="space-y-3 text-sm pt-1">
            <div className="flex justify-between text-navy-muted">
              <dt>Subtotal</dt>
              <dd className="font-medium text-navy tabular-nums">{formatINR(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between text-navy-muted">
              <dt>Shipping</dt>
              <dd className="font-medium text-navy tabular-nums">
                {shipping === 0 ? 'Free' : formatINR(shipping)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-ivory-dark text-base font-semibold text-navy">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatINR(total)}</dd>
            </div>
          </dl>

          <p className="text-xs text-navy-muted leading-relaxed">
            No online payment details are collected here. On the next step, send your order directly
            to us via WhatsApp to confirm availability and delivery.
          </p>

          <div className="space-y-2.5 pt-1">
            <Link
              to="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/shop"
              className="w-full inline-flex items-center justify-center rounded-full border border-navy/20 px-6 py-2.5 text-sm font-medium text-navy hover:bg-powder-50 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
