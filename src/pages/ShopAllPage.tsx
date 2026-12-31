import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { LayoutGrid, Rows3, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  OLFACTORY_FAMILIES,
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
} from '../data/products';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  calculateDiscountedPrice,
  filterAndSortShopProducts,
  type ShopFilterMode,
  type ShopOlfactoryFilter,
} from '../utils/storeLogic';
import { Price } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { SpecialTesterDealsSection } from '../components/SpecialTesterDealsSection';

const FAMILY_TABS: readonly ShopOlfactoryFilter[] = ['All', ...OLFACTORY_FAMILIES];

export function ShopAllPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const initialFilter: ShopFilterMode =
    searchParams.get('filter') === 'best-sellers' ? 'best-sellers' : 'newest';

  const [filterMode, setFilterMode] = useState<ShopFilterMode>(initialFilter);
  const [olfactoryFilter, setOlfactoryFilter] = useState<ShopOlfactoryFilter>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'runway'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const param = searchParams.get('filter');
    setFilterMode(param === 'best-sellers' ? 'best-sellers' : 'newest');
  }, [searchParams]);

  const handleFilterChange = (mode: ShopFilterMode) => {
    setFilterMode(mode);
    if (mode === 'best-sellers') {
      setSearchParams({ filter: 'best-sellers' });
    } else {
      setSearchParams({});
    }
  };

  const displayedProducts = useMemo(
    () =>
      filterAndSortShopProducts(REGULAR_PRODUCTS, {
        searchQuery,
        filterMode,
        olfactoryFamily: olfactoryFilter,
      }),
    [searchQuery, filterMode, olfactoryFilter]
  );

  return (
    <>
      <SeoHead
        title={`Shop All ${REGULAR_PRODUCTS.length} Perfumes — New Year Sale`}
        description="New Year 2027 Sale! 47 perfumes: Was Rs. 1,999 → Sale Rs. 1,799 → Now Rs. 1,619 (-10%). Sheikh Signature Rs. 1,799. First 10 orders get 15% off with NY2027-15."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Sale Offer{nyActive ? ` -${nyDiscount}%` : ''} · 50 ML{' '}
                <span className="line-through opacity-65"><Price amount={REGULAR_ORIGINAL_PRICE} /></span>{' '}
                {nyActive && (
                  <>
                    <span className="line-through opacity-75"><Price amount={REGULAR_PRICE} /></span>{' '}
                  </>
                )}
                <Price
                  amount={
                    nyActive
                      ? calculateDiscountedPrice(REGULAR_PRICE, nyDiscount)
                      : REGULAR_PRICE
                  }
                  className="font-bold text-[#38271F]"
                />{' '}
                PKR · 10 ML Tester <Price amount={350} />
              </p>
              <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
                Shop All Perfumes
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
                Explore all {REGULAR_PRODUCTS.length} individual fragrances crafted for everyday elegance and memorable evenings. Looking for our flagship house edition?{' '}
                <Link
                  to={`/product/${SHEIKH_SIGNATURE.slug}`}
                  className="font-medium text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                >
                  Discover Sheikh Signature (
                  <Price
                    amount={
                      nyActive
                        ? calculateDiscountedPrice(SHEIKH_SIGNATURE.price, nyDiscount)
                        : SHEIKH_SIGNATURE.price
                    }
                  />
                  )
                </Link>
                .
              </p>
            </div>

            <div className="text-xs text-[#765B4D] tabular-nums">
              Showing {displayedProducts.length} of {REGULAR_PRODUCTS.length} fragrances
            </div>
          </div>

          {/* Search, Sort & Grid / Horizontal Runway View Switcher */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#65432F]"
                aria-hidden="true"
              />
              <label htmlFor="shop-search-input" className="sr-only">
                Search perfume names
              </label>
              <input
                id="shop-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search perfume names..."
                className="w-full border border-[#C5A46D]/50 bg-[#FFFDF8] py-2.5 pl-10 pr-4 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter perfumes"
                className="inline-flex items-center border border-[#C5A46D]/50 bg-[#FFFDF8] p-1"
              >
                <button
                  type="button"
                  onClick={() => handleFilterChange('newest')}
                  aria-pressed={filterMode === 'newest'}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                    filterMode === 'newest'
                      ? 'bg-[#38271F] text-[#FFFDF8]'
                      : 'text-[#5B4236] hover:text-[#38271F]'
                  }`}
                >
                  Newest First
                </button>
                <button
                  type="button"
                  onClick={() => handleFilterChange('best-sellers')}
                  aria-pressed={filterMode === 'best-sellers'}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                    filterMode === 'best-sellers'
                      ? 'bg-[#38271F] text-[#FFFDF8]'
                      : 'text-[#5B4236] hover:text-[#38271F]'
                  }`}
                >
                  Best Sellers
                </button>
              </div>

              {/* Shared-Element Grid / Horizontal Runway View Switcher */}
              <div
                role="group"
                aria-label="Catalog view layout"
                data-testid="view-mode-switcher"
                className="inline-flex items-center border border-[#C5A46D]/50 bg-[#FFFDF8] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  data-testid="view-mode-grid"
                  className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    viewMode === 'grid' ? 'text-[#FFFDF8]' : 'text-[#5B4236] hover:text-[#38271F]'
                  }`}
                >
                  {viewMode === 'grid' && (
                    <motion.span
                      layoutId="shop-view-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                      className="absolute inset-0 bg-[#65432F]"
                    />
                  )}
                  <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('runway')}
                  aria-pressed={viewMode === 'runway'}
                  data-testid="view-mode-runway"
                  className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    viewMode === 'runway' ? 'text-[#FFFDF8]' : 'text-[#5B4236] hover:text-[#38271F]'
                  }`}
                >
                  {viewMode === 'runway' && (
                    <motion.span
                      layoutId="shop-view-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                      className="absolute inset-0 bg-[#65432F]"
                    />
                  )}
                  <Rows3 className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">Runway</span>
                </button>
              </div>
            </div>
          </div>

          {/* Shared-Element Olfactory Family Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter by olfactory family"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {FAMILY_TABS.map((family) => {
              const active = olfactoryFilter === family;
              return (
                <button
                  key={family}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`family-tab-${family.toLowerCase()}`}
                  onClick={() => setOlfactoryFilter(family)}
                  className={`relative border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    active
                      ? 'border-[#38271F] text-[#FFFDF8]'
                      : 'border-[#C5A46D]/45 bg-[#FFFDF8] text-[#5B4236] hover:border-[#65432F] hover:text-[#38271F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="shop-family-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                      className="absolute inset-0 bg-[#38271F]"
                    />
                  )}
                  <span className="relative z-10">
                    {family === 'All' ? `All (${REGULAR_PRODUCTS.length})` : family}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {displayedProducts.length === 0 ? (
          <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-12 text-center">
            <h2 className="font-heading text-2xl font-semibold text-[#38271F]">
              No matching perfumes found
            </h2>
            <p className="mt-2 text-sm text-[#5B4236]">
              Try clearing your search term or resetting filters to browse all {REGULAR_PRODUCTS.length} perfumes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOlfactoryFilter('All');
                handleFilterChange('newest');
              }}
              className="btn-espresso mt-5 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
            >
              Reset Search &amp; Filter
            </button>
          </div>
        ) : (
          <div
            data-testid="shop-catalog-container"
            className={
              viewMode === 'runway'
                ? 'flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4'
                : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    viewMode === 'runway'
                      ? 'w-[82vw] shrink-0 snap-start sm:w-[320px] lg:w-[340px]'
                      : ''
                  }
                >
                  <ProductCard product={product} index={idx} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
        </div>
      </section>

      {/* Special Discount 10 ML Tester Bundle Offers */}
      <SpecialTesterDealsSection />
    </>
  );
}
