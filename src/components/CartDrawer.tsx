import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config';
import { calculateShipping, formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

export const CartDrawer: React.FC = () => {
  const { cart, cartCount, cartSubtotal, isCartOpen, closeCart, updateQuantity, removeFromCart } =
    useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const shipping = calculateShipping(cartSubtotal);
  const remainingForFree = Math.max(0, STORE_CONFIG.freeShippingThreshold - cartSubtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeCart}
        aria-label="Close shopping bag"
        className="fixed inset-0 bg-navy/40 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-ivory-dark">
          <div>
            <h2 className="font-serif text-xl text-navy">Shopping Bag</h2>
            <p className="text-xs text-navy-muted mt-0.5 tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="h-10 w-10 rounded-full flex items-center justify-center text-navy-muted hover:text-navy hover:bg-powder-50 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && STORE_CONFIG.freeShippingThreshold > 0 && (
          <div className="px-6 py-3 bg-powder-50 text-xs text-navy text-center border-b border-powder-100">
            {remainingForFree > 0 ? (
              <span>
                Add <strong className="font-semibold tabular-nums">{formatINR(remainingForFree)}</strong> more for complimentary shipping.
              </span>
            ) : (
              <span>Your order qualifies for complimentary shipping.</span>
            )}
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="h-14 w-14 rounded-full bg-powder-100 text-navy-muted flex items-center justify-center mb-4">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg text-navy mb-2">Your bag is empty</h3>
              <p className="text-sm text-navy-muted max-w-[240px] mb-6">
                Explore our clips, silk scrunchies, claw clips, and bridal pieces.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-ivory-dark">
              {cart.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="h-20 w-20 rounded-xl overflow-hidden bg-powder-50 shrink-0"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="font-serif text-base text-navy leading-snug hover:text-navy-light line-clamp-2"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name} (${item.colorName})`}
                        className="p-1.5 text-navy-muted hover:text-navy transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-navy-muted mt-1">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-navy/20 inline-block shrink-0"
                        style={{ backgroundColor: item.colorHex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.colorName}</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full border border-ivory-dark bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="h-8 w-8 flex items-center justify-center text-navy-muted hover:text-navy rounded-l-full"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium text-navy tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="h-8 w-8 flex items-center justify-center text-navy-muted hover:text-navy rounded-r-full"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-navy tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-ivory-dark bg-white px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-navy-muted">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-navy">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-navy-muted">
                <span>Estimated shipping</span>
                <span className="tabular-nums">
                  {shipping === 0 ? 'Free' : formatINR(shipping)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                to="/checkout"
                onClick={closeCart}
                className="w-full inline-flex items-center justify-center rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
              >
                Checkout via WhatsApp
              </Link>
              <Link
                to="/cart"
                onClick={closeCart}
                className="w-full inline-flex items-center justify-center rounded-full border border-navy/20 px-6 py-2.5 text-sm font-medium text-navy hover:bg-powder-50 transition-colors"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
