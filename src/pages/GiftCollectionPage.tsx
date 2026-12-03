import { Link } from 'react-router-dom';
import { Gift, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { REGULAR_PRODUCTS, SHEIKH_SIGNATURE } from '../data/products';
import { buildWhatsAppOrderUrl, formatPKR } from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

export function GiftCollectionPage() {
  const giftableRegulars = REGULAR_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  const signatureGiftOrderUrl = buildWhatsAppOrderUrl(
    siteConfig.whatsappNumber,
    SHEIKH_SIGNATURE.name,
    SHEIKH_SIGNATURE.price,
    1,
    'Gift Order — Free Luxury Gift Packaging Included'
  );

  return (
    <>
      <SeoHead
        title="Gift Collection"
        description="Send luxury fragrance gifts across Pakistan with SCENT'S BY SHEIKH. Free gift packaging on Sheikh Signature (Rs. 1,999 PKR)."
      />

      <section className="border-b border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
            <Gift className="h-4 w-4" aria-hidden="true" />
            <span>Eid, Weddings, Anniversaries &amp; Milestones</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#E8D09B] sm:text-5xl">
            The Gift Collection
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C8C3B8]">
            A thoughtfully chosen scent lingers long after the celebration ends. Whether marking a milestone, wedding favour, or Eid gesture, SCENT’S BY SHEIKH prepares each gift order with care.
          </p>
        </div>
      </section>

      {/* Main Premium Gift Recommendation: Sheikh Signature */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch border border-[#D4AF6A]/35 bg-[#121215] lg:grid-cols-12">
          <div className="border-b border-[#D4AF6A]/20 lg:col-span-5 lg:border-b-0 lg:border-r">
            <AssetImage
              src={SHEIKH_SIGNATURE.image}
              alt="Sheikh Signature Luxury Gift Presentation"
              title="Sheikh Signature"
              subtitle="50 ML · Free Gift Packaging"
              aspectClass="aspect-[4/5] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF6A]">
              Our Signature Gift Recommendation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              {SHEIKH_SIGNATURE.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C3B8]">
              {SHEIKH_SIGNATURE.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#D4AF6A]/20 py-5 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8A49B]">Price</p>
                <p className="mt-1 tabular-nums font-serif text-2xl font-semibold text-[#D4AF6A]">
                  {formatPKR(SHEIKH_SIGNATURE.price)} ({SHEIKH_SIGNATURE.size})
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#A8A49B]">Gift Packaging</p>
                <p className="mt-1 text-sm font-semibold text-[#E8D09B]">
                  Free Complimentary Gift Packaging
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={signatureGiftOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order Gift Edition on WhatsApp</span>
              </a>
              <Link
                to={`/product/${SHEIKH_SIGNATURE.slug}`}
                className="btn-royal-outline px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
              >
                View Product Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Packaging Policy Breakdown */}
      <section className="border-y border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-[#E8D09B] sm:text-3xl">
            Gift Packaging Policy
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#D4AF6A]/20 bg-[#141418] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                Sheikh Signature ({formatPKR(SHEIKH_SIGNATURE.price)})
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#E8D09B]">
                Free Gift Packaging
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C8C3B8]">
                {siteConfig.giftPackaging.sheikhSignaturePolicy}
              </p>
            </div>

            <div className="border border-[#D4AF6A]/20 bg-[#141418] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                Core 50 ML Collection ({formatPKR(1799)})
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#E8D09B]">
                Optional Gift Wrapping
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C8C3B8]">
                {siteConfig.giftPackaging.otherPerfumesPolicy}
              </p>
              <p className="mt-2 text-xs font-medium text-[#F5F2EB]">
                Packaging Charge: {siteConfig.giftPackaging.additionalChargeDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Giftable Scents */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#E8D09B]">
              More Giftable 50 ML Scents
            </h2>
            <p className="mt-1 text-sm text-[#B8B4AA]">
              Request gift wrapping in your WhatsApp order message when ordering any fragrance below.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB]"
          >
            Browse All 50 Perfumes →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {giftableRegulars.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
