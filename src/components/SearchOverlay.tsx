import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { siteConfig } from '../config/siteConfig';
import {
  buildWhatsAppUrl,
  calculateDiscountedPrice,
  searchAllCatalogProducts,
} from '../utils/storeLogic';
import { Price } from './Price';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
    setQuery('');
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchAllCatalogProducts(ALL_PRODUCTS, query).slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#38271F]/55 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search perfumes"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSearch();
      }}
    >
      <div className="w-full max-w-2xl border border-[#C5A46D]/60 bg-[#FFFDF8] p-6 shadow-[0_28px_60px_-16px_rgba(56,39,31,0.35)]">
        <div className="flex items-center justify-between border-b border-[#C5A46D]/35 pb-4">
          <label htmlFor="global-fragrance-search" className="font-serif text-2xl font-semibold text-[#38271F]">
            Search Fragrances
          </label>
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-10 w-10 items-center justify-center text-[#5B4236] transition-colors hover:text-[#38271F]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#65432F]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="global-fragrance-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a perfume name (e.g., Sheikh Signature, Ameer Ul Oud, Jasmine des Anges)..."
            className="w-full border border-[#C5A46D]/50 bg-[#F5EFE5] py-3 pl-10 pr-4 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
          />
        </div>

        <div className="mt-5 max-h-80 overflow-y-auto">
          {!query.trim() ? (
            <div className="space-y-3 py-2 text-sm text-[#5B4236]">
              <p>Browse our core {ALL_PRODUCTS.length - 1} scents or our flagship Sheikh Signature.</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/product/sheikh-signature"
                  onClick={closeSearch}
                  className="border border-[#C5A46D]/45 bg-[#F5EFE5] px-3 py-1.5 text-xs font-medium text-[#38271F] transition-colors hover:border-[#65432F] hover:bg-[#E8D8C3]"
                >
                  Sheikh Signature
                </Link>
                <Link
                  to="/shop"
                  onClick={closeSearch}
                  className="border border-[#C5A46D]/45 bg-[#F5EFE5] px-3 py-1.5 text-xs font-medium text-[#38271F] transition-colors hover:border-[#65432F] hover:bg-[#E8D8C3]"
                >
                  Shop All {ALL_PRODUCTS.length - 1} Perfumes
                </Link>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-6 text-center text-sm text-[#5B4236]">
              <p>No matching fragrance found in our {ALL_PRODUCTS.length} online scents for “{query}”.</p>
              <div className="mt-3 flex flex-wrap justify-center gap-4">
                <Link
                  to="/shop"
                  onClick={closeSearch}
                  className="font-medium text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                >
                  Browse All {ALL_PRODUCTS.length - 1} Perfumes →
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.whatsappNumber,
                    `Assalam-o-Alaikum ${siteConfig.brandName}! I am looking for "${query}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeSearch}
                  className="font-medium text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                >
                  Ask on WhatsApp →
                </a>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#C5A46D]/25">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeSearch}
                    className="flex items-center justify-between px-2 py-3 transition-colors hover:bg-[#E8D8C3]/45"
                  >
                    <div>
                      <p className="font-serif text-lg font-medium text-[#38271F]">{item.name}</p>
                      <p className="text-xs text-[#765B4D]">
                        {item.collection} · {item.size}
                      </p>
                    </div>
                    <div className="text-right">
                      {item.originalPrice && item.originalPrice > item.price && (
                        <Price
                          amount={item.originalPrice}
                          className="mr-1.5 text-[11px] text-[#8C7466] line-through"
                        />
                      )}
                      <Price
                        amount={
                          nyActive ? calculateDiscountedPrice(item.price, nyDiscount) : item.price
                        }
                        className="text-sm font-semibold text-[#38271F]"
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
