import { Link } from 'react-router-dom';
import { ALL_PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface RecentlyViewedSectionProps {
  excludeProductId?: string;
  limit?: number;
  showEmptyGuide?: boolean;
}

export function RecentlyViewedSection({
  excludeProductId,
  limit = 4,
  showEmptyGuide = false,
}: RecentlyViewedSectionProps) {
  const { recentlyViewedIds } = useStore();

  const items = recentlyViewedIds
    .filter((id) => id !== excludeProductId)
    .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, limit);

  if (items.length === 0 && !showEmptyGuide) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Personal History
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
            Recently Viewed Products
          </h2>
        </div>
        <Link
          to="/shop"
          className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
        >
          Browse All {ALL_PRODUCTS.length - 1} Perfumes →
        </Link>
      </div>

      {items.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-[#C5A46D]/40 bg-[#FFFDF8] p-8 text-center">
          <p className="text-sm text-[#5B4236]">
            Fragrances you inspect will automatically appear here for effortless comparison and ordering.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/product/sheikh-signature"
              className="btn-espresso px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
            >
              Inspect Sheikh Signature
            </Link>
            <Link
              to="/shop"
              className="btn-beige-outline px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
            >
              Explore Shop All
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
