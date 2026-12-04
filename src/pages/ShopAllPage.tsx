import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { REGULAR_PRODUCTS, SHEIKH_SIGNATURE } from '../data/products';
import { filterAndSortShopProducts, formatPKR, type ShopFilterMode } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

export function ShopAllPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter: ShopFilterMode =
    searchParams.get('filter') === 'best-sellers' ? 'best-sellers' : 'newest';

  const [filterMode, setFilterMode] = useState<ShopFilterMode>(initialFilter);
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
    () => filterAndSortShopProducts(REGULAR_PRODUCTS, { searchQuery, filterMode }),
    [searchQuery, filterMode]
  );

  return (
    <>
      <SeoHead
        title="Shop All 50 Perfumes"
        description="Browse all 50 signature 50 ML perfumes from SCENT'S BY SHEIKH at Rs. 1,799 PKR each. Search by name or view our 15 selected Best Sellers."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/55">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Core 50 ML Collection · {formatPKR(1799)} PKR
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#38271F] sm:text-5xl">
                Shop All Perfumes
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
                Explore all 50 individual 50 ML fragrances crafted for everyday elegance and memorable evenings. Looking for our flagship house edition?{' '}
                <Link
                  to={`/product/${SHEIKH_SIGNATURE.slug}`}
                  className="font-medium text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                >
                  Discover Sheikh Signature ({formatPKR(SHEIKH_SIGNATURE.price)})
                </Link>
                .
              </p>
            </div>

            <div className="text-xs text-[#765B4D] tabular-nums">
              Showing {displayedProducts.length} of {REGULAR_PRODUCTS.length} fragrances
            </div>
          </div>

          {/* Search & Strictly Specified Filters (Newest First / Best Sellers only) */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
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

            <div
              role="group"
              aria-label="Filter perfumes"
              className="inline-flex items-center self-start border border-[#C5A46D]/50 bg-[#FFFDF8] p-1 sm:self-auto"
            >
              <button
                type="button"
                onClick={() => handleFilterChange('newest')}
                aria-pressed={filterMode === 'newest'}
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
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
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                  filterMode === 'best-sellers'
                    ? 'bg-[#38271F] text-[#FFFDF8]'
                    : 'text-[#5B4236] hover:text-[#38271F]'
                }`}
              >
                Best Sellers
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {displayedProducts.length === 0 ? (
          <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-12 text-center">
            <h2 className="font-serif text-2xl font-semibold text-[#38271F]">
              No matching perfumes found
            </h2>
            <p className="mt-2 text-sm text-[#5B4236]">
              Try clearing your search term or resetting the filter to browse all 50 perfumes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleFilterChange('newest');
              }}
              className="btn-espresso mt-5 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
            >
              Reset Search &amp; Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
