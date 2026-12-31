import type { OlfactoryFamily, Product } from '../data/products';

export type ShopFilterMode = 'newest' | 'best-sellers';
export type ShopOlfactoryFilter = 'All' | OlfactoryFamily;
export type PerfumeSizeOption = '50 ML' | '10 ML Tester';

export const MAX_CART_QUANTITY = 20;
export const GIFT_WRAP_FEE = 250;

export interface OfferCountdown {
  expired: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
}

export function isNewYearOfferActive(
  enabled: boolean,
  endsAtIso: string,
  nowMs: number = Date.now()
): boolean {
  if (!enabled) return false;
  const endMs = Date.parse(endsAtIso);
  if (!Number.isFinite(endMs)) return false;
  return nowMs < endMs;
}

export function getOfferCountdown(
  endsAtIso: string,
  nowMs: number = Date.now()
): OfferCountdown {
  const endMs = Date.parse(endsAtIso);
  if (!Number.isFinite(endMs) || nowMs >= endMs) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 };
  }
  const totalMs = Math.max(0, endMs - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, minutes, seconds, totalMs };
}

export function matchPromoCode(
  input: string,
  validCodes: readonly string[]
): string | null {
  const normalized = input.trim().replace(/\s+/g, ' ').toUpperCase();
  if (!normalized) return null;
  for (const code of validCodes) {
    if (code.trim().replace(/\s+/g, ' ').toUpperCase() === normalized) {
      return code;
    }
  }
  return null;
}

export function calculateDiscountedPrice(amount: number, discountPercent: number): number {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  const safePercent = Number.isFinite(discountPercent)
    ? Math.min(100, Math.max(0, discountPercent))
    : 0;
  return Math.round(safeAmount * (1 - safePercent / 100));
}

