import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  ALL_PRODUCTS,
  FIRST_10_ALT_PROMO_CODE,
  FIRST_10_DISCOUNT_PERCENT,
  FIRST_10_PROMO_CODE,
  FIRST_10_PROMO_CODES,
  NEW_YEAR_DISCOUNT_PERCENT,
  NEW_YEAR_OFFER_ENDS_AT,
  OLFACTORY_FAMILIES,
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  SALE_OFFER_LABEL,
  SHEIKH_SIGNATURE,
  SIGNATURE_ORIGINAL_PRICE,
  SIGNATURE_PACK_4_PRICE,
  SIGNATURE_PRICE,
  SIGNATURE_TESTER_PRICE,
  TESTER_PACK_3_PRICE,
  TESTER_PRICE,
} from '../data/products';
import {
  formatPKR,
  calculateLineTotal,
  calculateDiscountedPrice,
  calculateDiscountAmount,
  addToCartItems,
  updateCartItemQuantity,
  removeFromCartItems,
  toggleCartItemGiftWrap,
  normalizeCartItems,
  getPriceForSize,
  MAX_CART_QUANTITY,
  GIFT_WRAP_FEE,
  getNextRotatingIndex,
  getTotalCartCount,
  calculateCartSubtotal,
  calculateCartGiftFee,
  calculateCartGrandTotal,
  buildWhatsAppUrl,
  buildProductWhatsAppMessage,
  buildCartWhatsAppMessage,
  buildFirst10ClaimWhatsAppMessage,
  buildTesterPack3WhatsAppMessage,
  buildSignaturePack4WhatsAppMessage,
  buildContactWhatsAppMessage,
  filterAndSortShopProducts,
  addToRecentlyViewed,
  toggleWishlistId,
  validateContactForm,
  validateReviewForm,
  isNewYearOfferActive,
  getOfferCountdown,
  matchPromoCode,
  type CartItem,
} from './storeLogic';

test('catalog invariant: 47 regular perfumes (Rs. 1,999 → Rs. 1,799) + Sheikh Signature (Rs. 2,499 → Rs. 1,999)', () => {
  assert.equal(REGULAR_ORIGINAL_PRICE, 1999);
  assert.equal(REGULAR_PRICE, 1799);
  assert.equal(SIGNATURE_ORIGINAL_PRICE, 2499);
  assert.equal(SIGNATURE_PRICE, 1999);
  assert.equal(SALE_OFFER_LABEL, 'Sale Offer');
  assert.equal(TESTER_PRICE, 350);
  assert.equal(SIGNATURE_TESTER_PRICE, 450);

  assert.equal(REGULAR_PRODUCTS.length, 47);
  const allRegularsValid = REGULAR_PRODUCTS.every(
    (p) =>
      p.price === 1799 &&
      p.originalPrice === 1999 &&
      p.saleLabel === SALE_OFFER_LABEL &&
      p.testerPrice === TESTER_PRICE &&
      p.size === '50 ML'
  );
  assert.equal(allRegularsValid, true);

  const bestSellers = REGULAR_PRODUCTS.filter((p) => p.bestSeller);
  assert.equal(bestSellers.length, 15);

  const uniqueNames = new Set(REGULAR_PRODUCTS.map((p) => p.name));
  assert.equal(uniqueNames.size, 47);

  const uniqueImages = new Set(REGULAR_PRODUCTS.map((p) => p.image));
  assert.equal(uniqueImages.size, 47);

  const allUseUploadedAssets = REGULAR_PRODUCTS.every((p) => p.image.startsWith('/assets/aistudio/'));
  assert.equal(allUseUploadedAssets, true);

  const mensCount = REGULAR_PRODUCTS.filter((p) => p.collection === "Men's").length;
  const womensCount = REGULAR_PRODUCTS.filter((p) => p.collection === "Women's").length;
  assert.equal(mensCount, 28);
  assert.equal(womensCount, 19);
  assert.equal(mensCount + womensCount, 47);

  const allSlugs = new Set(REGULAR_PRODUCTS.map((p) => p.slug));
  allSlugs.add(SHEIKH_SIGNATURE.slug);
  const relatedValid = [...REGULAR_PRODUCTS, SHEIKH_SIGNATURE].every((p) =>
    p.relatedSlugs.every((slug) => allSlugs.has(slug))
  );
  assert.equal(relatedValid, true);

  assert.equal(SHEIKH_SIGNATURE.price, 1999);
  assert.equal(SHEIKH_SIGNATURE.originalPrice, 2499);
  assert.equal(SHEIKH_SIGNATURE.saleLabel, SALE_OFFER_LABEL);
  assert.equal(SHEIKH_SIGNATURE.testerPrice, 450);
  assert.equal(SHEIKH_SIGNATURE.size, '50 ML');

  const allProducts = [SHEIKH_SIGNATURE, ...REGULAR_PRODUCTS];
  const conciseDescriptions = allProducts.every(
    (p) =>
      p.description.trim().length >= 30 &&
      p.description.trim().length <= 125 &&
      /long[- ]lasting/i.test(p.description) &&
      !/\d+[+–-]?\d*\s*hrs?/i.test(p.description)
  );
  assert.equal(conciseDescriptions, true);

  assert.ok(!/\d+[+–-]?\d*\s*hrs?/i.test(siteConfig.heroBanner.subheadline));
  assert.ok(/long[- ]lasting/i.test(siteConfig.heroBanner.subheadline));
  assert.ok(!/\d+[+–-]?\d*\s*hrs?/i.test(siteConfig.specialOffers[0].subtitle));
  assert.ok(/long[- ]lasting/i.test(siteConfig.specialOffers[0].subtitle));

  const uniqueDescriptions = new Set(allProducts.map((p) => p.description));
  assert.equal(uniqueDescriptions.size, allProducts.length);
});

