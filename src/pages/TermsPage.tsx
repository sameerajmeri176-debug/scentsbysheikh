import { siteConfig } from '../config/siteConfig';
import { RichPriceText } from '../components/Price';
import { SeoHead } from '../components/SeoHead';

export function TermsPage() {
  const sections = [
    {
      title: '1. Product Prices & Currency',
      body: 'All listed prices are in Pakistani Rupees (PKR / Rs.). Regular 50 ML fragrances are priced at Rs. 1,799 PKR (10 ML Tester at Rs. 350 PKR), and Sheikh Signature (50 ML) is priced at Rs. 1,999 PKR (10 ML Tester at Rs. 450 PKR) unless updated in our catalogue. Displayed product prices exclude location-based delivery charges unless explicitly stated.',
    },
    {
      title: '2. WhatsApp Ordering Process',
      body: 'Clicking "Order Now" or "Order All on WhatsApp" generates a pre-filled WhatsApp message containing your selected product(s), size, price, quantity, and total product amount. Clicking the button opens WhatsApp on your device; you must manually press Send in WhatsApp to transmit your order request.',
    },
    {
      title: '3. Order Confirmation',
      body: 'An order is not automatically placed or confirmed upon clicking a button on this website. All orders are reviewed, verified for stock and delivery destination, and confirmed directly with you by our team through WhatsApp.',
    },
    {
      title: '4. Payment Methods',
      body: 'We accept Cash on Delivery (COD), Bank Transfer, Easypaisa, and JazzCash. For digital or bank transfers, account details and transfer confirmation are coordinated directly via WhatsApp prior to dispatch.',
    },
    {
      title: '5. Delivery Timelines & Charges',
      body: `Expected delivery across Pakistan is ${siteConfig.deliveryInfo.estimatedTime} following WhatsApp order confirmation. Delivery charges vary according to your delivery location and will be confirmed with you on WhatsApp before your parcel is dispatched.`,
    },
    {
      title: '6. Gift Packaging',
      body: `Optional luxury gift box packaging is available on all 50 ML bottles, including Sheikh Signature, for ${siteConfig.giftPackaging.additionalChargeDisplay}. Gift packaging does not apply to 10 ML testers. Gift wrapping can be selected in your Scent Bag prior to confirming via WhatsApp.`,
    },
    {
      title: '7. Product Availability',
      body: 'While we keep product stock indicators updated across our 50 core scents and Sheikh Signature, availability is always verified and confirmed during your WhatsApp order conversation.',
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
            Clear guidelines governing pricing, WhatsApp order requests, delivery coordination, and availability at {siteConfig.brandName}.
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
