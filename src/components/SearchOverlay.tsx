import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppInquiryUrl, formatPKR, searchAllCatalogProducts } from '../utils/storeLogic';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search perfumes"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSearch();
      }}
    >
      <div className="w-full max-w-2xl border border-[#D4AF6A]/35 bg-[#101014] p-6 shadow-[0_28px_60px_-12px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between border-b border-[#D4AF6A]/20 pb-4">
          <label htmlFor="global-fragrance-search" className="font-serif text-2xl font-semibold text-[#D4AF6A]">
            Search Fragrances
          </label>
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="flex h-10 w-10 items-center justify-center text-[#B8B4AA] transition-colors hover:text-[#E8D09B]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF6A]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="global-fragrance-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a perfume name (e.g., Sheikh Signature, Royal Ambergris, Jasmine Dew)..."
            className="w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] py-3 pl-10 pr-4 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
          />
        </div>

        <div className="mt-5 max-h-80 overflow-y-auto">
          {!query.trim() ? (
            <div className="space-y-3 py-2 text-sm text-[#B8B4AA]">
              <p>Browse our core 50 scents or our flagship Sheikh Signature.</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/product/sheikh-signature"
                  onClick={closeSearch}
                  className="border border-[#D4AF6A]/30 bg-[#15151A] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#D4AF6A] hover:text-[#E8D09B]"
                >
                  Sheikh Signature
                </Link>
                <Link
                  to="/shop"
                  onClick={closeSearch}
                  className="border border-[#D4AF6A]/30 bg-[#15151A] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#D4AF6A] hover:text-[#E8D09B]"
                >
                  Shop All 50 Perfumes
                </Link>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-6 text-center text-sm text-[#B8B4AA]">
              <p>No matching fragrance found in our 51 online scents for “{query}”.</p>
              <div className="mt-3 flex flex-wrap justify-center gap-4">
                <Link
                  to="/shop"
                  onClick={closeSearch}
                  className="font-medium text-[#D4AF6A] underline underline-offset-4 hover:text-[#E8D09B]"
                >
                  Browse All 50 Perfumes →
                </Link>
                <a
                  href={buildWhatsAppInquiryUrl(
                    siteConfig.whatsappNumber,
                    `Hello SCENT'S BY SHEIKH, I am looking for "${query.trim()}" and would like fragrance recommendations.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#D4AF6A] underline underline-offset-4 hover:text-[#E8D09B]"
                >
                  Ask on WhatsApp →
                </a>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#D4AF6A]/15">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeSearch}
                    className="flex items-center justify-between px-2 py-3 transition-colors hover:bg-[#17171C]"
                  >
                    <div>
                      <p className="font-serif text-lg font-medium text-[#D4AF6A]">{item.name}</p>
                      <p className="text-xs text-[#A8A49B]">
                        {item.collection} · {item.size}
                      </p>
                    </div>
                    <span className="tabular-nums text-sm font-semibold text-[#F5F2EB]">
                      {formatPKR(item.price)}
                    </span>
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
