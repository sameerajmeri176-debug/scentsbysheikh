import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, MessageCircle, Minus, Plus } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppOrderUrl,
  calculateLineTotal,
  clampQuantity,
  formatPKR,
} from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { isWishlisted, toggleWishlist, recordProductView } = useStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    if (product) {
      recordProductView(product.id);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [product?.id, recordProductView]);

  if (!product) {
    return (
      <>
        <SeoHead
          title="Fragrance Not Found"
          description="The requested perfume page could not be found."
        />
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h1 className="font-serif text-4xl font-semibold text-[#38271F]">
            Fragrance Not Found
          </h1>
          <p className="mt-3 text-sm text-[#5B4236]">
            The perfume you are looking for may have been moved or renamed. Browse all 50 perfumes or explore Sheikh Signature.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="btn-espresso px-6 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              Shop All Perfumes
            </Link>
            <Link
              to="/product/sheikh-signature"
              className="btn-beige-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              View Sheikh Signature
            </Link>
          </div>
        </div>
      </>
    );
  }

  const saved = isWishlisted(product.id);
  const totalPrice = calculateLineTotal(product.price, quantity);
  const whatsappOrderUrl = buildWhatsAppOrderUrl(
    siteConfig.whatsappNumber,
    product.name,
    product.price,
    quantity,
    product.isSignature ? 'Includes Complimentary Gift Packaging' : undefined
  );
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <>
      <SeoHead
        title={`${product.name} (${product.size})`}
        description={`${product.name} — ${product.size} by ${siteConfig.brandName}. Priced at ${formatPKR(product.price)} PKR. Order directly via WhatsApp across Pakistan.`}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#765B4D]">
          <Link to="/" className="transition-colors hover:text-[#38271F]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="transition-colors hover:text-[#38271F]">Shop</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#65432F]">{product.name}</span>
        </nav>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="border border-[#C5A46D]/45 bg-[#FFFDF8] lg:sticky lg:top-24">
              <AssetImage
                src={product.image}
                alt={`${product.name} ${product.size} original perfume bottle`}
                title={product.name}
                subtitle={`${product.size} · ${product.collection}`}
                aspectClass="aspect-[4/5]"
                priority
              />
            </div>
          </div>

          {/* Purchase Panel */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#765B4D]">
              <span>{product.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
              <span aria-hidden="true">·</span>
              <span className={product.inStock ? 'font-medium text-[#65432F]' : 'font-medium text-[#A33232]'}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-4xl font-semibold text-[#38271F] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-4 border-b border-[#C5A46D]/35 pb-5">
              <span className="tabular-nums font-serif text-3xl font-semibold text-[#65432F]">
                {formatPKR(product.price)}
              </span>
              <span className="text-xs uppercase tracking-wider text-[#765B4D]">
                PKR · {product.size} Bottle
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#38271F]">
              {product.description}
            </p>

            {product.isSignature && (
              <div className="mt-5 border border-[#C5A46D]/60 bg-[#E8D8C3]/65 p-4 text-xs leading-relaxed text-[#38271F]">
                <strong className="font-semibold text-[#65432F]">Flagship Edition:</strong>{' '}
                {siteConfig.giftPackaging.sheikhSignaturePolicy}
              </div>
            )}

            {/* Quantity & Live Total Selector */}
            <div className="mt-7 border border-[#C5A46D]/45 bg-[#FFFDF8] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#765B4D]">
                    Quantity
                  </span>
                  <div className="mt-2 inline-flex items-center border border-[#C5A46D]/50 bg-[#F5EFE5]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-11 w-11 items-center justify-center text-[#38271F] transition-colors hover:bg-[#E8D8C3] disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="pdp-quantity"
                      className="flex h-11 min-w-12 items-center justify-center border-x border-[#C5A46D]/35 px-3 text-sm font-semibold text-[#38271F] tabular-nums"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                      disabled={quantity >= 99}
                      aria-label="Increase quantity"
                      className="flex h-11 w-11 items-center justify-center text-[#38271F] transition-colors hover:bg-[#E8D8C3] disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#765B4D]">
                    Total Product Amount
                  </span>
                  <span
                    data-testid="pdp-total"
                    className="mt-2 block tabular-nums font-serif text-3xl font-semibold text-[#38271F]"
                  >
                    {formatPKR(totalPrice)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-1 items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                    product.inStock
                      ? 'btn-espresso'
                      : 'border border-[#C5A46D]/50 bg-[#E8D8C3] text-[#38271F] hover:border-[#65432F]'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>
                    {product.inStock ? 'Order Now via WhatsApp' : 'Inquire Availability on WhatsApp'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={saved}
                  aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  className="btn-beige-outline inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <Heart
                    className={`h-4 w-4 ${saved ? 'fill-[#C5A46D] text-[#65432F]' : 'text-[#65432F]'}`}
                    aria-hidden="true"
                  />
                  <span>{saved ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#5B4236]">
                Clicking Order Now opens WhatsApp with your selected product, quantity, and total pre-filled. Please press Send in WhatsApp so our team can confirm your order and delivery charges.
              </p>
            </div>

            {/* Delivery, Gift & Payment Summary */}
            <div className="mt-8 divide-y divide-[#C5A46D]/30 border-y border-[#C5A46D]/30 text-sm">
              <div className="py-4">
                <h2 className="font-serif text-lg font-semibold text-[#38271F]">
                  Delivery Information
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                  Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy} {siteConfig.deliveryInfo.updatesPolicy}
                </p>
              </div>

              <div className="py-4">
                <h2 className="font-serif text-lg font-semibold text-[#38271F]">
                  Gift Packaging
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                  {product.isSignature
                    ? siteConfig.giftPackaging.sheikhSignaturePolicy
                    : `${siteConfig.giftPackaging.otherPerfumesPolicy} (${siteConfig.giftPackaging.additionalChargeDisplay})`}
                </p>
              </div>

              <div className="py-4">
                <h2 className="font-serif text-lg font-semibold text-[#38271F]">
                  Payment Methods
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                  Cash on Delivery (COD) · Bank Transfer · Easypaisa · JazzCash
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 border-t border-[#C5A46D]/35 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Recommended Pairings
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#38271F]">
                Related Products
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
            >
              Shop All 50 Perfumes →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Recently Viewed Products */}
      <div className="border-t border-[#C5A46D]/35 bg-[#E8D8C3]/45">
        <RecentlyViewedSection excludeProductId={product.id} limit={4} />
      </div>
    </>
  );
}
