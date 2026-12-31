import { Link } from 'react-router-dom';
import {
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  type ProductCollection,
} from '../data/products';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { calculateDiscountedPrice } from '../utils/storeLogic';
import { Price } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

interface CollectionCategoryPageProps {
  collection: Exclude<ProductCollection, 'Exclusive'>;
  title: string;
  description: string;
}

export function CollectionCategoryPage({
  collection,
  title,
  description,
}: CollectionCategoryPageProps) {
  const items = REGULAR_PRODUCTS.filter((p) => p.collection === collection);
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();

  return (
    <>
      <SeoHead title={title} description={description} />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#765B4D]">
            <Link to="/" className="transition-colors hover:text-[#38271F]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/shop" className="transition-colors hover:text-[#38271F]">Shop</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#65432F]">{title}</span>
          </div>

          <h1 className="mt-4 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
            {description}
          </p>
          <p className="mt-4 text-xs font-medium tracking-wider uppercase text-[#65432F] tabular-nums">
            {items.length} Fragrances · 50 ML ·{' '}
            <span className="line-through opacity-65"><Price amount={REGULAR_ORIGINAL_PRICE} /></span>{' '}
            {nyActive && (
              <>
                <span className="line-through opacity-75"><Price amount={REGULAR_PRICE} /></span>{' '}
              </>
            )}
            <Price
              amount={
                nyActive ? calculateDiscountedPrice(REGULAR_PRICE, nyDiscount) : REGULAR_PRICE
              }
              className="font-bold text-[#38271F]"
            />{' '}
            PKR {nyActive ? `(Sale -${nyDiscount}%)` : '(Sale Offer)'}
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
