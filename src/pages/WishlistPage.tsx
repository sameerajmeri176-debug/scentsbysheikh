import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { calculateDiscountedPrice } from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { Price } from '../components/Price';
import { SeoHead } from '../components/SeoHead';

export function WishlistPage() {
  const { wishlistIds, removeWishlist, addToCart } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();

  const savedProducts = wishlistIds
    .map((id) => ALL_PRODUCTS.find((p) => p.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <SeoHead
        title="Your Wishlist"
        description="View and manage your saved SCENT'S BY SHEIKH fragrances and order on WhatsApp."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Saved Favourites (Browser Local Storage)
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            Wishlist
          </h1>
          <p className="mt-2 text-sm text-[#5B4236] tabular-nums">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'fragrance' : 'fragrances'} — no account required.
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          {savedProducts.length === 0 ? (
            <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-12 text-center">
              <Heart className="mx-auto h-8 w-8 text-[#C5A46D]" aria-hidden="true" />
              <h2 className="mt-4 font-heading text-2xl font-semibold text-[#38271F]">
                Your wishlist is currently empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B4236]">
                Tap the heart icon on any perfume to keep your favourites close at hand while you compare scents.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link
                  to="/shop"
                  className="btn-espresso px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  Explore All {ALL_PRODUCTS.length - 1} Perfumes
                </Link>
                <Link
                  to="/product/sheikh-signature"
                  className="btn-beige-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  Inspect Sheikh Signature
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col border border-[#C5A46D]/40 bg-[#FFFDF8] transition-colors hover:border-[#65432F]"
                >
                  <Link to={`/product/${product.slug}`} className="block border-b border-[#C5A46D]/30">
                    <AssetImage
                      src={product.image}
                      alt={`${product.name} ${product.size} perfume`}
                      title={product.name}
                      subtitle={`${product.size} · ${product.collection}`}
                      aspectClass="aspect-[4/5]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#765B4D]">
                        {product.collection} · {product.size}
                      </p>
                      <h2 className="mt-1.5 font-heading text-2xl font-semibold text-[#38271F]">
                        <Link to={`/product/${product.slug}`} className="transition-colors hover:text-[#65432F]">
                          {product.name}
                        </Link>
                      </h2>
                      <div className="mt-2 flex flex-wrap items-baseline gap-2">
                        {product.originalPrice && product.originalPrice > product.price && (
                          <Price
                            amount={product.originalPrice}
                            className="text-xs text-[#8C7466] line-through"
                          />
                        )}
                        {nyActive ? (
                          <>
                            <Price
                              amount={product.price}
                              className="text-xs text-[#65432F]/75 line-through"
                            />
                            <Price
                              amount={calculateDiscountedPrice(product.price, nyDiscount)}
                              className="text-base font-bold text-[#38271F]"
                            />
                          </>
                        ) : (
                          <Price
                            amount={product.price}
                            className="text-base font-bold text-[#38271F]"
                          />
                        )}
                      </div>
                    </div>

                      <div className="mt-5 flex items-center gap-2 border-t border-[#C5A46D]/30 pt-4">
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1, { openDrawer: true })}
                          className="btn-espresso inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase"
                        >
                          <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="inline-flex h-10 items-center justify-center gap-1.5 border border-[#C5A46D]/45 bg-[#F5EFE5] px-3 text-xs text-[#5B4236] transition-colors hover:border-[#A33232] hover:text-[#A33232]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
