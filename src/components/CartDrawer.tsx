import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import {
  ALL_PRODUCTS,
  FIRST_10_DISCOUNT_PERCENT,
  FIRST_10_PROMO_CODE,
  FIRST_10_PROMO_CODES,
  type Product,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartGiftFee,
  calculateCartSubtotal,
  calculateDiscountAmount,
  calculateLineTotal,
  getPriceForSize,
  GIFT_WRAP_FEE,
  matchPromoCode,
  MAX_CART_QUANTITY,
  normalizeCartSize,
} from '../utils/storeLogic';
import { AssetImage } from './AssetImage';
import { Price } from './Price';

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
    toggleCartGiftWrap,
    clearCart,
  } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const [applyFirst10Promo, setApplyFirst10Promo] = useState(false);
  const [selectedPromoCode, setSelectedPromoCode] = useState<string>(FIRST_10_PROMO_CODE);
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const catalogById = useMemo(
    () => new Map(ALL_PRODUCTS.map((product) => [product.id, product])),
    []
  );

  const resolvedItems = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = catalogById.get(item.productId);
          return product ? { item, product } : null;
        })
        .filter((entry): entry is { item: typeof cartItems[number]; product: Product } =>
          Boolean(entry)
        ),
    [cartItems, catalogById]
  );

  const subtotal = useMemo(
    () => calculateCartSubtotal(cartItems, catalogById),
    [cartItems, catalogById]
  );

  const giftFeeTotal = useMemo(
    () => calculateCartGiftFee(cartItems, catalogById),
    [cartItems, catalogById]
  );

  const activeDiscountPercent = !nyActive
    ? 0
    : applyFirst10Promo
      ? FIRST_10_DISCOUNT_PERCENT
      : nyDiscount;

  const activePromoLabel = applyFirst10Promo
    ? `First 10 Orders (${FIRST_10_DISCOUNT_PERCENT}% Off)`
    : siteConfig.newYearOffer.discountLabel;

  const discountAmount = useMemo(
    () => calculateDiscountAmount(subtotal, activeDiscountPercent),
    [subtotal, activeDiscountPercent]
  );

  const grandTotal = useMemo(
    () => subtotal - discountAmount + giftFeeTotal,
    [subtotal, discountAmount, giftFeeTotal]
  );

  const handleApplyPromoInput = () => {
    const matched = matchPromoCode(promoInput, FIRST_10_PROMO_CODES);
    if (matched) {
      setSelectedPromoCode(matched);
      setApplyFirst10Promo(true);
      setPromoFeedback(`Applied ${matched} (-${FIRST_10_DISCOUNT_PERCENT}% Off)`);
    } else {
      setPromoFeedback('Valid codes: NY2027-15 or TOP 10 CUSTOMER');
    }
  };

  const whatsappCheckoutUrl = useMemo(() => {
    const message = buildCartWhatsAppMessage({
      brandName: siteConfig.brandName,
      items: cartItems,
      catalogById,
      discountPercent: activeDiscountPercent,
      promoLabel: nyActive ? activePromoLabel : undefined,
      promoCode: nyActive && applyFirst10Promo ? selectedPromoCode : undefined,
    });
    return buildWhatsAppUrl(siteConfig.whatsappNumber, message);
  }, [
    cartItems,
    catalogById,
    activeDiscountPercent,
    activePromoLabel,
    nyActive,
    applyFirst10Promo,
    selectedPromoCode,
  ]);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          key="cart-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#2B1D16]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart Drawer"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeCart();
          }}
        >
          <motion.div
            key="cart-drawer-panel"
            data-testid="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="flex h-full w-full max-w-md flex-col border-l border-[#C5A46D]/45 bg-[#F5EFE5] text-[#38271F] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C5A46D]/35 bg-[#FFFDF8] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#65432F]" aria-hidden="true" />
                <div>
                  <h2 className="font-heading text-xl font-semibold text-[#38271F]">
                    Your Scent Bag
                  </h2>
                  <p className="text-[11px] uppercase tracking-wider text-[#765B4D] tabular-nums">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'} in bag
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                aria-label="Close scent bag"
                className="flex h-10 w-10 items-center justify-center border border-[#C5A46D]/40 bg-[#F5EFE5] text-[#38271F] transition-colors hover:border-[#65432F]"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {resolvedItems.length === 0 ? (
                <div className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-8 text-center">
                  <ShoppingBag className="mx-auto h-9 w-9 text-[#C5A46D]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#38271F]">
                    Your scent bag is empty
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B4236]">
                    Add fragrances to your bag and order everything together in one quick WhatsApp message.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      to="/shop"
                      onClick={closeCart}
                      className="btn-espresso px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                    >
                      Explore All 47 Perfumes
                    </Link>
                    <Link
                      to="/product/sheikh-signature"
                      onClick={closeCart}
                      className="btn-beige-outline px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                    >
                      Inspect Sheikh Signature
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {resolvedItems.map(({ item, product }) => {
                    const itemSize = normalizeCartSize(item.size);
                    const unitPrice = getPriceForSize(product, itemSize);
                    const lineTotal = calculateLineTotal(unitPrice, item.quantity);
                    const lineKey = `${product.id}::${itemSize}`;
                    const sizeSlug = itemSize === '10 ML Tester' ? 'tester' : '50ml';

                    return (
                      <article
                        key={lineKey}
                        data-testid={`cart-line-${product.slug}-${sizeSlug}`}
                        className="border border-[#C5A46D]/40 bg-[#FFFDF8] p-4"
                      >
                        <div className="flex gap-3.5">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeCart}
                            className="w-20 shrink-0 border border-[#C5A46D]/35"
                          >
                            <AssetImage
                              src={product.image}
                              alt={product.name}
                              aspectClass="aspect-[4/5]"
                              variant="gallery"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  to={`/product/${product.slug}`}
                                  onClick={closeCart}
                                  className="font-serif text-lg font-semibold leading-tight text-[#38271F] hover:text-[#65432F]"
                                >
                                  {product.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeFromCart(product.id, itemSize)}
                                  aria-label={`Remove ${product.name} (${itemSize}) from bag`}
                                  className="shrink-0 p-1 text-[#765B4D] transition-colors hover:text-[#A33232]"
                                >
                                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                              <p className="mt-0.5 flex flex-wrap items-baseline gap-1.5 text-[11px] text-[#765B4D]">
                                {itemSize === '50 ML' &&
                                  product.originalPrice &&
                                  product.originalPrice > unitPrice && (
                                    <Price
                                      amount={product.originalPrice}
                                      className="text-[10px] text-[#8C7466] line-through"
                                    />
                                  )}
                                <Price amount={unitPrice} className="font-medium text-[#65432F]" /> · {itemSize}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center border border-[#C5A46D]/50 bg-[#F5EFE5]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCartQuantity(product.id, itemSize, item.quantity - 1)
                                  }
                                  aria-label={`Decrease ${product.name} (${itemSize}) quantity`}
                                  className="flex h-8 w-8 items-center justify-center text-[#38271F] hover:bg-[#E8D8C3]"
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span className="flex h-8 min-w-8 items-center justify-center border-x border-[#C5A46D]/35 px-2 text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  disabled={item.quantity >= MAX_CART_QUANTITY}
                                  onClick={() =>
                                    updateCartQuantity(product.id, itemSize, item.quantity + 1)
                                  }
                                  aria-label={`Increase ${product.name} (${itemSize}) quantity`}
                                  className="flex h-8 w-8 items-center justify-center text-[#38271F] hover:bg-[#E8D8C3] disabled:opacity-40"
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <Price
                                amount={lineTotal}
                                className="text-sm font-semibold text-[#38271F]"
                              />
                            </div>
                          </div>
                        </div>

                        {itemSize === '50 ML' && (
                          <div className="mt-3 border-t border-[#C5A46D]/25 pt-2.5">
                            <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-[#5B4236]">
                              <input
                                type="checkbox"
                                checked={Boolean(item.giftWrap)}
                                onChange={() => toggleCartGiftWrap(product.id, itemSize)}
                                data-testid={`cart-gift-toggle-${product.slug}`}
                                className="h-3.5 w-3.5 accent-[#65432F]"
                              />
                              <span>
                                Add luxury gift box (+<Price amount={GIFT_WRAP_FEE} /> per bottle)
                              </span>
                            </label>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {resolvedItems.length > 0 && (
              <div className="border-t border-[#C5A46D]/45 bg-[#FFFDF8] px-5 py-4">
                {/* First 10 Orders Promo Toggle & Dual Code Input (Auto-hides after 1 week) */}
                {nyActive && (
                  <div className="mb-3 space-y-2 border border-[#C5A46D]/50 bg-[#F5EFE5] p-2.5 text-[11px] text-[#38271F]">
                    <label className="flex cursor-pointer items-center gap-2 font-medium">
                      <input
                        type="checkbox"
                        checked={applyFirst10Promo}
                        onChange={(e) => {
                          setApplyFirst10Promo(e.target.checked);
                          if (!e.target.checked) setPromoFeedback(null);
                        }}
                        data-testid="cart-first10-toggle"
                        className="h-3.5 w-3.5 accent-[#65432F]"
                      />
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                      <span>
                        First 10 Orders · <strong>15% Off</strong>
                      </span>
                    </label>

                    <div className="flex flex-wrap gap-1.5 pl-5">
                      {FIRST_10_PROMO_CODES.map((code) => {
                        const activeCode = applyFirst10Promo && selectedPromoCode === code;
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => {
                              setSelectedPromoCode(code);
                              setApplyFirst10Promo(true);
                              setPromoInput(code);
                              setPromoFeedback(`Applied ${code} (-${FIRST_10_DISCOUNT_PERCENT}% Off)`);
                            }}
                            data-testid={`cart-code-${code.toLowerCase().replace(/\s+/g, '-')}`}
                            className={`cursor-pointer border px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                              activeCode
                                ? 'border-[#38271F] bg-[#38271F] text-[#FFF1CC]'
                                : 'border-[#C5A46D]/60 bg-[#FFFDF8] text-[#65432F] hover:border-[#38271F]'
                            }`}
                          >
                            {code}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-1.5 pl-5">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleApplyPromoInput();
                          }
                        }}
                        placeholder="Enter promo code..."
                        data-testid="cart-promo-input"
                        aria-label="Enter promo code"
                        className="min-w-0 flex-1 border border-[#C5A46D]/50 bg-[#FFFDF8] px-2 py-1 text-[11px] uppercase placeholder:normal-case focus:border-[#65432F] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromoInput}
                        data-testid="cart-promo-apply"
                        className="cursor-pointer border border-[#65432F] bg-[#65432F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#FFFDF8] hover:bg-[#38271F]"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className="pl-5 text-[10px] font-medium text-[#65432F]">{promoFeedback}</p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between text-xs text-[#5B4236]">
                    <span>Perfumes Subtotal</span>
                    <Price amount={subtotal} />
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex items-baseline justify-between text-xs font-medium text-[#65432F]">
                      <span>{activePromoLabel}</span>
                      <span>-<Price amount={discountAmount} /></span>
                    </div>
                  )}
                  {giftFeeTotal > 0 && (
                    <div className="flex items-baseline justify-between text-xs text-[#65432F]">
                      <span>Luxury Gift Box Charges</span>
                      <Price amount={giftFeeTotal} />
                    </div>
                  )}
                  <div className="flex items-baseline justify-between border-t border-[#C5A46D]/30 pt-1.5">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#765B4D]">
                      Total ({cartCount} {cartCount === 1 ? 'Item' : 'Items'})
                    </span>
                    <Price amount={grandTotal} className="text-2xl font-semibold text-[#38271F]" />
                  </div>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5B4236]">
                  Delivery charges confirmed on WhatsApp · {siteConfig.deliveryInfo.estimatedTime}.
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="cart-whatsapp-checkout"
                    className="btn-espresso inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Order on WhatsApp ({cartCount})</span>
                  </a>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={closeCart}
                      className="text-xs font-medium text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                    >
                      Continue Shopping
                    </button>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-[#765B4D] hover:text-[#A33232]"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
