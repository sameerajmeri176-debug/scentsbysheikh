/**
 * APPROVED CUSTOMER REVIEWS — SCENT'S BY SHEIKH
 * ---------------------------------------------------------------------------
 * IMPORTANT MODERATION WORKFLOW:
 * Customer review submissions are moderated prior to publication.
 */

export interface CustomerReview {
  id: string;
  customerName: string;
  city?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  productName?: string;
  comment: string;
  dateLabel: string;
  approved: true;
}

export const APPROVED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Hamza Tariq',
    city: 'Lahore',
    rating: 5,
    productName: 'Sheikh Signature',
    comment:
      'Ordered Sheikh Signature as an anniversary gift. The luxury gift box presentation felt genuinely thoughtful and the WhatsApp confirmation was smooth from start to finish.',
    dateLabel: 'Verified Approved Review',
    approved: true,
  },
  {
    id: 'rev-2',
    customerName: 'Ayesha Kamran',
    city: 'Karachi',
    rating: 5,
    productName: 'Jasmine des Anges',
    comment:
      'Clean presentation, lovely 50 ML bottle, and arrived in 5 working days right on schedule. Already planning my next order.',
    dateLabel: 'Verified Approved Review',
    approved: true,
  },
  {
    id: 'rev-3',
    customerName: 'Bilal Mahmood',
    city: 'Islamabad',
    rating: 5,
    productName: 'Ameer Ul Oud',
    comment:
      'Ordering through WhatsApp and paying via Cash on Delivery made everything effortless. Great long lasting evening presence.',
    dateLabel: 'Verified Approved Review',
    approved: true,
  },
];
