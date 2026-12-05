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
      'Select any fragrance you wish to order, pick your size (50 ML bottle or 10 ML Tester), choose your desired quantity, and click "Order Now" or "Add to Cart". Ordering opens WhatsApp with a pre-filled message containing your selected perfumes, sizes, prices, quantities, and total amount.',
  },
  {
    id: 'faq-delivery-time',
    question: 'How long does delivery take?',
    answer:
      'Standard delivery across Pakistan takes 5–6 working days after your order is confirmed on WhatsApp. All dispatch and tracking updates are shared with you directly via WhatsApp.',
  },
  {
    id: 'faq-delivery-charges',
    question: 'How are delivery charges calculated?',
    answer:
      'Delivery charges depend on your city and delivery address in Pakistan. Exact delivery charges are confirmed directly on WhatsApp before your parcel is dispatched.',
  },
  {
    id: 'faq-payment',
    question: 'Which payment methods are available?',
    answer:
      'We accept Cash on Delivery (COD), Bank Transfer, Easypaisa, and JazzCash. Payment instructions and account details are confirmed with you on WhatsApp once your order request is received.',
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
    id: 'faq-contact',
    question: 'How can I contact SCENT’S BY SHEIKH?',
    answer:
      'You can reach us anytime using the Contact Us page, the floating WhatsApp button on every page, or via phone call using our listed contact details.',
  },
];
