import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';
import { SafeImage } from '../components/SafeImage';
import { usePageMeta } from '../hooks/usePageMeta';

export const WishlistPage: React.FC = () => {
  usePageMeta('Wishlist', 'Your saved Blue Heaven hair accessories.');

  const { wishlist, toggleWishlist, addToCart, openCart, clearWishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  if (savedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-powder-100 text-navy-muted flex items-center justify-center mb-5">
          <Heart className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl text-navy mb-3">Your wishlist is empty</h1>
        <p className="text-navy-muted mb-8 max-w-md mx-auto">
          Tap the heart icon on any accessory to save your favourites here.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
        >
          <span>Browse Accessories</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
            Saved Locally
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-navy">
            Wishlist ({savedProducts.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearWishlist}
          className="text-sm text-navy-muted underline underline-offset-4 hover:text-navy transition-colors"
        >
          Clear wishlist
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedProducts.map((product) => {
          const defaultColor = product.colors[0];
          return (
            <article
              key={product.id}
              className="flex flex-col rounded-2xl overflow-hidden bg-white shadow-[0_2px_16px_rgba(20,35,60,0.04)]"
            >
              <Link
                to={`/product/${product.slug}`}
                className="aspect-[4/3] w-full overflow-hidden bg-powder-50"
              >
                <SafeImage
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>

              <div className="p-5 flex flex-1 flex-col">
                <p className="text-xs text-navy-muted mb-1">{product.category}</p>
                <h2 className="font-serif text-xl text-navy mb-1">
                  <Link to={`/product/${product.slug}`} className="hover:text-navy-light">
                    {product.name}
                  </Link>
                </h2>
                <p className="text-base font-semibold text-navy tabular-nums mb-4">
                  {formatINR(product.price)}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-3 border-t border-ivory-dark">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, defaultColor.name, defaultColor.hex, 1);
                      openCart();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2.5 text-xs font-medium text-ivory hover:bg-navy-light transition-colors min-h-[40px]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="h-10 w-10 rounded-full border border-ivory-dark flex items-center justify-center text-navy-muted hover:text-navy hover:bg-powder-50 transition-colors shrink-0"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