export function calculateDiscountAmount(subtotal: number, discountPercent: number): number {
  const safeSubtotal = Number.isFinite(subtotal) ? Math.max(0, Math.round(subtotal)) : 0;
  return Math.max(0, safeSubtotal - calculateDiscountedPrice(safeSubtotal, discountPercent));
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone?: string;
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

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function calculateLineTotal(unitPrice: number, quantity: number): number {
  const safePrice = Number.isFinite(unitPrice) ? Math.max(0, Math.round(unitPrice)) : 0;
  return safePrice * clampQuantity(quantity);
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/\D+/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(params: {
  brandName: string;
  productName: string;
  size: PerfumeSizeOption;
  unitPrice: number;
  originalPrice?: number;
  saleLabel?: string;
  discountPercent?: number;
  promoLabel?: string;
  promoCode?: string;
  quantity: number;
  giftWrap?: boolean;
  giftWrapFee?: number;
}): string {
  const qty = clampQuantity(params.quantity);
  const subtotal = calculateLineTotal(params.unitPrice, qty);
  const discountPct =
    params.discountPercent && params.discountPercent > 0 ? params.discountPercent : 0;
  const discountAmount = calculateDiscountAmount(subtotal, discountPct);
  const discountedSubtotal = subtotal - discountAmount;
  const applyGiftWrap = params.size === '50 ML' && Boolean(params.giftWrap);
  const fee = applyGiftWrap ? qty * (params.giftWrapFee ?? GIFT_WRAP_FEE) : 0;
  const total = discountedSubtotal + fee;

  const saleTag =
    params.size === '50 ML' && params.originalPrice && params.originalPrice > params.unitPrice
      ? ` [${params.saleLabel ?? 'Sale Offer'} — Was ${formatPKR(params.originalPrice)}]`
      : '';

  const lines = [
    `Assalam-o-Alaikum ${params.brandName}!`,
    `I would like to order:`,
    `• ${params.productName} (${params.size})${saleTag}`,
    `  Qty: ${qty} × ${formatPKR(params.unitPrice)} = ${formatPKR(subtotal)}`,
  ];

  if (discountAmount > 0) {
    const codePart = params.promoCode ? ` (Code: ${params.promoCode})` : '';
    const labelPart = params.promoLabel ?? `New Year Sale (${discountPct}% Off)`;
    lines.push(`  - ${labelPart}${codePart}: -${formatPKR(discountAmount)}`);
  }

  if (applyGiftWrap) {
    lines.push(`  + Luxury Gift Box (${qty} × ${formatPKR(params.giftWrapFee ?? GIFT_WRAP_FEE)} = ${formatPKR(fee)})`);
  }

  lines.push(``, `Total: ${formatPKR(total)} PKR`);
  lines.push(`Please confirm availability, delivery charges, and payment details.`);
  return lines.join('\n');
}

export function buildCartWhatsAppMessage(params: {
  brandName: string;
  items: CartItem[];
  catalogById: Map<string, Product>;
  giftWrapFee?: number;
  discountPercent?: number;
  promoLabel?: string;
  promoCode?: string;
}): string {
  const feePerBox = params.giftWrapFee ?? GIFT_WRAP_FEE;
  const normalized = normalizeCartItems(params.items);
  const lines = [`Assalam-o-Alaikum ${params.brandName}!`, `I would like to place the following order:`, ``];

  let subtotal = 0;
  let giftFeeTotal = 0;

  for (const item of normalized) {
    const product = params.catalogById.get(item.productId);
    if (!product) continue;
    const size = normalizeCartSize(item.size);
    const unitPrice = getPriceForSize(product, size);
    const lineTotal = calculateLineTotal(unitPrice, item.quantity);
    subtotal += lineTotal;
    const saleNote =
      size === '50 ML' && product.originalPrice && product.originalPrice > unitPrice
        ? ` [${product.saleLabel ?? 'Sale Offer'}: Was ${formatPKR(product.originalPrice)}]`
        : '';
    lines.push(`• ${product.name} (${size})${saleNote} — ${item.quantity} × ${formatPKR(unitPrice)} = ${formatPKR(lineTotal)}`);
    if (size === '50 ML' && item.giftWrap) {
      const wrapCost = item.quantity * feePerBox;
      giftFeeTotal += wrapCost;
      lines.push(`  + Luxury Gift Box (${item.quantity} × ${formatPKR(feePerBox)} = ${formatPKR(wrapCost)})`);
    }
  }

  const discountPct =
    params.discountPercent && params.discountPercent > 0 ? params.discountPercent : 0;
  const discountAmount = calculateDiscountAmount(subtotal, discountPct);
  const totalPayable = subtotal - discountAmount + giftFeeTotal;

  lines.push(``);
  if (discountAmount > 0 || giftFeeTotal > 0) {
    lines.push(`Perfumes Subtotal: ${formatPKR(subtotal)}`);
  }
  if (discountAmount > 0) {
    const codePart = params.promoCode ? ` (Code: ${params.promoCode})` : '';
    const labelPart = params.promoLabel ?? `New Year Sale (${discountPct}% Off)`;
    lines.push(`${labelPart}${codePart}: -${formatPKR(discountAmount)}`);
  }
  if (giftFeeTotal > 0) {
    lines.push(`Gift Packaging: ${formatPKR(giftFeeTotal)}`);
  }
  lines.push(`Total Payable: ${formatPKR(totalPayable)} PKR`);
  lines.push(`Please confirm delivery charges for my city and payment details.`);
  return lines.join('\n');
}

export function buildFirst10ClaimWhatsAppMessage(params: {
  brandName: string;
  promoCode: string;
  discountPercent: number;
  year?: number;
}): string {
  const year = params.year ?? 2027;
  return [
    `Assalam-o-Alaikum ${params.brandName}!`,
    `Happy New Year ${year}!`,
    `I would like to claim the *First 10 Orders — ${params.discountPercent}% Off* offer.`,
    `Promo Code: ${params.promoCode}`,
    `Please confirm if a slot is available and help me place my order.`,
  ].join('\n');
}

export function buildTesterPack3WhatsAppMessage(params: {
  brandName: string;
  scentNames: [string, string, string];
  packPrice: number;
  regularTotal: number;
}): string {
  const savings = Math.max(0, params.regularTotal - params.packPrice);
  return [
    `Assalam-o-Alaikum ${params.brandName}!`,
    `I would like to order the *Special Discount — 10 ML Tester Pack of 3*:`,
    `1. ${params.scentNames[0]} (10 ML)`,
    `2. ${params.scentNames[1]} (10 ML)`,
    `3. ${params.scentNames[2]} (10 ML)`,
    ``,
    `Bundle Price: ${formatPKR(params.packPrice)} PKR (Was ${formatPKR(params.regularTotal)}, Save ${formatPKR(savings)})`,
    `Please confirm delivery charges and order details.`,
  ].join('\n');
}

export function buildSignaturePack4WhatsAppMessage(params: {
  brandName: string;
  packPrice: number;
  regularTotal: number;
}): string {
  const savings = Math.max(0, params.regularTotal - params.packPrice);
  return [
    `Assalam-o-Alaikum ${params.brandName}!`,
    `I would like to order the *Sheikh Signature Pack of 4 (10 ML Testers)*:`,
    `• 4 × Sheikh Signature (10 ML)`,
    ``,
    `Bundle Price: ${formatPKR(params.packPrice)} PKR (Was ${formatPKR(params.regularTotal)}, Save ${formatPKR(savings)})`,
    `Please confirm delivery charges and order details.`,
  ].join('\n');
}

export function buildContactWhatsAppMessage(params: {
  brandName: string;
  values: ContactFormValues;
}): string {
  const lines = [
    `Assalam-o-Alaikum ${params.brandName}!`,
    `Inquiry from website Contact Form:`,
    `Name: ${params.values.fullName.trim()}`,
    `Email: ${params.values.email.trim()}`,
  ];
  if (params.values.phone?.trim()) {
    lines.push(`Phone: ${params.values.phone.trim()}`);
  }
  lines.push(`Subject: ${params.values.subject.trim()}`);
  lines.push(`Message: ${params.values.message.trim()}`);
  return lines.join('\n');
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
  if (safeSize !== '50 ML') {
    return normalizeCartItems(currentItems);
  }
  return normalizeCartItems(currentItems).map((item) =>
    item.productId === productId && normalizeCartSize(item.size) === '50 ML'
      ? { ...item, giftWrap: !item.giftWrap }
      : item
  );
}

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

export function filterAndSortShopProducts(
  products: Product[],
  options: {
    searchQuery: string;
    filterMode: ShopFilterMode;
    olfactoryFamily?: ShopOlfactoryFilter;
  }
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();
  const family =
    options.olfactoryFamily && options.olfactoryFamily !== 'All' ? options.olfactoryFamily : null;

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
  const phoneDigits = (values.phone || '').replace(/\D+/g, '');
  if (values.phone && values.phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
    errors.phone = 'Please enter a valid phone number or leave blank.';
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