test('currency formatting and line total calculation', () => {
  assert.equal(formatPKR(1799), 'Rs. 1,799');
  assert.equal(formatPKR(1999), 'Rs. 1,999');
  assert.equal(formatPKR(350), 'Rs. 350');
  assert.equal(formatPKR(450), 'Rs. 450');
  assert.equal(calculateLineTotal(1799, 3), 5397);
  assert.equal(calculateLineTotal(350, 3), 1050);
  assert.equal(calculateLineTotal(1799, 0), 1799);
});

test('New Year 2027 10% off & First 10 Orders 15% off pricing math, codes, and 1-week auto-expiry', () => {
  assert.equal(NEW_YEAR_DISCOUNT_PERCENT, 10);
  assert.equal(FIRST_10_DISCOUNT_PERCENT, 15);
  assert.equal(FIRST_10_PROMO_CODE, 'NY2027-15');
  assert.equal(FIRST_10_ALT_PROMO_CODE, 'TOP 10 CUSTOMER');
  assert.deepEqual(FIRST_10_PROMO_CODES, ['NY2027-15', 'TOP 10 CUSTOMER']);
  assert.equal(NEW_YEAR_OFFER_ENDS_AT, '2027-01-07T23:59:59+05:00');

  assert.equal(calculateDiscountedPrice(REGULAR_PRICE, 10), 1619);
  assert.equal(calculateDiscountAmount(REGULAR_PRICE, 10), 180);
  assert.equal(calculateDiscountedPrice(SIGNATURE_PRICE, 10), 1799);
  assert.equal(calculateDiscountAmount(SIGNATURE_PRICE, 10), 200);

  assert.equal(calculateDiscountedPrice(REGULAR_PRICE, 15), 1529);
  assert.equal(calculateDiscountedPrice(SIGNATURE_PRICE, 15), 1699);

  // Auto-expiry checks
  const endsMs = Date.parse(NEW_YEAR_OFFER_ENDS_AT);
  assert.equal(isNewYearOfferActive(true, NEW_YEAR_OFFER_ENDS_AT, endsMs - 1000), true);
  assert.equal(isNewYearOfferActive(true, NEW_YEAR_OFFER_ENDS_AT, endsMs), false);
  assert.equal(isNewYearOfferActive(true, NEW_YEAR_OFFER_ENDS_AT, endsMs + 60_000), false);
  assert.equal(isNewYearOfferActive(false, NEW_YEAR_OFFER_ENDS_AT, endsMs - 1000), false);

  // Countdown math
  const twoDaysMs = 2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000;
  const activeCountdown = getOfferCountdown(NEW_YEAR_OFFER_ENDS_AT, endsMs - twoDaysMs);
  assert.equal(activeCountdown.expired, false);
  assert.equal(activeCountdown.days, 2);
  assert.equal(activeCountdown.hours, 3);
  assert.equal(activeCountdown.minutes, 4);
  assert.equal(activeCountdown.seconds, 5);

  const expiredCountdown = getOfferCountdown(NEW_YEAR_OFFER_ENDS_AT, endsMs + 5000);
  assert.equal(expiredCountdown.expired, true);
  assert.equal(expiredCountdown.totalMs, 0);

  // Promo code matching (case & whitespace tolerant)
  assert.equal(matchPromoCode('ny2027-15', FIRST_10_PROMO_CODES), 'NY2027-15');
  assert.equal(matchPromoCode('top 10 customer', FIRST_10_PROMO_CODES), 'TOP 10 CUSTOMER');
  assert.equal(matchPromoCode('  TOP   10  CUSTOMER  ', FIRST_10_PROMO_CODES), 'TOP 10 CUSTOMER');
  assert.equal(matchPromoCode('INVALID-CODE', FIRST_10_PROMO_CODES), null);
});

