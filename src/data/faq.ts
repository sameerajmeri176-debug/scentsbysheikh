/**
 * EDITABLE FAQ DATA — SCENT'S BY SHEIKH
 * ---------------------------------------------------------------------------
 * Update or add questions and answers below at any time.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-order',
    question: 'How do I place an order?',
    answer:
      'Select any fragrance you wish to order, pick your size (50 ML bottle or 10 ML Tester), choose your quantity, and click "Add to Cart" or "Order on WhatsApp". When you proceed, WhatsApp opens with your pre-filled order summary ready to confirm.',
  },
  {
    id: 'faq-delivery-time',
    question: 'How long does delivery take?',
    answer:
      'Standard delivery across Pakistan takes 5–6 working days after your order is confirmed on WhatsApp.',
  },
  {
    id: 'faq-delivery-charges',
    question: 'How are delivery charges calculated?',
    answer:
      'Delivery charges depend on your city and delivery address in Pakistan and are confirmed with you prior to parcel dispatch.',
  },
  {
    id: 'faq-payment',
    question: 'Which payment methods are available?',
    answer:
      'We accept Cash on Delivery (COD), Bank Transfer, Easypaisa, and JazzCash. Confirm your preferred option on WhatsApp when placing your order.',
  },
  {
    id: 'faq-size',
    question: 'What is the bottle size?',
    answer:
      'Perfumes are 50 ML. A 10 ML tester is also available for every perfume.',
  },
  {
    id: 'faq-testers',
    question: 'Do you sell testers?',
    answer:
      'Yes. Choose 10 ML Tester on any perfume page. Tester price is Rs. 350 (Rs. 450 for Sheikh Signature). Special discount packs: any 3 regular 10 ML testers for Rs. 1,000, or Sheikh Signature Pack of 4 (10 ML) for Rs. 1,500.',
  },
  {
    id: 'faq-gift-packaging',
    question: 'How does gift packaging work?',
    answer:
      'Optional luxury gift packaging is available on all 50 ML bottles—including Sheikh Signature and our 47 core perfumes—for an additional charge of Rs. 250 PKR per gift box. Gift packaging does not apply to 10 ML testers.',
  },
  {
    id: 'faq-new-year-sale',
    question: 'How do the New Year 2027 Sale and First 10 Orders 15% Off work?',
    answer:
      'For 1 week only (automatically ending after January 7, 2027), all 50 ML perfumes get an extra 10% off our Sale Offer prices (Regular: Rs. 1,999 → Rs. 1,799 → Rs. 1,619; Sheikh Signature: Rs. 2,499 → Rs. 1,999 → Rs. 1,799). In addition, the first 10 orders enjoy 15% off using promo code NY2027-15 or TOP 10 CUSTOMER (non-stacking with the 10% sale). After 1 week, the New Year offer and promo codes expire automatically while our Sale Offer prices remain.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact SCENT’S BY SHEIKH?',
    answer:
      'You can message us anytime on WhatsApp, call us directly, or send an inquiry via the Contact Us page.',
  },
];
