import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Gift, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  getRelatedProducts,
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
} from '../data/products';
import {
  buildWhatsAppInquiryUrl,
  buildWhatsAppOrderUrl,
  formatPKR,
} from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { CustomerReviewsSection } from '../components/CustomerReviewsSection';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';
import { TrustStrip } from '../components/TrustStrip';

export function HomePage() {
  const featuredPerfumes = REGULAR_PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const bestSellers = REGULAR_PRODUCTS.filter((p) => p.bestSeller).slice(0, 15);
  const newArrivals = REGULAR_PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
  const relatedRecommendations = getRelatedProducts(SHEIKH_SIGNATURE, 4);

  const signatureOrderUrl = buildWhatsAppOrderUrl(
    siteConfig.whatsappNumber,
    SHEIKH_SIGNATURE.name,
    SHEIKH_SIGNATURE.price,
    1,
    'Includes Complimentary Gift Packaging'
  );

  const generalWhatsAppUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I would like guidance on selecting a fragrance or placing an order."
  );

  const collectionCards = [
    {
      title: "Men's Collection",
      subtitle: 'Structured, poised 50 ML scents tailored for day and evening wear.',
      to: '/collections/mens',
      countLabel: `${REGULAR_PRODUCTS.filter((p) => p.collection === "Men's").length} Fragrances`,
    },
    {
      title: "Women's Collection",
      subtitle: 'Luminous, graceful 50 ML expressions crafted for lasting presence.',
      to: '/collections/womens',
      countLabel: `${REGULAR_PRODUCTS.filter((p) => p.collection === "Women's").length} Fragrances`,
    },
    {
      title: 'Gift Collection',
      subtitle: 'Curated gifting featuring Sheikh Signature with free gift packaging.',
      to: '/gift-collection',
      countLabel: 'Bespoke Gifting',
    },
  ];

  return (
    <>
      <SeoHead
        title="SCENT'S BY SHEIKH — Elegance in Every Drop"
        description="Discover SCENT'S BY SHEIKH: Sheikh Signature (Rs. 1,999), 50 signature 50 ML perfumes (Rs. 1,799), and curated gift collections in Pakistan."
      />

      {/* 2. Cinematic Black & Gold Hero Banner (Sheikh Signature Flagship Showcase) */}
      <section className="relative overflow-hidden border-b border-[#D4AF6A]/25 bg-[#0A0A0C]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(212,175,106,0.14),transparent_55%),radial-gradient(ellipse_at_15%_85%,rgba(212,175,106,0.06),transparent_50%)]"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-10 lg:py-22">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF6A]">
              {siteConfig.brandName} · {siteConfig.tagline}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] text-[#E8D09B] sm:text-5xl lg:text-6xl">
              {siteConfig.heroBanner.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2DED4]">
              {siteConfig.heroBanner.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-[#D4AF6A]/25 py-4">
              <span className="tabular-nums font-serif text-3xl font-semibold text-[#D4AF6A]">
                {formatPKR(SHEIKH_SIGNATURE.price)}
              </span>
              <span className="text-xs tracking-wider uppercase text-[#B8B4AA]">
                {SHEIKH_SIGNATURE.size} · Free Gift Packaging Included
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={signatureOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order Now on WhatsApp</span>
              </a>
              <Link
                to="/shop"
                className="btn-royal-outline inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <span>Explore All 50 Scents</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#D4AF6A]/20 bg-[#121215] lg:col-span-6 lg:border-l lg:border-t-0">
            <AssetImage
              src={siteConfig.heroBanner.image}
              alt={siteConfig.heroBanner.imageAlt}
              title="Sheikh Signature"
              subtitle="50 ML Exclusive Edition · Original Campaign Visual"
              aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto"
              priority
              variant="banner"
            />
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <TrustStrip />

      {/* 3. Sheikh Signature Exclusive Premium Presentation */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch border border-[#D4AF6A]/35 bg-gradient-to-br from-[#141418] to-[#0D0D10] lg:grid-cols-12">
          <div className="border-b border-[#D4AF6A]/20 lg:col-span-5 lg:border-b-0 lg:border-r">
            <AssetImage
              src="/assets/aistudio/sheikh_signature_bf15223e.jpg"
              alt="Sheikh Signature 50 ML original perfume bottle"
              title={SHEIKH_SIGNATURE.name}
              subtitle="50 ML · Flagship Edition"
              aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4AF6A]">
              Exclusive House Presentation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              {SHEIKH_SIGNATURE.name}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D4D0C6]">
              {SHEIKH_SIGNATURE.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#D4AF6A]/20 py-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#A8A49B]">Edition Price</p>
                <p className="mt-1 tabular-nums font-serif text-2xl font-semibold text-[#D4AF6A]">
                  {formatPKR(SHEIKH_SIGNATURE.price)}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#A8A49B]">Bottle Volume</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#F5F2EB]">
                  {SHEIKH_SIGNATURE.size}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#A8A49B]">Presentation</p>
                <p className="mt-1 text-sm font-medium text-[#D4AF6A]">
                  Complimentary Gift Box
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={signatureOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center justify-center gap-2 px-6 py-3 text-center text-xs font-semibold tracking-wider uppercase sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order Sheikh Signature via WhatsApp</span>
              </a>
              <Link
                to={`/product/${SHEIKH_SIGNATURE.slug}`}
                className="btn-royal-outline inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <span>View Full Details</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Shop by Collection */}
      <section className="border-y border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                Curated Wardrobes
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
                Shop by Collection
              </h2>
            </div>
            <Link
              to="/collections"
              className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap"
            >
              View All Collections →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {collectionCards.map((col) => (
              <Link
                key={col.to}
                to={col.to}
                className="group flex flex-col justify-between border border-[#D4AF6A]/20 bg-[#141419] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF6A]/70 hover:shadow-[0_12px_28px_-12px_rgba(212,175,106,0.22)]"
              >
                <div>
                  <span className="text-xs text-[#A8A49B]">{col.countLabel}</span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#D4AF6A] transition-colors group-hover:text-[#E8D09B]">
                    {col.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8C3B8]">
                    {col.subtitle}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] group-hover:text-[#F5F2EB]">
                  Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Perfumes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              House Selection · Rs. 1,799 PKR · 50 ML
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              Featured Perfumes
            </h2>
          </div>
          <Link
            to="/collections?section=featured"
            className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap"
          >
            View Featured Edit →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPerfumes.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Top 15 Best Sellers */}
      <section className="border-y border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                Curated Favourites · 15 Signature Picks
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
                Top 15 Best Sellers
              </h2>
              <p className="mt-1.5 text-sm text-[#B8B4AA]">
                Fifteen house-selected favourites from our 50 ML collection, each priced at Rs. 1,799 PKR.
              </p>
            </div>
            <Link
              to="/shop?filter=best-sellers"
              className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap"
            >
              Filter Best Sellers in Shop →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              Recently Introduced
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/collections?section=new-arrivals"
            className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap"
          >
            View All New Arrivals →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 8. About SCENT'S BY SHEIKH */}
      <section className="border-y border-[#D4AF6A]/25 bg-gradient-to-b from-[#131317] to-[#0B0B0D] text-[#F5F2EB]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D4AF6A]">
              Our House Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              About {siteConfig.brandName}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-[#D4AF6A]">
              {siteConfig.tagline}
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-[#D4D0C6] lg:col-span-7">
            <p>
              SCENT’S BY SHEIKH is built around a quiet conviction: a memorable fragrance is the most personal signature you wear into a room. Every bottle in our collection is presented with care so the ritual feels effortless from first spray to final impression.
            </p>
            <p>
              From our flagship Sheikh Signature to our 50-scent 50 ML wardrobe across Men’s and Women’s collections, we serve fragrance lovers across Pakistan with straightforward pricing, protective packaging, and direct personal guidance via WhatsApp.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="btn-royal-outline inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
            The House Standard
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
            Why Choose {siteConfig.brandName}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChooseUs.map((pillar) => (
            <div key={pillar.id} className="border-t border-[#D4AF6A]/25 pt-5">
              <span className="tabular-nums text-xs font-semibold tracking-widest text-[#D4AF6A]">
                {pillar.number}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#E8D09B]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8B4AA]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Special Offers */}
      <section className="border-y border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
            House Highlights
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
            Special Offers
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {siteConfig.specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="grid grid-cols-1 border border-[#D4AF6A]/20 bg-[#141419] transition-colors hover:border-[#D4AF6A]/55 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <AssetImage
                    src={offer.image}
                    alt={offer.imageAlt}
                    title={offer.title}
                    subtitle="Seasonal Highlight"
                    aspectClass="aspect-[4/3] sm:h-full sm:aspect-auto"
                    variant="banner"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#D4AF6A]">
                      {offer.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C8C3B8]">
                      {offer.subtitle}
                    </p>
                  </div>
                  <Link
                    to={offer.ctaLink}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB]"
                  >
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Gift Collection */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 border border-[#D4AF6A]/25 bg-[#121215] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              <Gift className="h-4 w-4" aria-hidden="true" />
              <span>Celebrations, Eid &amp; Milestones</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              The Gift Collection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C3B8]">
              Present Sheikh Signature with complimentary luxury gift packaging included, or add bespoke gift wrapping to any 50 ML perfume from our collection.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#F5F2EB]">
              <li>· Sheikh Signature (Rs. 1,999): Free luxury gift packaging</li>
              <li>· All other 50 ML perfumes (Rs. 1,799): {siteConfig.giftPackaging.additionalChargeDisplay}</li>
            </ul>
            <div className="mt-7">
              <Link
                to="/gift-collection"
                className="btn-royal-gold inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Explore Gift Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-[#D4AF6A]/20 lg:col-span-5">
            <AssetImage
              src={siteConfig.specialOffers[1].image}
              alt="SCENT'S BY SHEIKH Luxury Gift Presentation"
              title="Bespoke Gifting"
              subtitle="Complimentary on Sheikh Signature"
              aspectClass="aspect-[4/3]"
              variant="banner"
            />
          </div>
        </div>
      </section>

      {/* 12. Customer Reviews */}
      <CustomerReviewsSection />

      {/* 13. Manually Managed Instagram Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              Curated Visual Diary
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              On Instagram
            </h2>
          </div>
          <a
            href={siteConfig.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB]"
          >
            <span>Follow {siteConfig.brandName}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {siteConfig.instagramGallery.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[#D4AF6A]/20 bg-[#121215] transition-colors hover:border-[#D4AF6A]/70"
            >
              <AssetImage
                src={post.image}
                alt={post.alt}
                title="Instagram"
                subtitle="Curated Post"
                aspectClass="aspect-square"
                variant="gallery"
                className="group-hover:[&_img]:scale-[1.03]"
              />
              <p className="line-clamp-2 p-3 text-xs leading-relaxed text-[#B8B4AA]">
                {post.caption}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* 14. Recently Viewed Products */}
      <div className="border-t border-[#D4AF6A]/20 bg-[#101014]">
        <RecentlyViewedSection showEmptyGuide limit={4} />
      </div>

      {/* 15. Related Products (Companions to Sheikh Signature) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF6A]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              Recommended Pairings
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              Related Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap"
          >
            View All 50 Perfumes →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedRecommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 16. Contact & WhatsApp Call to Action (with Delivery & Payment Clarity) */}
      <section className="border-t border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border border-[#D4AF6A]/25 bg-[#121215] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              Personal Concierge
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              Need Assistance Choosing Your Scent?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C8C3B8]">
              Message us directly on WhatsApp for fragrance suggestions, city-specific delivery charges, Cash on Delivery confirmation, or gift inquiries.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="btn-royal-outline inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Contact Page</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4 border-t border-[#D4AF6A]/20 pt-6 text-sm lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#D4AF6A]">
                Nationwide Delivery
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#B8B4AA]">
                Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#D4AF6A]">
                Accepted Payment Methods
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#B8B4AA]">
                Cash on Delivery (COD) · Bank Transfer · Easypaisa · JazzCash
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
