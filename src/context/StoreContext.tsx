import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  key: string; // `${productId}__${colorName}`
  productId: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

interface ToastState {
  message: string;
  visible: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[]; // product IDs
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  toast: ToastState;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, colorName: string, colorHex: string, quantity?: number) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  showToast: (message: string) => void;
}

const CART_STORAGE_KEY = 'blue_heaven_cart_v1';
const WISHLIST_STORAGE_KEY = 'blue_heaven_wishlist_v1';

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadFromStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast.visible) return;
    const timer = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product: Product, colorName: string, colorHex: string, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
      const itemKey = `${product.id}__${colorName}`;

      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === itemKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(20, updated[existingIndex].quantity + safeQty),
          };
          return updated;
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.images[0],
            colorName,
            colorHex,
            quantity: safeQty,
          },
        ];
      });

      showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    const safeQty = Math.min(20, Math.floor(quantity));
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: safeQty } : item))
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartOpen,
      toast,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
      showToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartOpen,
      toast,
      openCart,
      closeCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
