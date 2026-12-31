import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
} from '../data/products';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { buildWhatsAppUrl, calculateDiscountedPrice } from '../utils/storeLogic';
import { Price } from '../components/Price';
import { SeoHead } from '../components/SeoHead';
import { TrustStrip } from '../components/TrustStrip';

export function AboutPage() {
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();

  return (
    <>
      <SeoHead
        title="About Us"
        description="Discover the story and philosophy of SCENT'S BY SHEIKH — Elegance in Every Drop. Crafted for memorable personal expression across Pakistan."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#65432F]">
            Our Story
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            {siteConfig.brandName}
          </h1>
          <p className="mt-2 font-serif text-2xl italic text-[#65432F]">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="space-y-6 text-base leading-relaxed text-[#5B4236] md:col-span-8">
              <p className="text-lg font-medium text-[#38271F]">
                A fragrance does far more than complete an outfit—it marks a moment, expresses quiet confidence, and stays behind in memory long after words fade.
              </p>
              <p>
                SCENT’S BY SHEIKH was created out of a sincere passion for fine perfumery and the belief that luxury fragrance experiences should feel both refined and personal. Guided by our promise—<strong className="text-[#38271F]">Elegance in Every Drop</strong>—every bottle in our collection is curated to elevate daily rituals as well as life’s most cherished celebrations.
              </p>
              <p>
                From the distinguished presence of our flagship <strong className="text-[#38271F]">Sheikh Signature</strong> to the {REGULAR_PRODUCTS.length} carefully selected creations in our core 50 ML wardrobe, each scent offers an expressive signature tailored to your mood, wardrobe, and occasion.
              </p>
              <p>
                Presentation matters just as much as the fragrance itself. Each bottle is protected for nationwide transit across Pakistan, and our direct WhatsApp ordering lets us personally confirm delivery details and gift presentation seamlessly.
              </p>
              <p>
                Our vision is simple: to bring poised, memorable fragrance experiences to customers throughout Pakistan with warmth, clarity, and enduring elegance.
              </p>
            </div>

            <aside className="space-y-6 border-t border-[#C5A46D]/35 pt-8 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <h2 className="font-heading text-xl font-semibold text-[#38271F]">
                  House Highlights
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#5B4236]">
                  <li>
                    · Flagship Sheikh Signature (
                    <span className="line-through opacity-65">
                      <Price amount={SHEIKH_SIGNATURE.originalPrice ?? 2499} />
                    </span>{' '}
                    <Price
                      amount={calculateDiscountedPrice(SHEIKH_SIGNATURE.price, nyDiscount)}
                      className="font-semibold text-[#38271F]"
                    />{' '}
                    PKR · {nyActive ? `Sale -${nyDiscount}%` : 'Sale Offer'})
                  </li>
                  <li>
                    · {REGULAR_PRODUCTS.length} Signature 50 ML Scents (
                    <span className="line-through opacity-65">
                      <Price amount={REGULAR_ORIGINAL_PRICE} />
                    </span>{' '}
                    <Price
                      amount={calculateDiscountedPrice(REGULAR_PRICE, nyDiscount)}
                      className="font-semibold text-[#38271F]"
                    />{' '}
                    PKR · {nyActive ? `Sale -${nyDiscount}%` : 'Sale Offer'})
                  </li>
                  <li>· Curated Men’s &amp; Women’s Collections</li>
                  <li>· Optional Luxury Gift Box (<Price amount={siteConfig.giftPackaging.feeAmount} />)</li>
                  <li>· Nationwide Delivery in 5–6 Working Days</li>
                </ul>
              </div>

              <div className="border-t border-[#C5A46D]/35 pt-6">
                <h2 className="font-heading text-xl font-semibold text-[#38271F]">
                  Explore the House
                </h2>
                <div className="mt-4 flex flex-col gap-3">
                  <Link
                    to="/shop"
                    className="btn-espresso inline-flex items-center justify-between px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <span>Shop All {REGULAR_PRODUCTS.length} Perfumes</span>
                    <ArrowRight className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      siteConfig.whatsappNumber,
                      `Assalam-o-Alaikum ${siteConfig.brandName}! I would like to learn more about your collection.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-beige-outline inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TrustStrip />
    </>
  );
}
