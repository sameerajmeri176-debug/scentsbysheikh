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

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/55">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            <Gift className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
            <span>Eid, Weddings, Anniversaries &amp; Milestones</span>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#38271F] sm:text-5xl">
            The Gift Collection
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
            A thoughtfully chosen scent lingers long after the celebration ends. Whether marking a milestone, wedding favour, or Eid gesture, SCENT’S BY SHEIKH prepares each gift order with care.
          </p>
        </div>
      </section>

      {/* Main Premium Gift Recommendation: Sheikh Signature */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch border border-[#C5A46D]/45 bg-[#FFFDF8] lg:grid-cols-12">
          <div className="border-b border-[#C5A46D]/30 lg:col-span-5 lg:border-b-0 lg:border-r">
            <AssetImage
              src={SHEIKH_SIGNATURE.image}
              alt="Sheikh Signature Luxury Gift Presentation"
              title="Sheikh Signature"
              subtitle="50 ML · Free Gift Packaging"
              aspectClass="aspect-[4/5] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#65432F]">
              Our Signature Gift Recommendation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#38271F] sm:text-4xl">
              {SHEIKH_SIGNATURE.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
              {SHEIKH_SIGNATURE.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#C5A46D]/35 py-5 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#765B4D]">Price</p>
                <p className="mt-1 tabular-nums font-serif text-2xl font-semibold text-[#65432F]">
                  {formatPKR(SHEIKH_SIGNATURE.price)} ({SHEIKH_SIGNATURE.size})
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#765B4D]">Gift Packaging</p>
                <p className="mt-1 text-sm font-semibold text-[#38271F]">
                  Free Complimentary Gift Packaging
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={signatureGiftOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-espresso inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Order Gift Edition on WhatsApp</span>
              </a>
              <Link
                to={`/product/${SHEIKH_SIGNATURE.slug}`}
                className="btn-beige-outline px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
              >
                View Product Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Packaging Policy Breakdown */}
      <section className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/45">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-[#38271F] sm:text-3xl">
            Gift Packaging Policy
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Sheikh Signature ({formatPKR(SHEIKH_SIGNATURE.price)})
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#38271F]">
                Free Gift Packaging
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                {siteConfig.giftPackaging.sheikhSignaturePolicy}
              </p>
            </div>

            <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Core 50 ML Collection ({formatPKR(1799)})
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#38271F]">
                Optional Gift Wrapping
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                {siteConfig.giftPackaging.otherPerfumesPolicy}
              </p>
              <p className="mt-2 text-xs font-medium text-[#38271F]">
                Packaging Charge: {siteConfig.giftPackaging.additionalChargeDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Giftable Scents */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#38271F]">
              More Giftable 50 ML Scents
            </h2>
            <p className="mt-1 text-sm text-[#5B4236]">
              Request gift wrapping in your WhatsApp order message when ordering any fragrance below.
            </p>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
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
