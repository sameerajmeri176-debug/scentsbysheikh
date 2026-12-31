import { siteConfig } from '../config/siteConfig';
import { RichPriceText } from '../components/Price';
import { SeoHead } from '../components/SeoHead';

export function TermsPage() {
  const sections = [
    {
      title: '1. Product Prices & Currency',
      body: 'All listed prices are in Pakistani Rupees (PKR / Rs.). Regular 50 ML fragrances are originally Rs. 1,999 PKR and offered at our Sale Offer price of Rs. 1,799 PKR (10 ML Tester at Rs. 350 PKR). Sheikh Signature (50 ML) is originally Rs. 2,499 PKR and offered at our Sale Offer price of Rs. 1,999 PKR (10 ML Tester at Rs. 450 PKR). During our 1-week New Year 2027 Sale (ending automatically after January 7, 2027), all 50 ML perfumes receive an extra 10% off (Regular Rs. 1,619 PKR, Sheikh Signature Rs. 1,799 PKR), and the first 10 orders enjoy 15% off with promo code NY2027-15 or TOP 10 CUSTOMER (non-stacking). Displayed prices exclude location-based delivery charges.',
    },
    {
      title: '2. WhatsApp Ordering Process',
      body: 'Add your chosen perfume(s), size(s), and quantities to Your Scent Bag or click Order on WhatsApp from any product page. You will be redirected to WhatsApp with a pre-filled order summary to confirm directly with our team.',
    },
    {
      title: '3. Order Confirmation',
      body: 'Orders are finalized once confirmed over WhatsApp, including stock availability, city-specific delivery charges, and payment instructions prior to dispatch.',
    },
    {
      title: '4. Payment Methods',
      body: 'We accept Cash on Delivery (COD), Bank Transfer, Easypaisa, and JazzCash. Confirm your preferred method directly on WhatsApp when finalizing your order.',
    },
    {
      title: '5. Delivery Timelines & Charges',
      body: `Expected delivery across Pakistan is ${siteConfig.deliveryInfo.estimatedTime} following order confirmation. Delivery charges vary according to your delivery city and are confirmed prior to parcel dispatch.`,
    },
    {
      title: '6. Gift Packaging',
      body: `Optional luxury gift box packaging is available on all 50 ML bottles, including Sheikh Signature, for ${siteConfig.giftPackaging.additionalChargeDisplay}. Gift packaging does not apply to 10 ML testers and can be toggled inside Your Scent Bag prior to ordering.`,
    },
    {
      title: '7. Product Availability',
      body: 'While we keep product stock indicators updated across our 47 core scents and Sheikh Signature, availability is confirmed on WhatsApp for every order prior to dispatch.',
    },
  ];

  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description="Read SCENT'S BY SHEIKH Terms & Conditions covering PKR pricing, WhatsApp ordering, order confirmation, payment methods, delivery timelines, and gift packaging."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Store Policies
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
            Clear guidelines governing pricing, WhatsApp order confirmation, delivery coordination, and availability at {siteConfig.brandName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {sections.map((section) => (
              <article key={section.title} className="border-b border-[#C5A46D]/30 pb-6 last:border-b-0">
                <h2 className="font-heading text-2xl font-semibold text-[#38271F]">
                  {section.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B4236]">
                  <RichPriceText text={section.body} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