test('WhatsApp ordering URL and message builders', () => {
  const url = buildWhatsAppUrl('+92 316 0616704', 'Hello world');
  assert.equal(url, 'https://wa.me/923160616704?text=Hello%20world');

  const productMsg = buildProductWhatsAppMessage({
    brandName: siteConfig.brandName,
    productName: 'Sheikh Signature',
    size: '50 ML',
    unitPrice: 1999,
    originalPrice: 2499,
    saleLabel: 'Sale Offer',
    discountPercent: 10,
    quantity: 2,
    giftWrap: true,
  });
  assert.ok(productMsg.includes('Sheikh Signature'));
  assert.ok(productMsg.includes('Sale Offer'));
  assert.ok(productMsg.includes('Rs. 2,499'));
  assert.ok(productMsg.includes('New Year Sale (10% Off): -Rs. 400'));
  assert.ok(productMsg.includes('Rs. 4,098'));

  const claimMsg = buildFirst10ClaimWhatsAppMessage({
    brandName: siteConfig.brandName,
    promoCode: FIRST_10_PROMO_CODE,
    discountPercent: FIRST_10_DISCOUNT_PERCENT,
    year: 2027,
  });
  assert.ok(claimMsg.includes('Happy New Year 2027'));
  assert.ok(claimMsg.includes('NY2027-15'));
  assert.ok(claimMsg.includes('15% Off'));

  const pack3Msg = buildTesterPack3WhatsAppMessage({
    brandName: siteConfig.brandName,
    scentNames: ['Ameer Ul Oud', 'Jasmine des Anges', 'Hawas Ice'],
    packPrice: TESTER_PACK_3_PRICE,
    regularTotal: TESTER_PRICE * 3,
  });
  assert.ok(pack3Msg.includes('Rs. 1,000'));
  assert.ok(pack3Msg.includes('Hawas Ice'));

  const pack4Msg = buildSignaturePack4WhatsAppMessage({
    brandName: siteConfig.brandName,
    packPrice: SIGNATURE_PACK_4_PRICE,
    regularTotal: SIGNATURE_TESTER_PRICE * 4,
  });
  assert.ok(pack4Msg.includes('Rs. 1,500'));

  const contactMsg = buildContactWhatsAppMessage({
    brandName: siteConfig.brandName,
    values: {
      fullName: 'Zainab Ali',
      email: 'zainab@example.com',
      phone: '0321-7654321',
      subject: 'Delivery inquiry',
      message: 'Could you confirm delivery time to Rawalpindi?',
    },
  });
  assert.ok(contactMsg.includes('Zainab Ali'));
  assert.ok(contactMsg.includes('Rawalpindi'));
});

