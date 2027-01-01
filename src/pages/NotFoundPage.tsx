import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta('Page Not Found', 'The page you requested could not be found.');

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center space-y-5">
      <p className="text-xs font-medium tracking-widest uppercase text-gold-dark">404</p>
      <h1 className="font-serif text-4xl text-navy">Page not found</h1>
      <p className="text-navy-muted">
        The link you followed may be outdated or moved. Head back to explore our hair accessories.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
        >
          Back Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center rounded-full border border-navy/25 bg-white px-7 py-3 text-sm font-medium text-navy hover:bg-powder-50 transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
};
