import { Link } from 'react-router-dom';
import { Gift, MessageCircle, ShoppingBag } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { REGULAR_PRICE, REGULAR_PRODUCTS, SHEIKH_SIGNATURE } from '../data/products';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateDiscountedPrice,
} from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { Price } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

export function GiftCollectionPage() {
  const { addToCart } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const giftableRegulars = REGULAR_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <SeoHead
        title="Gift Collection"
        description="Send luxury fragrance gifts across Pakistan with SCENT'S BY SHEIKH. Custom luxury gift box packaging available on any 50 ML perfume for Rs. 250."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              <Gift className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Eid, Weddings, Anniversaries &amp; Milestones</span>
            </div>
            <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
              The Gift Collection
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
              A thoughtfully chosen scent lingers long after the celebration ends. Whether marking a milestone, wedding favour, or Eid gesture, SCENT’S BY SHEIKH prepares each gift box with care for <Price amount={siteConfig.giftPackaging.feeAmount} />.
            </p>
            <div
              data-testid="gift-fee-banner"
              className="mt-5 inline-flex flex-wrap items-center gap-2 border border-[#C5A46D]/60 bg-[#FFFDF8] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#38271F]"
            >
              <span className="uppercase tracking-[0.14em] text-[#65432F]">Gift Box Charges:</span>
              <Price amount={siteConfig.giftPackaging.feeAmount} className="text-base font-semibold text-[#65432F]" />
              <span className="text-[#5B4236]">per perfume gift box</span>
            </div>
          </div>
          <div className="mx-auto w-full max-w-xs border border-[#C5A46D]/45 bg-[#FFFDF8] lg:col-span-5 lg:max-w-sm">
            <AssetImage
              src={siteConfig.giftCollectionImage}
              alt="SCENT'S BY SHEIKH Exclusive Gift Collection"
              title="The Gift Collection"
              subtitle="Exclusive Gift Set"
              aspectClass="aspect-[3/4]"
              priority
              variant="banner"
            />
          </div>
        </div>
      </section>

      {/* Main Premium Gift Recommendation: Sheikh Signature */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch border border-[#C5A46D]/45 bg-[#FFFDF8] lg:grid-cols-12">
            <div className="border-b border-[#C5A46D]/30 lg:col-span-5 lg:border-b-0 lg:border-r">
              <AssetImage
                src={SHEIKH_SIGNATURE.image}
                alt="Sheikh Signature Luxury Gift Presentation"
                title="Sheikh Signature"
                subtitle="50 ML · Flagship Edition"
                aspectClass="aspect-[4/5] lg:h-full lg:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#65432F]">
                Our Signature Gift Recommendation
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
                {SHEIKH_SIGNATURE.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
                {SHEIKH_SIGNATURE.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#C5A46D]/35 py-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#765B4D]">
                    {SHEIKH_SIGNATURE.saleLabel ?? 'Sale Offer'}
                    {nyActive ? ` · -${nyDiscount}%` : ''}
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    {SHEIKH_SIGNATURE.originalPrice && (
                      <Price
                        amount={SHEIKH_SIGNATURE.originalPrice}
                        className="text-sm text-[#8C7466] line-through"
                      />
                    )}
                    {nyActive ? (
                      <>
                        <Price
                          amount={SHEIKH_SIGNATURE.price}
                          className="text-sm text-[#65432F]/75 line-through"
                        />
                        <span className="text-2xl font-bold text-[#65432F]">
                          <Price
                            amount={calculateDiscountedPrice(SHEIKH_SIGNATURE.price, nyDiscount)}
                          />
                        </span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold text-[#65432F]">
                        <Price amount={SHEIKH_SIGNATURE.price} />
                      </span>
                    )}
                    <span className="text-xs text-[#765B4D]">({SHEIKH_SIGNATURE.size})</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#765B4D]">Gift Box Charges</p>
                  <p className="mt-1 text-2xl font-semibold text-[#38271F]">
                    +<Price amount={siteConfig.giftPackaging.feeAmount} />
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    siteConfig.whatsappNumber,
                    buildProductWhatsAppMessage({
                      brandName: siteConfig.brandName,
                      productName: SHEIKH_SIGNATURE.name,
                      size: '50 ML',
                      unitPrice: SHEIKH_SIGNATURE.price,
                      originalPrice: SHEIKH_SIGNATURE.originalPrice,
                      saleLabel: SHEIKH_SIGNATURE.saleLabel,
                      discountPercent: nyDiscount,
                      promoLabel: nyActive ? siteConfig.newYearOffer.discountLabel : undefined,
                      quantity: 1,
                      giftWrap: true,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-espresso inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Order Gift Box on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    addToCart(SHEIKH_SIGNATURE.id, 1, { openDrawer: true, giftWrap: true })
                  }
                  className="btn-beige-outline inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <ShoppingBag className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                  <span>Add Gift Box to Bag</span>
                </button>
                <Link
                  to={`/product/${SHEIKH_SIGNATURE.slug}`}
                  className="btn-beige-outline px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                >
                  View Product Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Packaging Policy Breakdown */}
      <section className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-semibold text-[#38271F] sm:text-3xl">
            Gift Packaging &amp; Charges
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Gift Charges · <Price amount={siteConfig.giftPackaging.feeAmount} />
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#38271F]">
                Luxury Gift Box Presentation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                Add our signature rigid gift box and ribbon wrapping to Sheikh Signature (
                <Price amount={calculateDiscountedPrice(SHEIKH_SIGNATURE.price, nyDiscount)} />{' '}
                {nyActive ? 'New Year Sale' : 'Sale Offer'}) or any regular 50 ML bottle (
                <Price amount={calculateDiscountedPrice(REGULAR_PRICE, nyDiscount)} />{' '}
                {nyActive ? 'New Year Sale' : 'Sale Offer'}) for{' '}
                <Price amount={siteConfig.giftPackaging.feeAmount} /> per gift box. Gift box packaging applies strictly to 50 ML bottles and does not apply to 10 ML testers.
              </p>
            </div>

            <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Easy Cart Selection
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#38271F]">
                How to Order a Gift
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                Add any 50 ML perfumes to your Scent Bag, tick “Add luxury gift box (+<Price amount={siteConfig.giftPackaging.feeAmount} /> per bottle)” on the bottles you want wrapped, and click Order on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Giftable Scents */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-3xl font-semibold text-[#38271F]">
                More Giftable 50 ML Scents
              </h2>
              <p className="mt-1 text-sm text-[#5B4236]">
                Add any fragrance below to your bag and select optional gift wrapping (<Price amount={siteConfig.giftPackaging.feeAmount} />) before completing checkout.
              </p>
            </div>
            <Link
              to="/shop"
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
            >
              Browse All {REGULAR_PRODUCTS.length} Perfumes →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {giftableRegulars.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
