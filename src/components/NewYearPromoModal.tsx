import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Clock, Copy, MessageCircle, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  REGULAR_ORIGINAL_PRICE,
  REGULAR_PRICE,
  SIGNATURE_ORIGINAL_PRICE,
  SIGNATURE_PRICE,
} from '../data/products';
import { useNewYearOfferStatus, useOfferCountdown } from '../hooks/useNewYearOffer';
import {
  buildFirst10ClaimWhatsAppMessage,
  buildWhatsAppUrl,
  calculateDiscountedPrice,
  formatPKR,
} from '../utils/storeLogic';

function pad2(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

export function NewYearPromoModal() {
  const navigate = useNavigate();
  const offer = siteConfig.newYearOffer;
  const { active } = useNewYearOfferStatus();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string>(offer.promoCode);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const countdown = useOfferCountdown(offer.endsAt, active && isOpen);

  useEffect(() => {
    if (!active) {
      setIsOpen(false);
      return;
    }
    try {
      const dismissed = sessionStorage.getItem(offer.popupStorageKey);
      if (dismissed === '1') return;
    } catch {
      // Ignore storage access errors in private contexts
    }

    const timer = window.setTimeout(() => setIsOpen(true), 260);
    return () => window.clearTimeout(timer);
  }, [active, offer.popupStorageKey]);

  const dismiss = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(offer.popupStorageKey, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const handleCopyCode = async (code: string) => {
    setSelectedCode(code);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 1800);
    } catch {
      setCopiedCode(null);
    }
  };

  const handleShopSale = () => {
    dismiss();
    navigate('/shop');
  };

  const waMessage = buildFirst10ClaimWhatsAppMessage({
    brandName: siteConfig.brandName,
    promoCode: selectedCode,
    discountPercent: offer.first10DiscountPercent,
    year: offer.year,
  });
  const waUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, waMessage);

  const regularNyPrice = calculateDiscountedPrice(REGULAR_PRICE, offer.discountPercent);
  const signatureNyPrice = calculateDiscountedPrice(SIGNATURE_PRICE, offer.discountPercent);

  const timerBlocks = [
    { label: 'Days', value: pad2(countdown.days) },
    { label: 'Hrs', value: pad2(countdown.hours) },
    { label: 'Min', value: pad2(countdown.minutes) },
    { label: 'Sec', value: pad2(countdown.seconds) },
  ];

  return (
    <AnimatePresence>
      {active && isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ny-promo-title"
          data-testid="new-year-promo-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={dismiss}
            className="absolute inset-0 bg-[#0b0705]/82 backdrop-blur-md"
          />

          {/* Luxury Split Editorial Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto border border-[#DFC18A]/70 bg-gradient-to-br from-[#231712] via-[#34231B] to-[#1D120D] text-[#FFFDF8] shadow-[0_40px_110px_-18px_rgba(0,0,0,0.92)] md:grid-cols-12 md:overflow-hidden"
          >
            {/* Outer Champagne Gold Hairline Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 z-20 border border-[#C5A46D]/25"
            />

            {/* Top Shimmer Bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-30 h-1 bg-gradient-to-r from-[#7B5A2D] via-[#FFF1CC] to-[#7B5A2D]"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close New Year offer popup"
              className="absolute right-3.5 top-3.5 z-30 flex h-9 w-9 cursor-pointer items-center justify-center border border-[#DFC18A]/45 bg-[#1D120D]/85 text-[#E8D8C3] backdrop-blur-xs transition-colors hover:border-[#FFF1CC] hover:text-[#FFFDF8]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Left Visual Showcase Column — Full Uncropped 3:4 Coupon Poster */}
            <div className="relative flex items-center justify-center border-b border-[#C5A46D]/35 bg-[#120B07] p-3 sm:p-4 md:col-span-5 md:border-b-0 md:border-r md:p-3">
              <img
                src={offer.popupImage}
                alt="SCENT'S BY SHEIKH New Year 2027 Exclusive Coupon Poster — Codes NY2027-15 and TOP 10 CUSTOMER"
                data-testid="popup-coupon-poster"
                className="mx-auto aspect-[3/4] max-h-[340px] w-auto max-w-full rounded-[2px] border border-[#DFC18A]/30 object-contain shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] md:max-h-[560px] md:w-full"
              />
            </div>

            {/* Right Offer Content Column */}
            <div className="relative z-10 flex flex-col justify-between px-5 py-6 sm:px-7 sm:py-7 md:col-span-7 md:py-8">
              <div>
                {/* First 10 Orders Tag */}
                <div className="inline-flex items-center gap-2 border border-[#DFC18A]/75 bg-gradient-to-r from-[#C5A46D]/25 to-[#C5A46D]/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#FFF1CC] uppercase">
                  <Sparkles className="h-3 w-3 text-[#DFC18A]" aria-hidden="true" />
                  <span>{offer.first10Badge}</span>
                </div>

                <h2
                  id="ny-promo-title"
                  className="font-heading mt-3 text-2xl leading-tight font-semibold text-[#FFFDF8] sm:text-3xl"
                >
                  {offer.popupHeadline}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-[#E8D8C3]/90 sm:text-[13px]">
                  First <strong className="text-[#FFF1CC]">10 customers</strong> save{' '}
                  <strong className="text-[#DFC18A]">{offer.first10DiscountPercent}% OFF</strong>{' '}
                  with either code below. Plus{' '}
                  <strong className="text-[#DFC18A]">{offer.discountPercent}% OFF</strong> Sale Offer
                  prices for everyone this week!
                </p>

                {/* Live 1-Week Countdown Timer */}
                <div className="mt-4 border border-[#C5A46D]/35 bg-[#18100C]/80 px-3 py-2.5">
                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                    <Clock className="h-3 w-3 text-[#DFC18A]" aria-hidden="true" />
                    <span>Offer Ends Automatically In</span>
                  </div>
                  <div
                    data-testid="ny-countdown"
                    className="grid grid-cols-4 gap-2 text-center"
                  >
                    {timerBlocks.map((block) => (
                      <div
                        key={block.label}
                        className="border border-[#C5A46D]/25 bg-[#261A14] py-1.5"
                      >
                        <span className="font-price block text-lg leading-none font-bold text-[#DFC18A] sm:text-xl">
                          {block.value}
                        </span>
                        <span className="mt-0.5 block text-[9px] tracking-[0.16em] text-[#E8D8C3]/75 uppercase">
                          {block.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dual Promo Code Selector Cards */}
                <div className="mt-4">
                  <p className="mb-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
                    Choose &amp; Copy Your 15% Off Code
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {offer.promoCodes.map((code) => {
                      const isSelected = selectedCode === code;
                      const isCopied = copiedCode === code;
                      return (
                        <div
                          key={code}
                          onClick={() => setSelectedCode(code)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedCode(code);
                            }
                          }}
                          data-testid={`promo-code-card-${code.toLowerCase().replace(/\s+/g, '-')}`}
                          className={`flex cursor-pointer items-center justify-between gap-2 border border-dashed px-3 py-2 transition-colors ${
                            isSelected
                              ? 'border-[#DFC18A] bg-[#C5A46D]/18'
                              : 'border-[#C5A46D]/45 bg-[#18100C]/75 hover:border-[#DFC18A]/80'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-price truncate text-xs font-bold tracking-[0.09em] text-[#FFF1CC] sm:text-[13px]">
                              {code}
                            </p>
                            <p className="text-[9px] tracking-[0.14em] text-[#DFC18A]/80 uppercase">
                              {isSelected ? 'Selected' : 'Tap to use'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              void handleCopyCode(code);
                            }}
                            aria-label={`Copy promo code ${code}`}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[#C5A46D]/50 bg-[#38271F] px-2 py-1 text-[9px] font-semibold tracking-[0.12em] text-[#FFFDF8] uppercase transition-colors hover:border-[#DFC18A]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3 w-3 text-[#DFC18A]" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3 text-[#C5A46D]" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Price Snapshot */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 border-y border-[#C5A46D]/25 py-2.5 text-left text-xs">
                  <div className="border-r border-[#C5A46D]/20 pr-2">
                    <p className="text-[9px] tracking-[0.16em] text-[#C5A46D] uppercase">
                      47 Perfumes · 50 ML
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-baseline gap-1.5">
                      <span className="font-price text-[10px] text-[#E8D8C3]/55 line-through">
                        {formatPKR(REGULAR_ORIGINAL_PRICE)}
                      </span>
                      <span className="font-price text-[10px] text-[#E8D8C3]/75 line-through">
                        {formatPKR(REGULAR_PRICE)}
                      </span>
                      <span className="font-price text-sm font-bold text-[#DFC18A]">
                        {formatPKR(regularNyPrice)}
                      </span>
                    </div>
                  </div>
                  <div className="pl-1">
                    <p className="text-[9px] tracking-[0.16em] text-[#C5A46D] uppercase">
                      Sheikh Signature
                    </p>
                    <div className="mt-0.5 flex flex-wrap items-baseline gap-1.5">
                      <span className="font-price text-[10px] text-[#E8D8C3]/55 line-through">
                        {formatPKR(SIGNATURE_ORIGINAL_PRICE)}
                      </span>
                      <span className="font-price text-[10px] text-[#E8D8C3]/75 line-through">
                        {formatPKR(SIGNATURE_PRICE)}
                      </span>
                      <span className="font-price text-sm font-bold text-[#DFC18A]">
                        {formatPKR(signatureNyPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="popup-claim-whatsapp"
                  onClick={dismiss}
                  className="btn-hero-gold inline-flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[11px] font-bold tracking-[0.14em] uppercase"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Claim 15% Off</span>
                </a>
                <button
                  type="button"
                  onClick={handleShopSale}
                  className="btn-hero-outline inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-4 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
                >
                  <span>Shop New Year Sale</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
