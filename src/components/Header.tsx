import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../config';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const SECONDARY_LINKS = [
  { to: '/faq', label: 'FAQ' },
  { to: '/shipping-returns', label: 'Shipping & Returns' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
];

export const Header: React.FC = () => {
  const { cartCount, wishlist, openCart } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-ivory-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-navy whitespace-nowrap shrink-0"
        >
          {STORE_CONFIG.brandName}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                  isActive
                    ? 'text-navy border-gold'
                    : 'text-navy-muted border-transparent hover:text-navy hover:border-powder-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved items`}
            className="relative inline-flex items-center justify-center h-11 w-11 rounded-full text-navy hover:bg-powder-50 transition-colors"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-powder-200 text-navy text-[11px] font-semibold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="relative inline-flex items-center justify-center gap-2 h-11 px-3 rounded-full text-navy hover:bg-powder-50 transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline text-sm font-medium">Bag</span>
            <span className="min-w-[20px] h-[20px] px-1 rounded-full bg-navy text-ivory text-[11px] font-semibold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-full text-navy hover:bg-powder-50 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-ivory-dark bg-ivory px-4 py-5 shadow-lg"
        >
          <div className="flex flex-col space-y-1">
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-powder-100 text-navy'
                      : 'text-navy-muted hover:bg-powder-50 hover:text-navy'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-ivory-dark flex flex-col space-y-1">
            <Link
              to="/cart"
              className="px-3 py-2.5 rounded-xl text-sm text-navy-muted hover:bg-powder-50 hover:text-navy"
            >
              Shopping Bag ({cartCount})
            </Link>
            <Link
              to="/wishlist"
              className="px-3 py-2.5 rounded-xl text-sm text-navy-muted hover:bg-powder-50 hover:text-navy"
            >
              Wishlist ({wishlist.length})
            </Link>
            {SECONDARY_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2.5 rounded-xl text-sm text-navy-muted hover:bg-powder-50 hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