test('Shop All filter supports Newest First, Best Sellers, and name search', () => {
  const newest = filterAndSortShopProducts(REGULAR_PRODUCTS, {
    searchQuery: '',
    filterMode: 'newest',
  });
  assert.equal(newest.length, 47);
  assert.ok(newest[0].orderIndex > newest[newest.length - 1].orderIndex);

  const best = filterAndSortShopProducts(REGULAR_PRODUCTS, {
    searchQuery: '',
    filterMode: 'best-sellers',
  });
  assert.equal(best.length, 15);
  assert.equal(best.every((p) => p.bestSeller), true);

  const searched = filterAndSortShopProducts(REGULAR_PRODUCTS, {
    searchQuery: 'jasmine',
    filterMode: 'newest',
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].name, 'Jasmine des Anges');

  for (const family of OLFACTORY_FAMILIES) {
    const famMatches = filterAndSortShopProducts(REGULAR_PRODUCTS, {
      searchQuery: '',
      filterMode: 'newest',
      olfactoryFamily: family,
    });
    assert.ok(famMatches.length > 0, `Expected at least 1 product in ${family}`);
    assert.equal(famMatches.every((p) => p.olfactoryFamily === family), true);
  }
});

test('recently viewed deduplicates and moves latest to front', () => {
  let list = addToRecentlyViewed([], 'SBS-001', 4);
  list = addToRecentlyViewed(list, 'SBS-002', 4);
  list = addToRecentlyViewed(list, 'SBS-001', 4);
  assert.deepEqual(list, ['SBS-001', 'SBS-002']);

  list = addToRecentlyViewed(list, 'SBS-003', 4);
  list = addToRecentlyViewed(list, 'SBS-004', 4);
  list = addToRecentlyViewed(list, 'SBS-005', 4);
  assert.deepEqual(list, ['SBS-005', 'SBS-004', 'SBS-003', 'SBS-001']);
});

test('wishlist toggle adds and removes items cleanly', () => {
  const added = toggleWishlistId([], 'SBS-001');
  assert.deepEqual(added, ['SBS-001']);
  const removed = toggleWishlistId(added, 'SBS-001');
  assert.deepEqual(removed, []);
});

test('contact form validation', () => {
  const invalidContact = validateContactForm({
    fullName: '',
    email: 'not-an-email',
    phone: 'abc',
    subject: '',
    message: 'short',
  });
  assert.ok(invalidContact.fullName);
  assert.ok(invalidContact.email);
  assert.ok(invalidContact.subject);
  assert.ok(invalidContact.message);

  assert.deepEqual(
    validateContactForm({
      fullName: 'Zainab Ali',
      email: 'zainab@example.com',
      phone: '0321-7654321',
      subject: 'Delivery inquiry',
      message: 'Could you please confirm delivery time to Rawalpindi?',
    }),
    {}
  );
});

test('review form validation checks name, rating, and comment', () => {
  const invalid = validateReviewForm({
    customerName: 'A',
    rating: 6,
    comment: 'Nice',
  });
  assert.ok(invalid.customerName);
  assert.ok(invalid.rating);
  assert.ok(invalid.comment);

  const valid = validateReviewForm({
    customerName: 'Sana Malik',
    rating: 5,
    comment: 'Wonderful fragrance and careful packaging across Pakistan.',
  });
  assert.deepEqual(valid, {});
});

