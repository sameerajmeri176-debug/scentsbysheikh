import type { OlfactoryFamily, Product } from '../data/products';

export type ShopFilterMode = 'newest' | 'best-sellers';
export type ShopOlfactoryFilter = 'All' | OlfactoryFamily;
export type PerfumeSizeOption = '50 ML' | '10 ML Tester';

export const MAX_CART_QUANTITY = 20;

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

export interface CartItem {
  productId: string;
  size?: PerfumeSizeOption;
  quantity: number;
  giftWrap?: boolean;
}

export function normalizeCartSize(size?: string): PerfumeSizeOption {
  return size === '10 ML Tester' ? '10 ML Tester' : '50 ML';
}

export function getPriceForSize(product: Product, size: PerfumeSizeOption): number {
  return size === '10 ML Tester' ? product.testerPrice : product.price;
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
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function calculateLineTotal(unitPrice: number, quantity: number): number {
  const safePrice = Number.isFinite(unitPrice) ? Math.max(0, Math.round(unitPrice)) : 0;
  return safePrice * clampQuantity(quantity);
}

export function buildWhatsAppOrderMessage(
  productName: string,
  unitPrice: number,
  quantity: number,
  extraNote?: string,
  size: PerfumeSizeOption = '50 ML'
): string {
  const safeQty = clampQuantity(quantity);
  const safeSize = normalizeCartSize(size);
  const total = calculateLineTotal(unitPrice, safeQty);
  const lines = [
    "Hello SCENT'S BY SHEIKH, I would like to order:",
    '',
    `Product: ${productName}`,
    `Size: ${safeSize}`,
    `Price: Rs. ${formatNumberPKR(unitPrice)}`,
    `Quantity: ${safeQty}`,
    `Total: Rs. ${formatNumberPKR(total)}`,
  ];

  if (extraNote && extraNote.trim() && safeSize === '50 ML') {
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
  extraNote?: string,
  size: PerfumeSizeOption = '50 ML'
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text = buildWhatsAppOrderMessage(productName, unitPrice, quantity, extraNote, size);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppBundleOrderMessage(options: {
  dealTitle: string;
  bundlePrice: number;
  regularPriceTotal: number;
  selectedNames: string[];
}): string {
  const savings = Math.max(0, options.regularPriceTotal - options.bundlePrice);
  const lines = [
    "Hello SCENT'S BY SHEIKH, I would like to claim the Special Discount Deal:",
    '',
    `Deal: ${options.dealTitle}`,
    `Special Price: Rs. ${formatNumberPKR(options.bundlePrice)} (Save Rs. ${formatNumberPKR(savings)})`,
    `Selected Scents: ${options.selectedNames.join(', ')}`,
    '',
    'Please confirm my deal order and delivery details.',
  ];
  return lines.join('\n');
}

export function buildWhatsAppBundleOrderUrl(
  whatsappNumber: string,
  options: {
    dealTitle: string;
    bundlePrice: number;
    regularPriceTotal: number;
    selectedNames: string[];
  }
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text = buildWhatsAppBundleOrderMessage(options);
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

export function normalizeCartItems(rawItems: CartItem[]): CartItem[] {
  if (!Array.isArray(rawItems)) return [];
  const merged: CartItem[] = [];
  for (const raw of rawItems) {
    if (!raw || typeof raw.productId !== 'string' || !raw.productId) continue;
    const size = normalizeCartSize(raw.size);
    const qty = clampQuantity(Number(raw.quantity) || 1);
    const giftWrap = size === '50 ML' ? Boolean(raw.giftWrap) : false;
    const existing = merged.find((item) => item.productId === raw.productId && item.size === size);
    if (existing) {
      existing.quantity = clampQuantity(existing.quantity + qty);
      if (giftWrap) existing.giftWrap = true;
    } else {
      merged.push({
        productId: raw.productId,
        size,
        quantity: qty,
        ...(giftWrap ? { giftWrap: true } : {}),
      });
    }
  }
  return merged;
}

export function addToCartItems(
  currentItems: CartItem[],
  productId: string,
  quantity = 1,
  giftWrap?: boolean,
  size: PerfumeSizeOption = '50 ML'
): CartItem[] {
  if (!productId) return currentItems;
  const safeSize = normalizeCartSize(size);
  const safeGiftWrap = safeSize === '50 ML' ? giftWrap : false;
  const addQty = clampQuantity(quantity);
  const normalized = normalizeCartItems(currentItems);
  const existing = normalized.find(
    (item) => item.productId === productId && normalizeCartSize(item.size) === safeSize
  );
  if (existing) {
    return normalized.map((item) =>
      item.productId === productId && normalizeCartSize(item.size) === safeSize
        ? {
            ...item,
            size: safeSize,
            quantity: clampQuantity(item.quantity + addQty),
            giftWrap: safeGiftWrap !== undefined ? safeGiftWrap : item.giftWrap,
          }
        : item
    );
  }
  return [
    ...normalized,
    {
      productId,
      size: safeSize,
      quantity: addQty,
      ...(safeGiftWrap ? { giftWrap: true } : {}),
    },
  ];
}

export function updateCartItemQuantity(
  currentItems: CartItem[],
  productId: string,
  quantity: number,
  size: PerfumeSizeOption = '50 ML'
): CartItem[] {
  const safeSize = normalizeCartSize(size);
  const normalized = normalizeCartItems(currentItems);
  if (quantity <= 0) {
    return normalized.filter(
      (item) => !(item.productId === productId && normalizeCartSize(item.size) === safeSize)
    );
  }
  const safeQty = clampQuantity(quantity);
  return normalized.map((item) =>
    item.productId === productId && normalizeCartSize(item.size) === safeSize
      ? { ...item, size: safeSize, quantity: safeQty }
      : item
  );
}

export function removeFromCartItems(
  currentItems: CartItem[],
  productId: string,
  size: PerfumeSizeOption = '50 ML'
): CartItem[] {
  const safeSize = normalizeCartSize(size);
  return normalizeCartItems(currentItems).filter(
    (item) => !(item.productId === productId && normalizeCartSize(item.size) === safeSize)
  );
}

export function toggleCartItemGiftWrap(
  currentItems: CartItem[],
  productId: string,
  size: PerfumeSizeOption = '50 ML'
): CartItem[] {
  const safeSize = normalizeCartSize(size);
  if (safeSize === '10 ML Tester') {
    return normalizeCartItems(currentItems);
  }
  return normalizeCartItems(currentItems).map((item) =>
    item.productId === productId && normalizeCartSize(item.size) === '50 ML'
      ? { ...item, giftWrap: !item.giftWrap }
      : item
  );
}

export const GIFT_WRAP_FEE = 250;

export function getNextRotatingIndex(currentIndex: number, total: number): number {
  if (total <= 1) return 0;
  return (currentIndex + 1) % total;
}

export function getTotalCartCount(items: CartItem[]): number {
  return normalizeCartItems(items).reduce((sum, item) => sum + clampQuantity(item.quantity), 0);
}

export function calculateCartSubtotal(
  items: CartItem[],
  catalogById: Map<string, Product>
): number {
  return normalizeCartItems(items).reduce((sum, item) => {
    const product = catalogById.get(item.productId);
    if (!product) return sum;
    const unitPrice = getPriceForSize(product, normalizeCartSize(item.size));
    return sum + calculateLineTotal(unitPrice, item.quantity);
  }, 0);
}

export function calculateCartGiftFee(
  items: CartItem[],
  catalogById: Map<string, Product>,
  feePerBox = GIFT_WRAP_FEE
): number {
  return normalizeCartItems(items).reduce((sum, item) => {
    const safeSize = normalizeCartSize(item.size);
    if (safeSize !== '50 ML' || !item.giftWrap) return sum;
    const product = catalogById.get(item.productId);
    if (!product) return sum;
    return sum + clampQuantity(item.quantity) * feePerBox;
  }, 0);
}

export function calculateCartGrandTotal(
  items: CartItem[],
  catalogById: Map<string, Product>,
  feePerBox = GIFT_WRAP_FEE
): number {
  return calculateCartSubtotal(items, catalogById) + calculateCartGiftFee(items, catalogById, feePerBox);
}

export function buildWhatsAppCartOrderMessage(
  items: CartItem[],
  catalogById: Map<string, Product>,
  customerNote?: string
): string {
  const resolved = normalizeCartItems(items)
    .map((item) => {
      const product = catalogById.get(item.productId);
      if (!product) return null;
      return { item, product, size: normalizeCartSize(item.size) };
    })
    .filter(
      (entry): entry is { item: CartItem; product: Product; size: PerfumeSizeOption } =>
        Boolean(entry)
    );

  if (resolved.length === 0) {
    return "Hello SCENT'S BY SHEIKH, I would like to inquire about placing a perfume order.";
  }

  const subtotal = resolved.reduce((acc, e) => {
    const unitPrice = getPriceForSize(e.product, e.size);
    return acc + calculateLineTotal(unitPrice, e.item.quantity);
  }, 0);

  const giftBoxes = resolved.reduce(
    (acc, e) => (e.size === '50 ML' && e.item.giftWrap ? acc + clampQuantity(e.item.quantity) : acc),
    0
  );
  const giftFeeTotal = giftBoxes * GIFT_WRAP_FEE;
  const grandTotal = subtotal + giftFeeTotal;

  const lines: string[] = [
    "Hello SCENT'S BY SHEIKH, I would like to order:",
    '',
  ];

  resolved.forEach(({ item, product, size }, idx) => {
    const qty = clampQuantity(item.quantity);
    const unitPrice = getPriceForSize(product, size);
    const lineTotal = calculateLineTotal(unitPrice, qty);
    const sizeLabel = size === '10 ML Tester' ? ' (10 ML Tester)' : '';
    const giftTag =
      size === '50 ML' && item.giftWrap
        ? ` (+ Gift Box Rs. ${formatNumberPKR(GIFT_WRAP_FEE)})`
        : '';
    lines.push(
      `${idx + 1}. ${product.name}${sizeLabel} - Rs. ${formatNumberPKR(
        unitPrice
      )} x ${qty} = Rs. ${formatNumberPKR(lineTotal)}${giftTag}`
    );
  });

  lines.push('');

  if (giftFeeTotal > 0) {
    lines.push(
      `Perfumes Subtotal: Rs. ${formatNumberPKR(subtotal)}`,
      `Gift Box Charges (${giftBoxes} × Rs. ${formatNumberPKR(GIFT_WRAP_FEE)}): Rs. ${formatNumberPKR(giftFeeTotal)}`
    );
  }

  lines.push(`Total: Rs. ${formatNumberPKR(grandTotal)}`);

  if (customerNote && customerNote.trim()) {
    lines.push(`Customer Note: ${customerNote.trim()}`);
  }

  lines.push('', 'Please confirm my order and delivery details.');
  return lines.join('\n');
}

export function buildWhatsAppCartOrderUrl(
  whatsappNumber: string,
  items: CartItem[],
  catalogById: Map<string, Product>,
  customerNote?: string
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text = buildWhatsAppCartOrderMessage(items, catalogById, customerNote);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function filterAndSortShopProducts(
  products: Product[],
  options: {
    searchQuery: string;
    filterMode: ShopFilterMode;
    olfactoryFamily?: ShopOlfactoryFilter;
  }
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();
  const family = options.olfactoryFamily && options.olfactoryFamily !== 'All' ? options.olfactoryFamily : null;

  let filtered = products.filter((item) => {
    if (options.filterMode === 'best-sellers' && !item.bestSeller) {
      return false;
    }
    if (family && item.olfactoryFamily !== family) {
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
