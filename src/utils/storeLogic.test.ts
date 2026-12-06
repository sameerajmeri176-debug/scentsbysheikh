import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  ALL_PRODUCTS,
  OLFACTORY_FAMILIES,
  REGULAR_PRICE,
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
  SIGNATURE_PACK_4_PRICE,
  SIGNATURE_PRICE,
  SIGNATURE_TESTER_PRICE,
  TESTER_PACK_3_PRICE,
  TESTER_PRICE,
} from '../data/products';
import {
  formatPKR,
  sanitizeWhatsAppNumber,
  calculateLineTotal,
  buildWhatsAppOrderUrl,
  buildWhatsAppOrderMessage,
  buildWhatsAppBundleOrderMessage,
  buildWhatsAppBundleOrderUrl,
  buildWhatsAppContactUrl,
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
  buildWhatsAppCartOrderMessage,
  buildWhatsAppCartOrderUrl,
  filterAndSortShopProducts,
  addToRecentlyViewed,
  toggleWishlistId,
  validateContactForm,
  validateReviewForm,
  type CartItem,
} from './storeLogic';

test('catalog invariant: 47 regular perfumes (50 ML Rs. 1,799 / Tester Rs. 350) + Sheikh Signature (50 ML Rs. 1,999 / Tester Rs. 450)', () => {
  assert.equal(REGULAR_PRICE, 1799);
  assert.equal(SIGNATURE_PRICE, 1999);
  assert.equal(TESTER_PRICE, 350);
  assert.equal(SIGNATURE_TESTER_PRICE, 450);

  assert.equal(REGULAR_PRODUCTS.length, 47);
  const all1799And350 = REGULAR_PRODUCTS.every(
    (p) => p.price === 1799 && p.testerPrice === TESTER_PRICE && p.size === '50 ML'
  );
  assert.equal(all1799And350, true);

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

  assert.equal(siteConfig.whatsappNumber, '923160616704');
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

test('WhatsApp single-product URL includes Size for both 50 ML and 10 ML Tester', () => {
  assert.equal(sanitizeWhatsAppNumber('+92 300-1234567'), '923001234567');

  const url50 = buildWhatsAppOrderUrl('+923001234567', 'Ameer Ul Oud', 1799, 3, undefined, '50 ML');
  assert.ok(url50.startsWith('https://wa.me/923001234567?text='));

  const decoded50 = decodeURIComponent(url50.split('?text=')[1]);
  assert.ok(decoded50.includes('Product: Ameer Ul Oud'));
  assert.ok(decoded50.includes('Size: 50 ML'));
  assert.ok(decoded50.includes('Price: Rs. 1,799'));
  assert.ok(decoded50.includes('Quantity: 3'));
  assert.ok(decoded50.includes('Total: Rs. 5,397'));
  assert.ok(decoded50.includes('Please confirm my order and delivery details.'));

  const testerMsg = buildWhatsAppOrderMessage('Hawas Ice', 350, 3, undefined, '10 ML Tester');
  assert.ok(testerMsg.includes('Product: Hawas Ice'));
  assert.ok(testerMsg.includes('Size: 10 ML Tester'));
  assert.ok(testerMsg.includes('Price: Rs. 350'));
  assert.ok(testerMsg.includes('Quantity: 3'));
  assert.ok(testerMsg.includes('Total: Rs. 1,050'));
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

test('contact form validation & WhatsApp contact URL builder', () => {
  const invalid = validateContactForm({
    fullName: '',
    email: 'not-an-email',
    subject: '',
    message: 'short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.subject);
  assert.ok(invalid.message);

  const validValues = {
    fullName: 'Zainab Ali',
    email: 'zainab@example.com',
    subject: 'Delivery inquiry',
    message: 'Could you please confirm delivery time to Rawalpindi?',
  };
  assert.deepEqual(validateContactForm(validValues), {});
  const contactUrl = buildWhatsAppContactUrl('923001234567', validValues);
  assert.ok(decodeURIComponent(contactUrl).includes('Zainab Ali'));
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

test('dual-size cart: separate 50 ML and 10 ML Tester lines, max 20 qty, legacy migration, and Section 20 WhatsApp message', () => {
  const catalogById = new Map(ALL_PRODUCTS.map((p) => [p.id, p]));
  const hawasIce = ALL_PRODUCTS.find((p) => p.slug === 'hawas-ice')!;
  assert.ok(hawasIce);
  assert.equal(getPriceForSize(hawasIce, '50 ML'), 1799);
  assert.equal(getPriceForSize(hawasIce, '10 ML Tester'), 350);
  assert.equal(getPriceForSize(SHEIKH_SIGNATURE, '10 ML Tester'), 450);

  // Legacy saved cart without .size defaults safely to 50 ML
  const legacyCart: CartItem[] = [{ productId: hawasIce.id, quantity: 2 }];
  const migrated = normalizeCartItems(legacyCart);
  assert.equal(migrated[0].size, '50 ML');
  assert.equal(migrated[0].quantity, 2);

  // Build exact Section 20 example cart:
  // 1. Hawas Ice (10 ML Tester) x 3 = 1,050
  // 2. Sheikh Signature (10 ML Tester) x 1 = 450
  // 3. Hawas Ice (50 ML) x 1 = 1,799
  let cart = addToCartItems([], hawasIce.id, 2, false, '10 ML Tester');
  cart = addToCartItems(cart, hawasIce.id, 1, true, '10 ML Tester'); // giftWrap ignored for tester, qty becomes 3
  cart = addToCartItems(cart, SHEIKH_SIGNATURE.id, 1, false, '10 ML Tester');
  cart = addToCartItems(cart, hawasIce.id, 1, false, '50 ML');

  assert.equal(cart.length, 3);
  assert.equal(getTotalCartCount(cart), 5);
  assert.equal(calculateCartGiftFee(cart, catalogById), 0);
  assert.equal(calculateCartSubtotal(cart, catalogById), 3 * 350 + 450 + 1799);
  assert.equal(calculateCartGrandTotal(cart, catalogById), 3299);

  // Gift wrap toggle does nothing on 10 ML Tester
  cart = toggleCartItemGiftWrap(cart, hawasIce.id, '10 ML Tester');
  assert.equal(calculateCartGiftFee(cart, catalogById), 0);

  const combinedMsg = buildWhatsAppCartOrderMessage(cart, catalogById);
  assert.ok(!/free\s+(luxury\s+)?gift/i.test(combinedMsg));
  assert.ok(combinedMsg.includes('1. Hawas Ice (10 ML Tester) - Rs. 350 x 3 = Rs. 1,050'));
  assert.ok(combinedMsg.includes('2. Sheikh Signature (10 ML Tester) - Rs. 450 x 1 = Rs. 450'));
  assert.ok(combinedMsg.includes('3. Hawas Ice - Rs. 1,799 x 1 = Rs. 1,799'));
  assert.ok(combinedMsg.includes('Total: Rs. 3,299'));

  // Gift wrap works on 50 ML line without affecting tester lines
  cart = toggleCartItemGiftWrap(cart, hawasIce.id, '50 ML');
  assert.equal(calculateCartGiftFee(cart, catalogById), GIFT_WRAP_FEE);
  assert.equal(calculateCartGrandTotal(cart, catalogById), 3299 + 250);
  const giftMsg = buildWhatsAppCartOrderMessage(cart, catalogById);
  assert.ok(giftMsg.includes('3. Hawas Ice - Rs. 1,799 x 1 = Rs. 1,799 (+ Gift Box Rs. 250)'));
  assert.ok(giftMsg.includes('Total: Rs. 3,549'));

  // Max quantity capped at 20
  assert.equal(MAX_CART_QUANTITY, 20);
  cart = updateCartItemQuantity(cart, hawasIce.id, 25, '10 ML Tester');
  const testerLine = cart.find((i) => i.productId === hawasIce.id && i.size === '10 ML Tester');
  assert.equal(testerLine?.quantity, 20);

  // Removing 50 ML line leaves both tester lines intact
  cart = removeFromCartItems(cart, hawasIce.id, '50 ML');
  assert.equal(cart.length, 2);

  const url = buildWhatsAppCartOrderUrl(siteConfig.whatsappNumber, cart, catalogById);
  assert.ok(url.startsWith('https://wa.me/923160616704?text='));
});

test('rotating top announcement bar, social links, and Special Discount tester pack deals', () => {
  const { instagram, tiktok, facebook, whatsappChannel } = siteConfig.socialLinks;
  assert.equal(instagram, 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4');
  assert.equal(tiktok, 'https://www.tiktok.com/@scentbysheikh?_r=1&_t=ZN-9BSbQKUa92s');
  assert.equal(facebook, 'https://www.facebook.com/share/1EKK8b7dw8/');
  assert.equal(whatsappChannel, 'https://whatsapp.com/channel/0029Vb9PUDrHltY4nHlfTg40');

  const links = siteConfig.announcementBar.rotatingLinks;
  assert.deepEqual(
    links.map((item) => item.id),
    ['deal-pack-3', 'deal-sig-4', 'instagram', 'tiktok', 'facebook', 'whatsapp-channel', 'whatsapp']
  );
  assert.equal(getNextRotatingIndex(0, links.length), 1);
  assert.equal(getNextRotatingIndex(6, links.length), 0);

  assert.equal(TESTER_PACK_3_PRICE, 1000);
  assert.equal(SIGNATURE_PACK_4_PRICE, 1500);

  const pack3Msg = buildWhatsAppBundleOrderMessage({
    dealTitle: 'Special Discount — 10 ML Tester Pack of 3',
    bundlePrice: TESTER_PACK_3_PRICE,
    regularPriceTotal: TESTER_PRICE * 3,
    selectedNames: ['Ameer Ul Oud', 'Jasmine des Anges', 'Hawas Ice'],
  });
  assert.ok(pack3Msg.includes('Special Price: Rs. 1,000 (Save Rs. 50)'));
  assert.ok(pack3Msg.includes('Ameer Ul Oud, Jasmine des Anges, Hawas Ice'));

  const sig4Url = buildWhatsAppBundleOrderUrl(siteConfig.whatsappNumber, {
    dealTitle: 'Special Discount — Sheikh Signature Pack of 4 (10 ML)',
    bundlePrice: SIGNATURE_PACK_4_PRICE,
    regularPriceTotal: SIGNATURE_TESTER_PRICE * 4,
    selectedNames: ['4 × Sheikh Signature (10 ML Tester)'],
  });
  assert.ok(sig4Url.startsWith('https://wa.me/923160616704?text='));
  const decodedSig4 = decodeURIComponent(sig4Url.split('?text=')[1]);
  assert.ok(decodedSig4.includes('Special Price: Rs. 1,500 (Save Rs. 300)'));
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
