import type { Product } from '../data/products';

export type ShopFilterMode = 'newest' | 'best-sellers';

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ReviewFormValues {
  customerName: string;
  rating: number;
  comment: string;
  productName?: string;
}

export function formatPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rs. ${safe.toLocaleString('en-PK')}`;
}

export function formatNumberPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return safe.toLocaleString('en-PK');
}

export function sanitizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D+/g, '');
}

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(99, Math.max(1, Math.floor(quantity)));
}

export function calculateLineTotal(unitPrice: number, quantity: number): number {
  const safePrice = Number.isFinite(unitPrice) ? Math.max(0, Math.round(unitPrice)) : 0;
  return safePrice * clampQuantity(quantity);
}

export function buildWhatsAppOrderMessage(
  productName: string,
  unitPrice: number,
  quantity: number,
  extraNote?: string
): string {
  const safeQty = clampQuantity(quantity);
  const total = calculateLineTotal(unitPrice, safeQty);
  const lines = [
    "Hello SCENT'S BY SHEIKH, I would like to order:",
    '',
    `Product: ${productName}`,
    `Price: Rs. ${formatNumberPKR(unitPrice)}`,
    `Quantity: ${safeQty}`,
    `Total: Rs. ${formatNumberPKR(total)}`,
  ];

  if (extraNote && extraNote.trim()) {
    lines.push(`Note: ${extraNote.trim()}`);
  }

  lines.push('', 'Please confirm my order and delivery details.');
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  whatsappNumber: string,
  productName: string,
  unitPrice: number,
  quantity: number,
  extraNote?: string
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text = buildWhatsAppOrderMessage(productName, unitPrice, quantity, extraNote);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppContactUrl(
  whatsappNumber: string,
  values: ContactFormValues
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const lines = [
    "Hello SCENT'S BY SHEIKH, I have an inquiry:",
    '',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Subject: ${values.subject.trim()}`,
    `Message: ${values.message.trim()}`,
  ];
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppInquiryUrl(whatsappNumber: string, customMessage: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(customMessage)}`;
}

export function filterAndSortShopProducts(
  products: Product[],
  options: { searchQuery: string; filterMode: ShopFilterMode }
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  let filtered = products.filter((item) => {
    if (options.filterMode === 'best-sellers' && !item.bestSeller) {
      return false;
    }
    if (query) {
      return item.name.toLowerCase().includes(query);
    }
    return true;
  });

  if (options.filterMode === 'newest') {
    filtered = [...filtered].sort((a, b) => b.orderIndex - a.orderIndex);
  }

  return filtered;
}

export function searchAllCatalogProducts(products: Product[], searchQuery: string): Product[] {
  const query = searchQuery.trim().toLowerCase();
  if (!query) return [];
  return products.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.collection.toLowerCase().includes(query)
  );
}

export function addToRecentlyViewed(
  currentIds: string[],
  productId: string,
  maxItems = 8
): string[] {
  if (!productId) return currentIds;
  const deduped = currentIds.filter((id) => id !== productId);
  return [productId, ...deduped].slice(0, maxItems);
}

export function toggleWishlistId(currentIds: string[], productId: string): string[] {
  if (!productId) return currentIds;
  if (currentIds.includes(productId)) {
    return currentIds.filter((id) => id !== productId);
  }
  return [...currentIds, productId];
}

export function validateContactForm(
  values: ContactFormValues
): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const emailTrimmed = values.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 2) {
    errors.subject = 'Please enter a subject for your inquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export function validateReviewForm(
  values: ReviewFormValues
): Partial<Record<'customerName' | 'rating' | 'comment', string>> {
  const errors: Partial<Record<'customerName' | 'rating' | 'comment', string>> = {};
  if (!values.customerName.trim() || values.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name.';
  }
  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) {
    errors.rating = 'Please select a star rating between 1 and 5.';
  }
  if (!values.comment.trim() || values.comment.trim().length < 10) {
    errors.comment = 'Please write at least 10 characters for your review.';
  }
  return errors;
}
