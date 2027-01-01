import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);
  const defaultColor = product.colors[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, defaultColor.name, defaultColor.hex, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(20,35,60,0.04)] hover:shadow-[0_10px_28px_rgba(20,35,60,0.08)] transition-all duration-300 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-powder-50">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            fallbackLabel={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute top-3 right-3 h-10 w-10 rounded-full flex items-center justify-center transition-colors bg-ivory/92 backdrop-blur-sm hover:bg-white shadow-sm ${
            saved ? 'text-navy' : 'text-navy-muted hover:text-navy'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-gold text-gold' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-navy-muted mb-1.5">
          <span className="truncate">{product.category}</span>
          {(product.isNew || product.isBestseller) && (
            <span className="shrink-0 text-gold-dark font-medium">
              {product.isNew ? 'New' : 'Bestseller'}
            </span>
          )}
        </div>

        <h3 className="font-serif text-lg leading-snug text-navy mb-1">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-navy-light transition-colors focus-visible:underline"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-navy-muted line-clamp-2 mb-4">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-ivory-dark">
          <div className="flex flex-col">
            <span className="text-base font-semibold text-navy tabular-nums">
              {formatINR(product.price)}
            </span>
            <span className="text-xs text-navy-muted">
              {product.colors.length} {product.colors.length === 1 ? 'shade' : 'shades'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2.5 text-xs font-medium text-ivory hover:bg-navy-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{product.inStock ? 'Add to Bag' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
