import test from 'node:test';
import assert from 'node:assert/strict';
import { REGULAR_PRODUCTS, SHEIKH_SIGNATURE } from '../data/products';
import {
  formatPKR,
  sanitizeWhatsAppNumber,
  calculateLineTotal,
  buildWhatsAppOrderUrl,
  buildWhatsAppOrderMessage,
  buildWhatsAppContactUrl,
  filterAndSortShopProducts,
  addToRecentlyViewed,
  toggleWishlistId,
  validateContactForm,
  validateReviewForm,
} from './storeLogic';

test('catalog invariant: exactly 50 regular products at Rs. 1,799 and 15 best sellers', () => {
  assert.equal(REGULAR_PRODUCTS.length, 50);
  const all1799 = REGULAR_PRODUCTS.every((p) => p.price === 1799 && p.size === '50 ML');
  assert.equal(all1799, true);

  const bestSellers = REGULAR_PRODUCTS.filter((p) => p.bestSeller);
  assert.equal(bestSellers.length, 15);

  const uniqueNames = new Set(REGULAR_PRODUCTS.map((p) => p.name));
  assert.equal(uniqueNames.size, 50);

  const uniqueImages = new Set(REGULAR_PRODUCTS.map((p) => p.image));
  assert.equal(uniqueImages.size, 50);

  const mensCount = REGULAR_PRODUCTS.filter((p) => p.collection === "Men's").length;
  const womensCount = REGULAR_PRODUCTS.filter((p) => p.collection === "Women's").length;
  assert.equal(mensCount, 25);
  assert.equal(womensCount, 25);
  assert.equal(mensCount + womensCount, 50);

  assert.equal(SHEIKH_SIGNATURE.price, 1999);
  assert.equal(SHEIKH_SIGNATURE.size, '50 ML');
});

test('currency formatting and line total calculation', () => {
  assert.equal(formatPKR(1799), 'Rs. 1,799');
  assert.equal(formatPKR(1999), 'Rs. 1,999');
  assert.equal(calculateLineTotal(1799, 3), 5397);
  assert.equal(calculateLineTotal(1999, 2), 3998);
  assert.equal(calculateLineTotal(1799, 0), 1799);
});

test('WhatsApp URL strips plus sign and encodes pre-filled order message', () => {
  assert.equal(sanitizeWhatsAppNumber('+92 300-1234567'), '923001234567');

  const url = buildWhatsAppOrderUrl('+923001234567', 'Royal Ambergris', 1799, 3);
  assert.ok(url.startsWith('https://wa.me/923001234567?text='));

  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Product: Royal Ambergris'));
  assert.ok(decoded.includes('Price: Rs. 1,799'));
  assert.ok(decoded.includes('Quantity: 3'));
  assert.ok(decoded.includes('Total: Rs. 5,397'));
  assert.ok(decoded.includes('Please confirm my order and delivery details.'));

  const msg = buildWhatsAppOrderMessage('Sheikh Signature', 1999, 1);
  assert.ok(msg.includes('Total: Rs. 1,999'));
});

test('Shop All filter supports Newest First, Best Sellers, and name search', () => {
  const newest = filterAndSortShopProducts(REGULAR_PRODUCTS, {
    searchQuery: '',
    filterMode: 'newest',
  });
  assert.equal(newest.length, 50);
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
  assert.equal(searched[0].name, 'Jasmine Dew');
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
