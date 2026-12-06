import { ShoppingBag } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import { REGULAR_PRODUCTS, SHEIKH_SIGNATURE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppOrderUrl } from '../utils/storeLogic';
import { siteConfig } from '../config/siteConfig';
import { AssetImage } from '../components/AssetImage';
import { Price } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

type CollectionSectionKey = 'all' | 'featured' | 'best-sellers' | 'new-arrivals' | 'exclusive';

export function CollectionsPage() {
  const { addToCart } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSection = searchParams.get('section');
  const activeSection: CollectionSectionKey =
    rawSection === 'featured' ||
    rawSection === 'best-sellers' ||
    rawSection === 'new-arrivals' ||
    rawSection === 'exclusive'
      ? rawSection
      : 'all';

  const featured = REGULAR_PRODUCTS.filter((p) => p.featured);
  const bestSellers = REGULAR_PRODUCTS.filter((p) => p.bestSeller).slice(0, 15);
  const newArrivals = REGULAR_PRODUCTS.filter((p) => p.newArrival);

  const tabs: { key: CollectionSectionKey; label: string }[] = [
    { key: 'all', label: 'All Curations' },
    { key: 'featured', label: 'Featured' },
    { key: 'best-sellers', label: 'Best Sellers (15)' },
    { key: 'new-arrivals', label: 'New Arrivals' },
    { key: 'exclusive', label: 'Exclusive' },
  ];

  return (
    <>
      <SeoHead
        title="Collections"
        description="Explore SCENT'S BY SHEIKH curated collections: Featured perfumes, Top 15 Best Sellers, New Arrivals, and Exclusive Sheikh Signature."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Curated House Editions
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            Fragrance Collections
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
            Browse our featured picks, 15 selected Best Sellers, seasonal New Arrivals, and our flagship Sheikh Signature edition.
          </p>

          <div
            role="tablist"
            aria-label="Collection sections"
            className="mt-8 flex flex-wrap gap-2"
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeSection === tab.key}
                onClick={() =>
                  tab.key === 'all' ? setSearchParams({}) : setSearchParams({ section: tab.key })
                }
                className={`border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                  activeSection === tab.key
                    ? 'border-[#38271F] bg-[#38271F] text-[#FFFDF8]'
                    : 'border-[#C5A46D]/45 bg-[#FFFDF8] text-[#5B4236] hover:border-[#65432F] hover:text-[#38271F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {(activeSection === 'all' || activeSection === 'exclusive') && (
          <section>
            <div className="border-b border-[#C5A46D]/35 pb-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Exclusive Presentation
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F]">
                Sheikh Signature
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 items-stretch border border-[#C5A46D]/45 bg-[#FFFDF8] lg:grid-cols-12">
              <div className="border-b border-[#C5A46D]/30 lg:col-span-5 lg:border-b-0 lg:border-r">
                <AssetImage
                  src={SHEIKH_SIGNATURE.image}
                  alt="Sheikh Signature 50 ML bottle"
                  title={SHEIKH_SIGNATURE.name}
                  subtitle="50 ML · Exclusive Edition"
                  aspectClass="aspect-[4/5] lg:h-full lg:aspect-auto"
                />
              </div>
              <div className="flex flex-col justify-center p-8 lg:col-span-7">
                <span className="text-xs font-medium uppercase tracking-widest text-[#65432F]">
                  {SHEIKH_SIGNATURE.size} · Flagship Edition
                </span>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#38271F]">
                  {SHEIKH_SIGNATURE.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
                  {SHEIKH_SIGNATURE.description}
                </p>
                <p className="mt-4 text-2xl font-semibold text-[#65432F]">
                  <Price amount={SHEIKH_SIGNATURE.price} />
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(SHEIKH_SIGNATURE.id, 1, { openDrawer: true })}
                    className="btn-espresso inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                  <a
                    href={buildWhatsAppOrderUrl(
                      siteConfig.whatsappNumber,
                      SHEIKH_SIGNATURE.name,
                      SHEIKH_SIGNATURE.price,
                      1
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-beige-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    WhatsApp Order
                  </a>
                  <Link
                    to={`/product/${SHEIKH_SIGNATURE.slug}`}
                    className="btn-beige-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'featured') && (
          <section>
            <div className="border-b border-[#C5A46D]/35 pb-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Selected Highlights
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F]">
                Featured Perfumes
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'best-sellers') && (
          <section>
            <div className="border-b border-[#C5A46D]/35 pb-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                15 Curated Favourites
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F]">
                Best Sellers
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {bestSellers.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'new-arrivals') && (
          <section>
            <div className="border-b border-[#C5A46D]/35 pb-4">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Latest Additions
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F]">
                New Arrivals
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {newArrivals.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </section>
        )}
        </div>
      </div>
    </>
  );
}
