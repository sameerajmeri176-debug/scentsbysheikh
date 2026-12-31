import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateDiscountAmount,
  calculateLineTotal,
  clampQuantity,
  getPriceForSize,
  MAX_CART_QUANTITY,
  type PerfumeSizeOption,
} from '../utils/storeLogic';
import { AssetImage } from './AssetImage';
import { Price } from './Price';

export function SpotlightModal() {
  const { spotlightProduct, closeSpotlight, addToCart } = useStore();
  const { active: nyActive, discountPercent } = useNewYearOfferStatus();
  const [selectedSize, setSelectedSize] = useState<PerfumeSizeOption>('50 ML');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize('50 ML');
    setQuantity(1);
    setJustAdded(false);
  }, [spotlightProduct?.id]);

  useEffect(() => {
    if (!spotlightProduct) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSpotlight();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightProduct, closeSpotlight]);

  const unitPrice = spotlightProduct ? getPriceForSize(spotlightProduct, selectedSize) : 0;
  const subtotalAmount = calculateLineTotal(unitPrice, quantity);
  const discountAmount = calculateDiscountAmount(subtotalAmount, discountPercent);
  const totalAmount = subtotalAmount - discountAmount;

  const waUrl = spotlightProduct
    ? buildWhatsAppUrl(
        siteConfig.whatsappNumber,
        buildProductWhatsAppMessage({
          brandName: siteConfig.brandName,
          productName: spotlightProduct.name,
          size: selectedSize,
          unitPrice,
          originalPrice:
            selectedSize === '50 ML' ? spotlightProduct.originalPrice : undefined,
          saleLabel: selectedSize === '50 ML' ? spotlightProduct.saleLabel : undefined,
          discountPercent,
          promoLabel: nyActive ? siteConfig.newYearOffer.discountLabel : undefined,
          quantity,
        })
      )
    : '#';

  const handleAddToCart = () => {
    if (!spotlightProduct || !spotlightProduct.inStock) return;
    addToCart(spotlightProduct.id, quantity, { size: selectedSize });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {spotlightProduct && (
        <motion.div
          key="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          data-testid="spotlight-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${spotlightProduct.name} fragrance spotlight`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSpotlight();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1D16]/70 p-4 backdrop-blur-xs"
        >
          <motion.div
            key={spotlightProduct.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[#C5A46D]/60 bg-[#FFFDF8] text-[#38271F] shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeSpotlight}
              aria-label="Close spotlight preview"
              data-testid="spotlight-close"
              className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center border border-[#C5A46D]/50 bg-[#FFFDF8]/95 text-[#38271F] transition-colors hover:border-[#65432F]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative flex items-center justify-center overflow-hidden border-b border-[#C5A46D]/30 bg-[#F5EFE5] p-6 md:col-span-5 md:border-b-0 md:border-r">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 rounded-full opacity-35 blur-2xl"
                style={{
                  background: `radial-gradient(circle, ${spotlightProduct.liquidColor} 0%, transparent 72%)`,
                }}
              />
              <div className="relative z-10 w-full max-w-[260px] border border-[#C5A46D]/45 bg-[#FFFDF8]">
                <AssetImage
                  src={spotlightProduct.image}
                  alt={`${spotlightProduct.name} bottle preview`}
                  title={spotlightProduct.name}
                  aspectClass="aspect-[4/5]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-[#65432F]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                  <span>{spotlightProduct.collection}</span>
                  <span aria-hidden="true">·</span>
                  <span>{spotlightProduct.olfactoryFamily} Family</span>
                  {selectedSize === '50 ML' &&
                    spotlightProduct.originalPrice &&
                    spotlightProduct.originalPrice > spotlightProduct.price && (
                      <span className="border border-[#C5A46D]/60 bg-[#2B1D16] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#FFF1CC]">
                        {spotlightProduct.saleLabel ?? 'Sale Offer'}
                        {nyActive ? ` · -${discountPercent}%` : ''}
                      </span>
                    )}
                </div>

                <h2 className="mt-2 font-heading text-2xl font-semibold text-[#38271F] sm:text-3xl">
                  {spotlightProduct.name}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                  {spotlightProduct.description}
                </p>

                <div className="mt-4 grid grid-cols-3 gap-2 border border-[#C5A46D]/35 bg-[#F5EFE5] p-3 text-[11px]">
                  <div>
                    <span className="block font-semibold uppercase tracking-wider text-[#765B4D]">
                      Top
                    </span>
                    <span className="mt-0.5 block font-medium text-[#38271F]">
                      {spotlightProduct.scentNotes.top}
                    </span>
                  </div>
                  <div className="border-x border-[#C5A46D]/30 px-2">
                    <span className="block font-semibold uppercase tracking-wider text-[#765B4D]">
                      Heart
                    </span>
                    <span className="mt-0.5 block font-medium text-[#38271F]">
                      {spotlightProduct.scentNotes.heart}
                    </span>
                  </div>
                  <div>
                    <span className="block font-semibold uppercase tracking-wider text-[#765B4D]">
                      Base
                    </span>
                    <span className="mt-0.5 block font-medium text-[#38271F]">
                      {spotlightProduct.scentNotes.base}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#765B4D]">
                    Select Size
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSize('50 ML')}
                      aria-pressed={selectedSize === '50 ML'}
                      className={`border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                        selectedSize === '50 ML'
                          ? 'border-[#65432F] bg-[#65432F] text-[#FFFDF8]'
                          : 'border-[#C5A46D]/60 bg-[#FFFDF8] text-[#38271F] hover:border-[#65432F]'
                      }`}
                    >
                      50 ML · <Price amount={spotlightProduct.price} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedSize('10 ML Tester')}
                      aria-pressed={selectedSize === '10 ML Tester'}
                      className={`border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                        selectedSize === '10 ML Tester'
                          ? 'border-[#65432F] bg-[#65432F] text-[#FFFDF8]'
                          : 'border-[#C5A46D]/60 bg-[#FFFDF8] text-[#38271F] hover:border-[#65432F]'
                      }`}
                    >
                      10 ML Tester · <Price amount={spotlightProduct.testerPrice} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#C5A46D]/35 pt-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-[#C5A46D]/50 bg-[#F5EFE5]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease spotlight quantity"
                      className="flex h-9 w-9 items-center justify-center text-[#38271F] disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q + 1))}
                      disabled={quantity >= MAX_CART_QUANTITY}
                      aria-label="Increase spotlight quantity"
                      className="flex h-9 w-9 items-center justify-center text-[#38271F] disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="block text-[10px] uppercase tracking-wider text-[#765B4D]">
                      {selectedSize} Total{nyActive ? ` · New Year -${discountPercent}%` : ''}
                    </span>
                    <div className="flex items-baseline justify-end gap-2">
                      {discountAmount > 0 && (
                        <Price
                          amount={subtotalAmount}
                          className="text-xs text-[#8C7466] line-through"
                        />
                      )}
                      <Price amount={totalAmount} className="text-xl font-semibold text-[#65432F]" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    disabled={!spotlightProduct.inStock}
                    onClick={handleAddToCart}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
                      justAdded
                        ? 'border border-[#65432F] bg-[#E8D8C3] text-[#38271F]'
                        : 'btn-espresso'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </motion.button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-beige-outline inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                    <span>WhatsApp Order</span>
                  </a>
                </div>

                <div className="text-right">
                  <Link
                    to={`/product/${spotlightProduct.slug}`}
                    onClick={closeSpotlight}
                    className="text-xs font-semibold tracking-wider uppercase text-[#65432F] underline underline-offset-4 hover:text-[#38271F]"
                  >
                    Open Full Bottle Page →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
