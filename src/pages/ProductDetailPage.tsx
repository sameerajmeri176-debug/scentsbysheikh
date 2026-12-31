import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, MessageCircle, Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  getProductBySlug,
  getRelatedProducts,
  REGULAR_PRODUCTS,
  SIGNATURE_PACK_4_PRICE,
  SIGNATURE_TESTER_PRICE,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  buildProductWhatsAppMessage,
  buildSignaturePack4WhatsAppMessage,
  buildWhatsAppUrl,
  calculateDiscountAmount,
  calculateLineTotal,
  clampQuantity,
  formatPKR,
  getPriceForSize,
  MAX_CART_QUANTITY,
  type PerfumeSizeOption,
} from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { Price } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { isWishlisted, toggleWishlist, recordProductView, addToCart } = useStore();
  const { active: nyActive, discountPercent } = useNewYearOfferStatus();
  const [selectedSize, setSelectedSize] = useState<PerfumeSizeOption>('50 ML');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedSize('50 ML');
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
        <div className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
          <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
            <h1 className="font-heading text-4xl font-semibold text-[#38271F]">
              Fragrance Not Found
            </h1>
            <p className="mt-3 text-sm text-[#5B4236]">
              The perfume you are looking for may have been moved or renamed. Browse all {REGULAR_PRODUCTS.length} perfumes or explore Sheikh Signature.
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
        </div>
      </>
    );
  }

  const saved = isWishlisted(product.id);
  const activeUnitPrice = getPriceForSize(product, selectedSize);
  const subtotalPrice = calculateLineTotal(activeUnitPrice, quantity);
  const discountAmount = calculateDiscountAmount(subtotalPrice, discountPercent);
  const totalPrice = subtotalPrice - discountAmount;
  const discountedUnitPrice =
    activeUnitPrice - calculateDiscountAmount(activeUnitPrice, discountPercent);
  const relatedProducts = getRelatedProducts(product, 4);

  const productWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildProductWhatsAppMessage({
      brandName: siteConfig.brandName,
      productName: product.name,
      size: selectedSize,
      unitPrice: activeUnitPrice,
      originalPrice: selectedSize === '50 ML' ? product.originalPrice : undefined,
      saleLabel: selectedSize === '50 ML' ? product.saleLabel : undefined,
      discountPercent,
      promoLabel: nyActive ? siteConfig.newYearOffer.discountLabel : undefined,
      quantity,
    })
  );

  const sigPack4WaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    buildSignaturePack4WhatsAppMessage({
      brandName: siteConfig.brandName,
      packPrice: SIGNATURE_PACK_4_PRICE,
      regularTotal: SIGNATURE_TESTER_PRICE * 4,
    })
  );

  return (
    <>
      <SeoHead
        title={`${product.name} (${product.size})`}
        description={`${product.name} — ${product.size} by ${siteConfig.brandName}. Priced at ${formatPKR(product.price)} PKR. Order directly on WhatsApp across Pakistan.`}
      />

      <div className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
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
              <span>{selectedSize}</span>
              <span aria-hidden="true">·</span>
              <span className={product.inStock ? 'font-medium text-[#65432F]' : 'font-medium text-[#A33232]'}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            <h1 className="mt-3 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
              {product.name}
            </h1>

            {/* Size Selector (50 ML vs 10 ML Tester) above Price */}
            <div className="mt-5">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#765B4D]">
                Select Bottle Size
              </span>
              <div className="mt-2 flex flex-wrap gap-2.5" role="group" aria-label="Perfume size options">
                <button
                  type="button"
                  onClick={() => setSelectedSize('50 ML')}
                  data-testid="size-option-50ml"
                  aria-pressed={selectedSize === '50 ML'}
                  className={`border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    selectedSize === '50 ML'
                      ? 'border-[#65432F] bg-[#65432F] text-[#FFFDF8]'
                      : 'border-[#C5A46D]/60 bg-[#FFFDF8] text-[#38271F] hover:border-[#65432F]'
                  }`}
                >
                  50 ML · <Price amount={product.price} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSize('10 ML Tester')}
                  data-testid="size-option-tester"
                  aria-pressed={selectedSize === '10 ML Tester'}
                  className={`border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                    selectedSize === '10 ML Tester'
                      ? 'border-[#65432F] bg-[#65432F] text-[#FFFDF8]'
                      : 'border-[#C5A46D]/60 bg-[#FFFDF8] text-[#38271F] hover:border-[#65432F]'
                  }`}
                >
                  10 ML Tester · <Price amount={product.testerPrice} />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-b border-[#C5A46D]/35 pb-5">
              {selectedSize === '50 ML' &&
                product.originalPrice &&
                product.originalPrice > product.price && (
                  <>
                    <span className="border border-[#DFC18A]/70 bg-[#2B1D16] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFF1CC]">
                      {product.saleLabel ?? 'Sale Offer'}
                      {nyActive ? ` · -${discountPercent}%` : ''}
                    </span>
                    <Price
                      amount={product.originalPrice}
                      className="text-base text-[#8C7466] line-through"
                    />
                  </>
                )}
              {discountAmount > 0 && (
                <Price
                  amount={activeUnitPrice}
                  className="text-base text-[#65432F]/75 line-through"
                />
              )}
              <span data-testid="pdp-active-price">
                <Price amount={discountedUnitPrice} className="text-3xl font-bold text-[#65432F]" />
              </span>
              <span data-testid="pdp-active-size-label" className="text-xs uppercase tracking-wider text-[#765B4D]">
                · {selectedSize}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#38271F]">
              {product.description}
            </p>

            {/* Olfactory Scent Pyramid */}
            <div className="mt-5 grid grid-cols-3 gap-2 border border-[#C5A46D]/35 bg-[#F5EFE5] p-3.5 text-xs">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#765B4D]">
                  Top Note
                </span>
                <span className="mt-0.5 block font-medium text-[#38271F]">
                  {product.scentNotes.top}
                </span>
              </div>
              <div className="border-x border-[#C5A46D]/30 px-2.5">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#765B4D]">
                  Heart Note
                </span>
                <span className="mt-0.5 block font-medium text-[#38271F]">
                  {product.scentNotes.heart}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#765B4D]">
                  Base Note
                </span>
                <span className="mt-0.5 block font-medium text-[#38271F]">
                  {product.scentNotes.base}
                </span>
              </div>
            </div>

            {product.isSignature && (
              <div
                id="signature-pack"
                data-testid="pdp-signature-pack"
                className="mt-5 border border-[#C5A46D] bg-gradient-to-br from-[#2B1D16] to-[#38271F] p-4 text-xs leading-relaxed text-[#FFFDF8]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#C5A46D]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Special Discount · Pack of 4 (10 ML)</span>
                  </span>
                  <span className="font-semibold text-[#C5A46D]">
                    <Price amount={SIGNATURE_PACK_4_PRICE} />{' '}
                    <span className="ml-1 text-[11px] font-normal text-[#E8D8C3]/75 line-through">
                      <Price amount={SIGNATURE_TESTER_PRICE * 4} />
                    </span>
                  </span>
                </div>
                <p className="mt-2 text-[#E8D8C3]">
                  Get 4 × 10 ML Testers of Sheikh Signature for Rs. 1,500 (Save Rs. 300). Order directly on WhatsApp.
                </p>
                <a
                  href={sigPack4WaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="pdp-claim-sig-4"
                  className="btn-hero-gold mt-3 inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Order Pack of 4 · <Price amount={SIGNATURE_PACK_4_PRICE} /></span>
                </a>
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
                      disabled={quantity >= MAX_CART_QUANTITY}
                      aria-label="Increase quantity"
                      className="flex h-11 w-11 items-center justify-center text-[#38271F] transition-colors hover:bg-[#E8D8C3] disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#765B4D]">
                    Total{nyActive ? ` · New Year -${discountPercent}%` : ' Product Amount'}
                  </span>
                  <div className="mt-1 flex items-baseline justify-end gap-2">
                    {discountAmount > 0 && (
                      <span className="font-price text-sm text-[#8C7466] line-through">
                        {formatPKR(subtotalPrice)}
                      </span>
                    )}
                    <span
                      data-testid="pdp-total"
                      className="font-price block text-3xl font-semibold text-[#38271F]"
                    >
                      {formatPKR(totalPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() =>
                      addToCart(product.id, quantity, { size: selectedSize, openDrawer: true })
                    }
                    data-testid="pdp-add-to-cart"
                    className="btn-espresso inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </span>
                  </button>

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

                <a
                  href={productWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="pdp-order-now"
                  className="btn-beige-outline inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                  <span>
                    {product.inStock ? 'Order on WhatsApp Now' : 'Currently Unavailable'}
                  </span>
                </a>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#5B4236]">
                Add multiple scents to your bag to order everything together, or send this item directly on WhatsApp.
              </p>
            </div>

            {/* Delivery, Gift & Payment Summary */}
            <div className="mt-8 divide-y divide-[#C5A46D]/30 border-y border-[#C5A46D]/30 text-sm">
              <div className="py-4">
                <h2 className="font-heading text-lg font-semibold text-[#38271F]">
                  Delivery Information
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                  Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy} {siteConfig.deliveryInfo.updatesPolicy}
                </p>
              </div>

              <div className="py-4">
                <h2 className="font-heading text-lg font-semibold text-[#38271F]">
                  Gift Packaging
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                  Optional luxury gift box wrapping (Rs. 250) applies to 50 ML bottles only; gift packaging is not available for 10 ML testers.
                </p>
              </div>

              <div className="py-4">
                <h2 className="font-heading text-lg font-semibold text-[#38271F]">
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
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F]">
                Related Products
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
            >
              Shop All {REGULAR_PRODUCTS.length} Perfumes →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel, idx) => (
              <ProductCard key={rel.id} product={rel} index={idx} />
            ))}
          </div>
        </section>
        </div>
      </div>

      {/* Recently Viewed Products */}
      <div className="border-t border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <RecentlyViewedSection excludeProductId={product.id} limit={4} />
      </div>
    </>
  );
}
