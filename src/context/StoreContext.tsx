import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { addToRecentlyViewed, toggleWishlistId } from '../utils/storeLogic';

interface StoreContextValue {
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  removeWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewedIds: string[];
  recordProductView: (productId: string) => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useLocalStorageState<string[]>('sbs_wishlist_v1', []);
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorageState<string[]>(
    'sbs_recently_viewed_v1',
    []
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      wishlistIds,
      toggleWishlist,
      removeWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      isSearchOpen,
      openSearch,
      closeSearch,
    }),
    [
      wishlistIds,
      toggleWishlist,
      removeWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      isSearchOpen,
      openSearch,
      closeSearch,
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
