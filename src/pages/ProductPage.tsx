import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config';
import { formatINR } from '../utils/format';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isInWishlist, openCart } = useStore();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedColorIndex(0);
    setQuantity(1);
  }, [slug]);

  usePageMeta(
    product ? product.name : 'Product Not Found',
    product ? product.shortDescription : 'Explore hair accessories by Blue Heaven.'
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <h1 className="font-serif text-3xl text-navy mb-3">Accessory not found</h1>
        <p className="text-navy-muted mb-8">
          This piece may have moved or is no longer available in our catalog.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const saved = isInWishlist(product.id);
  const selectedColor = product.colors[selectedColorIndex] ?? product.colors[0];
  const related = getRelatedProducts(product, 3);

  const handleAddToCart = () => {
    addToCart(product, selectedColor.name, selectedColor.hex, quantity);
    openCart();
  };

  const whatsappInquiry = buildWhatsAppUrl(
    `Hello Blue Heaven! I have a question about "${product.name}" in "${selectedColor.name}" (${formatINR(product.price)}).`
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-navy-muted">
        <Link to="/" className="hover:text-navy transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link to="/shop" className="hover:text-navy transition-colors">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-navy transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-navy font-medium truncate max-w-[200px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl bg-powder-50 shadow-[0_6px_28px_rgba(20,35,60,0.06)]">
            <SafeImage
              src={product.images[selectedImageIndex] ?? product.images[0]}
              alt={`${product.name} — view ${selectedImageIndex + 1}`}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3" role="group" aria-label="Product images">
              {product.images.map((img, index) => {
                const isActive = index === selectedImageIndex;
                return (
                  <button
                    key={`${product.id}-img-${index}`}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`View image ${index + 1} of ${product.name}`}
                    aria-pressed={isActive}
                    className={`aspect-[4/3] rounded-xl overflow-hidden bg-powder-50 transition-all ${
                      isActive
                        ? 'ring-2 ring-navy ring-offset-2 ring-offset-ivory'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-navy-muted mb-2">
              <span className="uppercase tracking-widest font-medium text-gold-dark">
                {product.category}
              </span>
              {(product.isNew || product.isBestseller) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-navy font-medium">
                    {product.isNew ? 'New Arrival' : 'Bestseller'}
                  </span>
                </>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-navy leading-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-2xl font-semibold text-navy tabular-nums">
              {formatINR(product.price)}
            </p>
            <p className="text-xs text-navy-muted mt-1">
              Inclusive of taxes ·{' '}
              {product.inStock ? 'Available to order' : 'Currently out of stock'}
            </p>
          </div>

          <p className="text-base leading-relaxed text-navy-muted">
            {product.description}
          </p>

          {/* Colour Selector */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-navy">Colour</span>
              <span className="text-navy-muted">{selectedColor.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3" role="radiogroup" aria-label="Choose a colour">
              {product.colors.map((color, idx) => {
                const active = idx === selectedColorIndex;
                return (
                  <button
                    key={color.name}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedColorIndex(idx)}
                    className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors min-h-[40px] ${
                      active
                        ? 'border-navy bg-powder-50 text-navy'
                        : 'border-ivory-dark bg-white text-navy-muted hover:border-powder-300 hover:text-navy'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-navy/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-4 pt-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-ivory-dark bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="h-full w-11 flex items-center justify-center text-navy-muted hover:text-navy rounded-l-full"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-9 text-center text-sm font-medium text-navy tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="h-full w-11 flex items-center justify-center text-navy-muted hover:text-navy rounded-r-full"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 min-w-[180px] h-12 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 text-sm font-medium text-ivory hover:bg-navy-light disabled:opacity-50 transition-colors"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Bag · {formatINR(product.price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={saved}
                className={`h-12 w-12 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                  saved
                    ? 'border-gold bg-gold-soft text-gold-dark'
                    : 'border-ivory-dark bg-white text-navy-muted hover:text-navy hover:border-powder-300'
                }`}
              >
                <Heart className={`h-5 w-5 ${saved ? 'fill-gold text-gold' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <a
              href={whatsappInquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-navy-muted hover:text-navy transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              <span>Ask about this piece on WhatsApp</span>
            </a>
          </div>

          {/* Product Details */}
          <dl className="pt-6 border-t border-ivory-dark space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="font-medium text-navy">Material</dt>
              <dd className="sm:col-span-2 text-navy-muted">{product.material}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="font-medium text-navy">Dimensions</dt>
              <dd className="sm:col-span-2 text-navy-muted">{product.dimensions}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="font-medium text-navy">Care</dt>
              <dd className="sm:col-span-2 text-navy-muted">{product.care}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
              <dt className="font-medium text-navy">Shipping</dt>
              <dd className="sm:col-span-2 text-navy-muted">
                {STORE_CONFIG.freeShippingThreshold > 0
                  ? `Free above ${formatINR(STORE_CONFIG.freeShippingThreshold)}, otherwise ${formatINR(STORE_CONFIG.flatShippingFee)} flat across India.`
                  : 'Complimentary shipping across India.'}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Products */}
      <section className="pt-16 sm:pt-20 mt-16 border-t border-ivory-dark">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-navy">You may also like</h2>
          <Link to="/shop" className="text-sm font-medium text-navy-muted hover:text-navy underline underline-offset-4">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
};