test('dual-size cart + WhatsApp order summary builder', () => {
  const catalogById = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));
  const hawasIce = ALL_PRODUCTS.find((p) => p.slug === 'hawas-ice')!;
  assert.ok(hawasIce);
  assert.equal(getPriceForSize(hawasIce, '50 ML'), 1799);
  assert.equal(getPriceForSize(hawasIce, '10 ML Tester'), 350);
  assert.equal(getPriceForSize(SHEIKH_SIGNATURE, '50 ML'), 1999);
  assert.equal(getPriceForSize(SHEIKH_SIGNATURE, '10 ML Tester'), 450);

  const legacyCart: CartItem[] = [{ productId: hawasIce.id, quantity: 2 }];
  const migrated = normalizeCartItems(legacyCart);
  assert.equal(migrated[0].size, '50 ML');
  assert.equal(migrated[0].quantity, 2);

  let cart = addToCartItems([], hawasIce.id, 2, false, '10 ML Tester');
  cart = addToCartItems(cart, hawasIce.id, 1, true, '10 ML Tester');
  cart = addToCartItems(cart, SHEIKH_SIGNATURE.id, 1, false, '10 ML Tester');
  cart = addToCartItems(cart, hawasIce.id, 1, false, '50 ML');

  assert.equal(cart.length, 3);
  assert.equal(getTotalCartCount(cart), 5);
  assert.equal(calculateCartGiftFee(cart, catalogById), 0);
  assert.equal(calculateCartSubtotal(cart, catalogById), 3 * 350 + 450 + 1799);
  assert.equal(calculateCartGrandTotal(cart, catalogById), 3299);

  cart = toggleCartItemGiftWrap(cart, hawasIce.id, '10 ML Tester');
  assert.equal(calculateCartGiftFee(cart, catalogById), 0);

  cart = toggleCartItemGiftWrap(cart, hawasIce.id, '50 ML');
  assert.equal(calculateCartGiftFee(cart, catalogById), GIFT_WRAP_FEE);
  assert.equal(calculateCartGrandTotal(cart, catalogById), 3299 + 250);

  const msg = buildCartWhatsAppMessage({
    brandName: siteConfig.brandName,
    items: cart,
    catalogById,
    discountPercent: 10,
  });
  assert.ok(msg.includes('New Year Sale (10% Off): -Rs. 330'));
  assert.ok(msg.includes('Rs. 3,219'));
  assert.ok(msg.includes('Luxury Gift Box'));

  const first10Msg = buildCartWhatsAppMessage({
    brandName: siteConfig.brandName,
    items: cart,
    catalogById,
    discountPercent: 15,
    promoLabel: 'First 10 Orders (15% Off)',
    promoCode: FIRST_10_PROMO_CODE,
  });
  assert.ok(first10Msg.includes('NY2027-15'));
  assert.ok(first10Msg.includes('First 10 Orders (15% Off)'));

  assert.equal(MAX_CART_QUANTITY, 20);
  cart = updateCartItemQuantity(cart, hawasIce.id, 25, '10 ML Tester');
  const testerLine = cart.find((i) => i.productId === hawasIce.id && i.size === '10 ML Tester');
  assert.equal(testerLine?.quantity, 20);

  cart = removeFromCartItems(cart, hawasIce.id, '50 ML');
  assert.equal(cart.length, 2);
});

test('rotating top announcement bar, social links, and bundle prices', () => {
  const { instagram, tiktok, facebook, whatsappChannel } = siteConfig.socialLinks;
  assert.equal(instagram, 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4');
  assert.equal(tiktok, 'https://www.tiktok.com/@scentbysheikh?_r=1&_t=ZN-9BSbQKUa92s');
  assert.equal(facebook, 'https://www.facebook.com/share/1EKK8b7dw8/');
  assert.equal(whatsappChannel, 'https://whatsapp.com/channel/0029Vb9PUDrHltY4nHlfTg40');

  const links = siteConfig.announcementBar.rotatingLinks;
  assert.deepEqual(
    links.map((item) => item.id),
    [
      'new-year-first-10',
      'new-year-sale-10',
      'deal-pack-3',
      'deal-sig-4',
      'instagram',
      'tiktok',
      'facebook',
      'whatsapp-channel',
    ]
  );
  assert.equal(getNextRotatingIndex(0, links.length), 1);
  assert.equal(getNextRotatingIndex(links.length - 1, links.length), 0);

  assert.equal(TESTER_PACK_3_PRICE, 1000);
  assert.equal(SIGNATURE_PACK_4_PRICE, 1500);
});

test('all 48 perfumes have valid olfactory family, liquid hex tint, and Top/Heart/Base scent notes', () => {
  const validFamilies = new Set<string>(OLFACTORY_FAMILIES);
  for (const product of ALL_PRODUCTS) {
    assert.ok(validFamilies.has(product.olfactoryFamily), `Invalid family on ${product.slug}`);
    assert.match(product.liquidColor, /^#[0-9A-Fa-f]{6}$/);
    assert.ok(product.scentNotes.top.trim().length > 2);
    assert.ok(product.scentNotes.heart.trim().length > 2);
    assert.ok(product.scentNotes.base.trim().length > 2);
  }
});
