import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppInquiryUrl } from '../utils/storeLogic';
import { SeoHead } from '../components/SeoHead';
import { TrustStrip } from '../components/TrustStrip';

export function AboutPage() {
  const whatsappUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I would love to learn more about your fragrance collection."
  );

  return (
    <>
      <SeoHead
        title="About Us"
        description="Discover the story and philosophy of SCENT'S BY SHEIKH — Elegance in Every Drop. Crafted for memorable personal expression across Pakistan."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/55">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#65432F]">
            Our Story
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#38271F] sm:text-5xl">
            {siteConfig.brandName}
          </h1>
          <p className="mt-2 font-serif text-2xl italic text-[#65432F]">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-6 text-base leading-relaxed text-[#5B4236] md:col-span-8">
            <p className="text-lg font-medium text-[#38271F]">
              A fragrance does far more than complete an outfit—it marks a moment, expresses quiet confidence, and stays behind in memory long after words fade.
            </p>
            <p>
              SCENT’S BY SHEIKH was created out of a sincere passion for fine perfumery and the belief that luxury fragrance experiences should feel both refined and personal. Guided by our promise—<strong className="text-[#38271F]">Elegance in Every Drop</strong>—every bottle in our collection is curated to elevate daily rituals as well as life’s most cherished celebrations.
            </p>
            <p>
              From the distinguished presence of our flagship <strong className="text-[#38271F]">Sheikh Signature</strong> to the 50 carefully selected creations in our core 50 ML wardrobe, each scent offers an expressive signature tailored to your mood, wardrobe, and occasion.
            </p>
            <p>
              Presentation matters just as much as the fragrance itself. Each bottle is protected for nationwide transit across Pakistan, and our dedicated WhatsApp concierge ensures every order receives human attention—confirming your selection, sharing city-specific delivery details, and arranging gift presentation upon request.
            </p>
            <p>
              Our vision is simple: to bring poised, memorable fragrance experiences to customers throughout Pakistan with warmth, clarity, and enduring elegance.
            </p>
          </div>

          <aside className="space-y-6 border-t border-[#C5A46D]/35 pt-8 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#38271F]">
                House Highlights
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#5B4236]">
                <li>· Flagship Sheikh Signature (Rs. 1,999 PKR)</li>
                <li>· 50 Signature 50 ML Scents (Rs. 1,799 PKR)</li>
                <li>· Curated Men’s &amp; Women’s Collections</li>
                <li>· Complimentary Gift Box on Sheikh Signature</li>
                <li>· Nationwide Delivery in 5–6 Working Days</li>
              </ul>
            </div>

            <div className="border-t border-[#C5A46D]/35 pt-6">
              <h2 className="font-serif text-xl font-semibold text-[#38271F]">
                Explore the House
              </h2>
              <div className="mt-4 flex flex-col gap-3">
                <Link
                  to="/shop"
                  className="btn-espresso inline-flex items-center justify-between px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <span>Shop All 50 Perfumes</span>
                  <ArrowRight className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-beige-outline inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <TrustStrip />
    </>
  );
}
