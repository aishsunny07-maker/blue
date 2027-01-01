import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, CategoryName, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

type PriceRange = 'all' | 'under-500' | '500-1000' | 'over-1000';
type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

const PRICE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: 'all', label: 'All prices' },
  { value: 'under-500', label: 'Under ₹500' },
  { value: '500-1000', label: '₹500 – ₹1,000' },
  { value: 'over-1000', label: 'Over ₹1,000' },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

const ALL_CATEGORY_NAMES: ('All' | CategoryName)[] = [
  'All',
  ...CATEGORIES.map((c) => c.name),
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSort = (searchParams.get('sort') as SortOption) || 'featured';

  const [selectedCategory, setSelectedCategory] = useState<'All' | CategoryName>(
    ALL_CATEGORY_NAMES.includes(initialCategory as 'All' | CategoryName)
      ? (initialCategory as 'All' | CategoryName)
      : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>(
    SORT_OPTIONS.some((o) => o.value === initialSort) ? initialSort : 'featured'
  );

  // Sync URL query params into state when navigating via header/footer links
  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && ALL_CATEGORY_NAMES.includes(paramCat as 'All' | CategoryName)) {
      setSelectedCategory(paramCat as 'All' | CategoryName);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }

    const paramSort = searchParams.get('sort') as SortOption | null;
    if (paramSort && SORT_OPTIONS.some((o) => o.value === paramSort)) {
      setSortBy(paramSort);
    }
  }, [searchParams]);

  usePageMeta(
    selectedCategory === 'All' ? 'Shop All Accessories' : selectedCategory,
    'Browse hair clips, claw clips, silk scrunchies, headbands, hair ties, and bridal accessories by Blue Heaven.'
  );

  const handleCategoryChange = (category: 'All' | CategoryName) => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSortChange = (sort: SortOption) => {
    setSortBy(sort);
    const next = new URLSearchParams(searchParams);
    if (sort === 'featured') {
      next.delete('sort');
    } else {
      next.set('sort', sort);
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      if (priceRange === 'under-500' && product.price >= 500) return false;
      if (priceRange === '500-1000' && (product.price < 500 || product.price > 1000)) return false;
      if (priceRange === 'over-1000' && product.price <= 1000) return false;

      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.shortDescription,
          product.description,
          ...product.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'newest':
          return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        case 'featured':
        default:
          return Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller));
      }
    });
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' || searchQuery.trim() !== '' || priceRange !== 'all' || sortBy !== 'featured';

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Heading */}
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-medium tracking-widest uppercase text-gold-dark mb-2">
          Collection
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy">
          {selectedCategory === 'All' ? 'All Hair Accessories' : selectedCategory}
        </h1>
        <p className="text-sm sm:text-base text-navy-muted mt-3 max-w-2xl">
          Filter by category, search by shade or style, and tap any piece to view details and colour
          options. All prices are in Indian Rupees (₹).
        </p>
      </header>

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap items-center gap-2 pb-6 border-b border-ivory-dark"
      >
        {ALL_CATEGORY_NAMES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={active}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
                active
                  ? 'bg-navy text-ivory shadow-sm'
                  : 'bg-white text-navy-muted hover:bg-powder-50 hover:text-navy border border-ivory-dark'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search, Price Filter & Sort Bar */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clips, pearl, navy, satin..."
            aria-label="Search products"
            className="w-full rounded-full border border-ivory-dark bg-white pl-10 pr-10 py-2.5 text-sm text-navy placeholder:text-navy-muted/70 focus:border-powder-400 focus:outline-none focus:ring-2 focus:ring-powder-200/60"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full flex items-center justify-center text-navy-muted hover:text-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-navy-muted">
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">Filter by price</span>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="rounded-full border border-ivory-dark bg-white px-4 py-2.5 text-sm text-navy focus:border-powder-400 focus:outline-none focus:ring-2 focus:ring-powder-200/60"
            >
              {PRICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-sm text-navy-muted">
            <span className="sr-only">Sort products</span>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="rounded-full border border-ivory-dark bg-white px-4 py-2.5 text-sm text-navy focus:border-powder-400 focus:outline-none focus:ring-2 focus:ring-powder-200/60"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Sort: {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Results Meta */}
      <div className="flex items-center justify-between gap-4 mb-6 text-sm text-navy-muted">
        <span className="tabular-nums">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-navy font-medium underline underline-offset-4 hover:text-gold-dark transition-colors"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-ivory-dark px-6 py-16 text-center">
          <h2 className="font-serif text-2xl text-navy mb-2">No matching accessories found</h2>
          <p className="text-sm text-navy-muted max-w-md mx-auto mb-6">
            Try clearing your search or choosing a different category or price range.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory hover:bg-navy-light transition-colors"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
