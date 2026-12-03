import { Link } from 'react-router-dom';
import { REGULAR_PRODUCTS, type ProductCollection } from '../data/products';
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

  return (
    <>
      <SeoHead title={title} description={description} />

      <section className="border-b border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A8A49B]">
            <Link to="/" className="transition-colors hover:text-[#E8D09B]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/shop" className="transition-colors hover:text-[#E8D09B]">Shop</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#D4AF6A]">{title}</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#E8D09B] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C8C3B8]">
            {description}
          </p>
          <p className="mt-4 text-xs font-medium tracking-wider uppercase text-[#D4AF6A] tabular-nums">
            {items.length} Fragrances · 50 ML · Rs. 1,799 PKR
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
