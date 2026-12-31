import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Gift, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  FIRST_10_ALT_PROMO_CODE,
  FIRST_10_DISCOUNT_PERCENT,
  FIRST_10_PROMO_CODE,
  getRelatedProducts,
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
} from '../data/products';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateDiscountedPrice,
} from '../utils/storeLogic';
import { AssetImage } from '../components/AssetImage';
import { CustomerReviewsSection } from '../components/CustomerReviewsSection';
import { NewYearCountdownRibbon, NewYearHeroOrnaments } from '../components/NewYearDecor';
import { Price, RichPriceText } from '../components/Price';
import { ProductCard } from '../components/ProductCard';
import { RecentlyViewedSection } from '../components/RecentlyViewedSection';
import { SeoHead } from '../components/SeoHead';
import { SpecialTesterDealsSection } from '../components/SpecialTesterDealsSection';
import { TrustStrip } from '../components/TrustStrip';

export function HomePage() {
  const { addToCart } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const featuredPerfumes = REGULAR_PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const bestSellers = REGULAR_PRODUCTS.filter((p) => p.bestSeller).slice(0, 15);
  const newArrivals = REGULAR_PRODUCTS.filter((p) => p.newArrival).slice(0, 8);
  const relatedRecommendations = getRelatedProducts(SHEIKH_SIGNATURE, 4);
  const signatureDisplayPrice = nyActive
    ? calculateDiscountedPrice(SHEIKH_SIGNATURE.price, nyDiscount)
    : SHEIKH_SIGNATURE.price;
  const regularDisplayPrice = nyActive
    ? calculateDiscountedPrice(REGULAR_PRICE, nyDiscount)
    : REGULAR_PRICE;
  const signatureWaUrl = buildWhatsAppUrl(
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
    })
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroBottleY = useTransform(heroScrollProgress, [0, 1], [0, 56]);
  const heroBottleScale = useTransform(heroScrollProgress, [0, 1], [1, 1.05]);

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const tiltRotateX = useTransform(springY, [0, 1], [6, -6]);
  const tiltRotateY = useTransform(springX, [0, 1], [-7, 7]);
  const sheenPercentX = useTransform(springX, [0, 1], ['0%', '100%']);
  const sheenPercentY = useTransform(springY, [0, 1], ['0%', '100%']);
  const specularSheenBg = useMotionTemplate`radial-gradient(circle at ${sheenPercentX} ${sheenPercentY}, rgba(255, 253, 248, 0.34) 0%, rgba(197, 164, 109, 0.14) 28%, transparent 62%)`;

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerX.set(Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)));
    pointerY.set(Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)));
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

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
      subtitle: 'Curated luxury gift box presentation available across all 50 ML scents for Rs. 250.',
      to: '/gift-collection',
      countLabel: 'Gift Box · Rs. 250',
    },
  ];

  return (
    <>
      <SeoHead
        title="SCENT'S BY SHEIKH — New Year 2027 Sale"
        description="Happy New Year 2027! Sale Offer + 10% Off: Regular 50 ML Rs. 1,999 → Rs. 1,799 → Rs. 1,619, Sheikh Signature Rs. 2,499 → Rs. 1,999 → Rs. 1,799. First 10 orders get 15% off with NY2027-15."
      />

      {/* 2. Dark Coffee-Brown & Champagne Gold Hero Banner (Sheikh Signature Flagship Showcase) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden border-b border-[#C5A46D]/45 bg-gradient-to-br from-[#2B1D16]/95 via-[#38271F]/95 to-[#65432F]/92 backdrop-blur-[2px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(197,164,109,0.22),transparent_55%),radial-gradient(ellipse_at_15%_85%,rgba(197,164,109,0.10),transparent_50%)]"
        />
        <NewYearHeroOrnaments />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-10 lg:py-22">
            {/* New Year 2027 & First 10 Orders Tag (Auto-hides after 1 week) */}
            {nyActive && (
              <div className="mb-4 inline-flex w-fit flex-wrap items-center gap-2 border border-[#DFC18A]/70 bg-[#C5A46D]/16 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase text-[#FFF1CC]">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#DFC18A]" aria-hidden="true" />
                <span>Happy New Year {siteConfig.newYearOffer.year} · 1 Week Only</span>
                <span className="text-[#DFC18A]">·</span>
                <span>
                  First 10 Orders: {FIRST_10_DISCOUNT_PERCENT}% Off ({FIRST_10_PROMO_CODE} / {FIRST_10_ALT_PROMO_CODE})
                </span>
              </div>
            )}

            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5A46D]">
              {siteConfig.brandName} · {siteConfig.tagline}
            </p>
            <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.06] text-[#FFFDF8] sm:text-5xl lg:text-6xl">
              {siteConfig.heroBanner.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E8D8C3]">
              {siteConfig.heroBanner.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#C5A46D]/35 py-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                {SHEIKH_SIGNATURE.originalPrice && (
                  <Price
                    amount={SHEIKH_SIGNATURE.originalPrice}
                    className="text-base text-[#E8D8C3]/60 line-through"
                  />
                )}
                {nyActive && (
                  <Price
                    amount={SHEIKH_SIGNATURE.price}
                    className="text-base text-[#DFC18A]/75 line-through"
                  />
                )}
                <Price amount={signatureDisplayPrice} className="text-3xl font-bold text-[#DFC18A]" />
              </div>
              <span className="border border-[#DFC18A]/65 bg-[#C5A46D]/20 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] uppercase text-[#FFF1CC]">
                {SHEIKH_SIGNATURE.saleLabel ?? 'Sale Offer'}
                {nyActive ? ` · -${nyDiscount}%` : ''}
              </span>
              <span className="text-xs tracking-wider uppercase text-[#E8D8C3]">
                {SHEIKH_SIGNATURE.size} · Tester <Price amount={SHEIKH_SIGNATURE.testerPrice} />
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={signatureWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-order-signature"
                className="btn-hero-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => addToCart(SHEIKH_SIGNATURE.id, 1, { openDrawer: true })}
                className="btn-hero-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <ShoppingBag className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Add to Bag</span>
              </motion.button>
              <Link
                to="/shop"
                className="btn-hero-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <span>Explore All {REGULAR_PRODUCTS.length} Scents</span>
                <ArrowRight className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 3D Tilt + Specular Glass Sheen + Scroll Parallax Showcase */}
          <div
            data-testid="hero-bottle-showcase"
            onPointerMove={handleHeroPointerMove}
            onPointerLeave={handleHeroPointerLeave}
            style={{ perspective: 1100 }}
            className="relative overflow-hidden border-t border-[#C5A46D]/35 bg-[#2B1D16] lg:col-span-6 lg:border-l lg:border-t-0"
          >
            <motion.div
              style={{
                y: heroBottleY,
                scale: heroBottleScale,
                rotateX: tiltRotateX,
                rotateY: tiltRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative h-full w-full"
            >
              <AssetImage
                src={siteConfig.heroBanner.image}
                alt={siteConfig.heroBanner.imageAlt}
                title="Sheikh Signature"
                subtitle="50 ML Exclusive Edition · Original Campaign Visual"
                aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto"
                priority
                variant="banner"
              />
              {/* Radial Specular Glass Sheen Overlay */}
              <motion.div
                aria-hidden="true"
                data-testid="hero-specular-sheen"
                style={{ background: specularSheenBg }}
                className="pointer-events-none absolute inset-0 z-10 mix-blend-screen"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-[#38271F]/80 via-[#38271F]/30 to-transparent lg:block"
            />
          </div>
        </div>
      </section>

      {/* Soft/Luxury Live Countdown Ribbon (Auto-hides after 1 week) */}
      <NewYearCountdownRibbon />

      {/* Trust Strip */}
      <TrustStrip />

      {/* 3. Sheikh Signature Exclusive Premium Presentation */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch border border-[#C5A46D]/45 bg-[#FFFDF8] shadow-[0_20px_50px_-24px_rgba(56,39,31,0.18)] lg:grid-cols-12">
          <div className="border-b border-[#C5A46D]/30 lg:col-span-5 lg:border-b-0 lg:border-r">
            <AssetImage
              src="/assets/aistudio/sheikh_signature_bf15223e.jpg"
              alt="Sheikh Signature 50 ML original perfume bottle"
              title={SHEIKH_SIGNATURE.name}
              subtitle="50 ML · Flagship Edition"
              aspectClass="aspect-[3/4] lg:h-full lg:aspect-auto"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#65432F]">
              Exclusive House Presentation
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              {SHEIKH_SIGNATURE.name}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5B4236]">
              {SHEIKH_SIGNATURE.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#C5A46D]/35 py-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#765B4D]">
                  {SHEIKH_SIGNATURE.saleLabel ?? 'Sale Offer'}
                  {nyActive ? ` · -${nyDiscount}% New Year` : ''}
                </p>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  {SHEIKH_SIGNATURE.originalPrice && (
                    <Price
                      amount={SHEIKH_SIGNATURE.originalPrice}
                      className="text-sm text-[#8C7466] line-through"
                    />
                  )}
                  {nyActive && (
                    <Price
                      amount={SHEIKH_SIGNATURE.price}
                      className="text-sm text-[#65432F]/75 line-through"
                    />
                  )}
                  <span className="text-2xl font-bold text-[#65432F]">
                    <Price amount={signatureDisplayPrice} />
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#765B4D]">Bottle Volume</p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#38271F]">
                  {SHEIKH_SIGNATURE.size}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-wider uppercase text-[#765B4D]">Lasting Profile</p>
                <p className="mt-1 text-sm font-medium text-[#65432F]">
                  Long Lasting
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={signatureWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-espresso inline-flex items-center justify-center gap-2 px-6 py-3 text-center text-xs font-semibold tracking-wider uppercase sm:whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => addToCart(SHEIKH_SIGNATURE.id, 1, { openDrawer: true })}
                className="btn-beige-outline inline-flex items-center justify-center gap-2 px-6 py-3 text-center text-xs font-semibold tracking-wider uppercase sm:whitespace-nowrap"
              >
                <ShoppingBag className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
              <Link
                to={`/product/${SHEIKH_SIGNATURE.slug}`}
                className="btn-beige-outline inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <span>View Full Details</span>
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Scroll-Through Reveal Window 1 */}
      <div
        aria-hidden="true"
        data-testid="reveal-window-1"
        className="h-[55vh] sm:h-[68vh] bg-transparent border-y border-[#C5A46D]/60 pointer-events-none"
      />

      {/* 4. Shop by Collection */}
      <section className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Curated Wardrobes
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
                Shop by Collection
              </h2>
            </div>
            <Link
              to="/collections"
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
            >
              View All Collections →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {collectionCards.map((col) => (
              <Link
                key={col.to}
                to={col.to}
                className="group flex flex-col justify-between border border-[#C5A46D]/40 bg-[#FFFDF8] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65432F] hover:shadow-[0_12px_28px_-14px_rgba(56,39,31,0.22)]"
              >
                <div>
                  <span className="text-xs text-[#765B4D]">{col.countLabel}</span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#38271F] transition-colors group-hover:text-[#65432F]">
                    {col.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B4236]">
                    {col.subtitle}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#65432F] group-hover:text-[#38271F]">
                  Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Perfumes */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              50 ML Sale Offer · <span className="line-through opacity-65"><Price amount={REGULAR_ORIGINAL_PRICE} /></span>{' '}
              {nyActive && (
                <>
                  <span className="line-through opacity-75"><Price amount={REGULAR_PRICE} /></span>{' '}
                </>
              )}
              <Price amount={regularDisplayPrice} className="font-bold text-[#38271F]" /> PKR
              {nyActive ? ` (-${nyDiscount}%)` : ''}
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              Featured Perfumes
            </h2>
          </div>
          <Link
            to="/collections?section=featured"
            className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
          >
            View Featured Edit →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPerfumes.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
        </div>
      </section>

      {/* 6. Top 15 Best Sellers */}
      <section className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                Curated Favourites · 15 Signature Picks
              </p>
              <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
                Top 15 Best Sellers
              </h2>
              <p className="mt-1.5 text-sm text-[#5B4236]">
                Fifteen house-selected favourites from our 50 ML collection — Sale Offer{' '}
                <span className="line-through opacity-70"><Price amount={REGULAR_ORIGINAL_PRICE} /></span>{' '}
                {nyActive && (
                  <>
                    <span className="line-through opacity-80"><Price amount={REGULAR_PRICE} /></span>{' '}
                  </>
                )}
                now <Price amount={regularDisplayPrice} className="font-semibold text-[#65432F]" /> PKR
                {nyActive ? ` (-${nyDiscount}% New Year Sale).` : '.'}
              </p>
            </div>
            <Link
              to="/shop?filter=best-sellers"
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
            >
              Filter Best Sellers in Shop →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. New Arrivals */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              Recently Introduced
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/collections?section=new-arrivals"
            className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
          >
            View All New Arrivals →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
        </div>
      </section>

      {/* Scroll-Through Reveal Window 2 */}
      <div
        aria-hidden="true"
        data-testid="reveal-window-2"
        className="h-[55vh] sm:h-[68vh] bg-transparent border-y border-[#C5A46D]/60 pointer-events-none"
      />

      {/* 8. About SCENT'S BY SHEIKH */}
      <section className="border-y border-[#C5A46D]/40 bg-gradient-to-b from-[#E8D8C3]/92 to-[#F5EFE5]/92 text-[#38271F] backdrop-blur-[2px]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#65432F]">
              Our House Philosophy
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              About {siteConfig.brandName}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-[#65432F]">
              {siteConfig.tagline}
            </p>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-[#5B4236] lg:col-span-7">
            <p>
              SCENT’S BY SHEIKH is built around a quiet conviction: a memorable fragrance is the most personal signature you wear into a room. Every bottle in our collection is presented with care so the ritual feels effortless from first spray to final impression.
            </p>
            <p>
              From our flagship Sheikh Signature to our {REGULAR_PRODUCTS.length}-scent 50 ML wardrobe across Men’s and Women’s collections, we serve fragrance lovers across Pakistan with direct WhatsApp ordering, protective packaging, and attentive support.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="btn-beige-outline inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#65432F]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why Choose Us */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            The House Standard
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
            Why Choose {siteConfig.brandName}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whyChooseUs.map((pillar) => (
            <div key={pillar.id} className="border-t border-[#C5A46D]/45 pt-5">
              <span className="tabular-nums text-xs font-semibold tracking-widest text-[#65432F]">
                {pillar.number}
              </span>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#38271F]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* 10. Special Offers */}
      <section className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            House Highlights
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
            Special Offers
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {siteConfig.specialOffers.map((offer) => (
              <div
                key={offer.id}
                className="grid grid-cols-1 border border-[#C5A46D]/40 bg-[#FFFDF8] transition-colors hover:border-[#65432F] sm:grid-cols-12"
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
                    <h3 className="font-serif text-2xl font-semibold text-[#38271F]">
                      <RichPriceText text={offer.title} />
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5B4236]">
                      <RichPriceText text={offer.subtitle} />
                    </p>
                  </div>
                  <Link
                    to={offer.ctaLink}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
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

      {/* 10B. Special Discount 10 ML Tester Bundle Offers */}
      <SpecialTesterDealsSection />

      {/* 11. Gift Collection */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 border border-[#C5A46D]/45 bg-[#FFFDF8] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              <Gift className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Celebrations, Eid &amp; Milestones</span>
            </div>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              The Gift Collection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
              Elevate celebrations, Eid gestures, and milestones with our bespoke gift box wrapping available on every 50 ML fragrance in our house collection.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#38271F]">
              <li>· Luxury Gift Box &amp; Ribbon Wrapping: <Price amount={siteConfig.giftPackaging.feeAmount} /> per gift box</li>
              <li>
                · Available for Sheikh Signature (<Price amount={signatureDisplayPrice} />
                {nyActive ? ` · Sale -${nyDiscount}%` : ' · Sale'}) and all 47 core perfumes (<Price amount={regularDisplayPrice} />
                {nyActive ? ` · Sale -${nyDiscount}%` : ' · Sale'})
              </li>
            </ul>
            <div className="mt-7">
              <Link
                to="/gift-collection"
                className="btn-espresso inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Explore Gift Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm border border-[#C5A46D]/35 lg:col-span-5 lg:max-w-none">
            <AssetImage
              src={siteConfig.giftCollectionImage}
              alt="SCENT'S BY SHEIKH Exclusive Gift Collection Teaser"
              title="Bespoke Gifting"
              subtitle="Exclusive Gift Collection"
              aspectClass="aspect-[3/4]"
              variant="banner"
            />
          </div>
        </div>
        </div>
      </section>

      {/* 12. Customer Reviews */}
      <CustomerReviewsSection />

      {/* 13. Manually Managed Instagram Gallery */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              Curated Visual Diary
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              On Instagram
            </h2>
          </div>
          <a
            href={siteConfig.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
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
              className="group block border border-[#C5A46D]/35 bg-[#FFFDF8] transition-colors hover:border-[#65432F]"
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
              <p className="line-clamp-2 p-3 text-xs leading-relaxed text-[#5B4236]">
                {post.caption}
              </p>
            </a>
          ))}
        </div>
        </div>
      </section>

      {/* 14. Recently Viewed Products */}
      <div className="border-t border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <RecentlyViewedSection showEmptyGuide limit={4} />
      </div>

      {/* 15. Related Products (Companions to Sheikh Signature) */}
      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#C5A46D]/35 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              Recommended Pairings
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              Related Products
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap"
          >
            View All {REGULAR_PRODUCTS.length} Perfumes →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedRecommendations.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
        </div>
      </section>

      {/* 16. Contact & Order Support Call to Action */}
      <section className="border-t border-[#C5A46D]/35 bg-[#E8D8C3]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border border-[#C5A46D]/45 bg-[#FFFDF8] p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              Personal Concierge
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              Need Assistance Choosing Your Scent?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
              Send us a message on WhatsApp for personalized fragrance suggestions, city-specific delivery charges, Cash on Delivery confirmation, or bespoke gift requests.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={buildWhatsAppUrl(
                  siteConfig.whatsappNumber,
                  `Assalam-o-Alaikum ${siteConfig.brandName}! I would like assistance choosing a perfume.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-espresso inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="btn-beige-outline inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
              >
                <span>Contact Page</span>
              </Link>
            </div>
          </div>

          <div className="space-y-4 border-t border-[#C5A46D]/30 pt-6 text-sm lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#38271F]">
                Nationwide Delivery
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
                Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#38271F]">
                Accepted Payment Methods
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5B4236]">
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
