import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { ALL_PRODUCTS, type Product } from '../data/products';
import {
  addToCartItems,
  addToRecentlyViewed,
  getTotalCartCount,
  normalizeCartItems,
  normalizeCartSize,
  removeFromCartItems,
  toggleCartItemGiftWrap,
  toggleWishlistId,
  updateCartItemQuantity,
  type CartItem,
  type PerfumeSizeOption,
} from '../utils/storeLogic';

interface AddToCartOptions {
  size?: PerfumeSizeOption;
  openDrawer?: boolean;
  giftWrap?: boolean;
}

interface StoreContextValue {
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  removeWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewedIds: string[];
  recordProductView: (productId: string) => void;
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (productId: string, quantity?: number, options?: AddToCartOptions) => void;
  updateCartQuantity: (productId: string, size: PerfumeSizeOption, quantity: number) => void;
  removeFromCart: (productId: string, size: PerfumeSizeOption) => void;
  toggleCartGiftWrap: (productId: string, size: PerfumeSizeOption) => void;
  clearCart: () => void;
  cartToastMessage: string | null;
  dismissCartToast: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  spotlightProduct: Product | null;
  openSpotlight: (product: Product) => void;
  closeSpotlight: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);
const CATALOG_NAME_BY_ID = new Map(ALL_PRODUCTS.map((p) => [p.id, p.name]));

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useLocalStorageState<string[]>('sbs_wishlist_v1', []);
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorageState<string[]>(
    'sbs_recently_viewed_v1',
    []
  );
  const [rawCartItems, setRawCartItems] = useLocalStorageState<CartItem[]>('sbs_cart_v1', []);
  const cartItems = useMemo(() => normalizeCartItems(rawCartItems), [rawCartItems]);
  const [cartToastMessage, setCartToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [spotlightProduct, setSpotlightProduct] = useState<Product | null>(null);

  const dismissCartToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setCartToastMessage(null);
  }, []);

  const showCartToast = useCallback((productId: string, size: PerfumeSizeOption) => {
    const productName = CATALOG_NAME_BY_ID.get(productId) || 'Perfume';
    const label =
      size === '10 ML Tester'
        ? `${productName} (10 ML Tester) added to cart`
        : `${productName} (50 ML) added to cart`;
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setCartToastMessage(label);
    toastTimerRef.current = window.setTimeout(() => {
      setCartToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => toggleWishlistId(prev, productId));
    },
    [setWishlistIds]
  );

  const removeWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => prev.filter((id) => id !== productId));
    },
    [setWishlistIds]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordProductView = useCallback(
    (productId: string) => {
      setRecentlyViewedIds((prev) => addToRecentlyViewed(prev, productId, 8));
    },
    [setRecentlyViewedIds]
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1, options?: AddToCartOptions) => {
      const size = normalizeCartSize(options?.size);
      setRawCartItems((prev) => addToCartItems(prev, productId, quantity, options?.giftWrap, size));
      showCartToast(productId, size);
      if (options?.openDrawer) {
        setIsCartOpen(true);
      }
    },
    [setRawCartItems, showCartToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, size: PerfumeSizeOption, quantity: number) => {
      setRawCartItems((prev) => updateCartItemQuantity(prev, productId, quantity, size));
    },
    [setRawCartItems]
  );

  const removeFromCart = useCallback(
    (productId: string, size: PerfumeSizeOption) => {
      setRawCartItems((prev) => removeFromCartItems(prev, productId, size));
    },
    [setRawCartItems]
  );

  const toggleCartGiftWrap = useCallback(
    (productId: string, size: PerfumeSizeOption) => {
      setRawCartItems((prev) => toggleCartItemGiftWrap(prev, productId, size));
    },
    [setRawCartItems]
  );

  const clearCart = useCallback(() => {
    setRawCartItems([]);
  }, [setRawCartItems]);

  const cartCount = useMemo(() => getTotalCartCount(cartItems), [cartItems]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const openSpotlight = useCallback((product: Product) => setSpotlightProduct(product), []);
  const closeSpotlight = useCallback(() => setSpotlightProduct(null), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlistIds,
      toggleWishlist,
      removeWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      cartItems,
      cartCount,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleCartGiftWrap,
      clearCart,
      cartToastMessage,
      dismissCartToast,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      spotlightProduct,
      openSpotlight,
      closeSpotlight,
    }),
    [
      wishlistIds,
      toggleWishlist,
      removeWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      cartItems,
      cartCount,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleCartGiftWrap,
      clearCart,
      cartToastMessage,
      dismissCartToast,
      isCartOpen,
      openCart,
      closeCart,
      isSearchOpen,
      openSearch,
      closeSearch,
      spotlightProduct,
      openSpotlight,
      closeSpotlight,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
