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
      'Select any fragrance you wish to order, choose your desired quantity, and click the "Order Now" button. It opens WhatsApp with a pre-filled message containing your selected perfume, price, quantity, and total amount. Simply review the message and press Send in WhatsApp—our team will confirm your order and delivery details directly.',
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
      'Every perfume in our core 50-scent collection as well as our flagship Sheikh Signature is presented in a 50 ML bottle.',
  },
  {
    id: 'faq-gift-packaging',
    question: 'How does gift packaging work?',
    answer:
      'Sheikh Signature (Rs. 1,999 PKR) includes complimentary luxury gift packaging at no extra cost. For all other 50 ML perfumes (Rs. 1,799 PKR), gift packaging is available for an additional charge that will be confirmed with you on WhatsApp.',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact SCENT’S BY SHEIKH?',
    answer:
      'You can reach us anytime using the Contact Us page, the floating WhatsApp button on every page, or via phone call using our listed contact details.',
  },
];
