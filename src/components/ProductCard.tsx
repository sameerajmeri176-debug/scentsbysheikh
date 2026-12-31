import { useState } from 'react';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { type Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { calculateDiscountedPrice } from '../utils/storeLogic';
import { AssetImage } from './AssetImage';
import { Price } from './Price';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToCart, openCart, openSpotlight } = useStore();
  const { active: nyActive, discountPercent: nyDiscount } = useNewYearOfferStatus();
  const [justAdded, setJustAdded] = useState(false);
  const saved = isWishlisted(product.id);
  const displayPrice = nyActive
    ? calculateDiscountedPrice(product.price, nyDiscount)
    : product.price;

  const handleAddToCart = () => {
    if (justAdded) {
      openCart();
      return;
    }
    addToCart(product.id, 1, { size: '50 ML' });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: (index % 4) * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover="hovered"
      data-testid={`product-card-${product.slug}`}
      className="group flex flex-col border border-[#C5A46D]/40 bg-[#FFFDF8] transition-colors duration-300 hover:border-[#65432F] hover:shadow-[0_14px_34px_-14px_rgba(101,67,47,0.22)]"
    >
      <div className="relative overflow-hidden border-b border-[#C5A46D]/30 bg-[#F5EFE5]">
        {/* Warm Radial Halo Tinted to Liquid Color */}
        <motion.div
          aria-hidden="true"
          variants={{
            rest: { opacity: 0, scale: 0.85 },
            hovered: { opacity: 0.32, scale: 1.1 },
          }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-6 z-0 rounded-full blur-2xl"
          style={{
            background: `radial-gradient(circle, ${product.liquidColor} 0%, transparent 72%)`,
          }}
        />

        {/* Click Bottle Showcase -> Opens Spotlight Modal */}
        <button
          type="button"
          onClick={() => openSpotlight(product)}
          aria-label={`Open spotlight preview for ${product.name}`}
          data-testid={`spotlight-trigger-${product.slug}`}
          className="relative z-10 block w-full cursor-pointer text-left focus-visible:outline-none"
        >
          <motion.div
            variants={{
              rest: { y: 0, scale: 1 },
              hovered: { y: -8, scale: 1.04 },
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <AssetImage
              src={product.image}
              alt={`${product.name} ${product.size} perfume bottle`}
              title={product.name}
              subtitle={`${product.size} · ${product.collection}`}
              aspectClass="aspect-[4/5]"
            />
          </motion.div>
        </button>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center border border-[#C5A46D]/50 bg-[#FFFDF8]/92 text-[#65432F] backdrop-blur-xs transition-colors duration-150 hover:border-[#65432F] hover:text-[#38271F]"
        >
          <Heart
            className={`h-4 w-4 ${saved ? 'fill-[#C5A46D] text-[#65432F]' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Sale Offer (+ New Year 10% while active) Badge */}
        {product.originalPrice && product.originalPrice > product.price && (
          <span
            data-testid={`sale-badge-${product.slug}`}
            className={`pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1 border border-[#DFC18A]/70 bg-[#2B1D16]/92 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FFF1CC] shadow-sm transition-opacity duration-200 group-hover:opacity-0 ${
              nyActive ? 'ny-badge-shimmer' : ''
            }`}
          >
            <span>{product.saleLabel ?? 'Sale Offer'}</span>
            {nyActive && <span className="text-[#DFC18A]">· -{nyDiscount}%</span>}
          </span>
        )}

        {/* Spotlight Indicator (On hover) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 z-20 inline-flex items-center gap-1 border border-[#C5A46D]/45 bg-[#FFFDF8]/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#65432F] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
        >
          <Eye className="h-3 w-3 text-[#C5A46D]" />
          <span>Spotlight</span>
        </span>

        {/* Slide-Up Crisp Scent Pyramid Strip (Top · Heart · Base) */}
        <motion.div
          aria-hidden="true"
          variants={{
            rest: { opacity: 0, y: 14 },
            hovered: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 border-t border-[#C5A46D]/45 bg-[#2B1D16]/90 px-3 py-2 text-[10px] leading-tight text-[#FFFDF8] backdrop-blur-xs"
        >
          <p className="truncate">
            <span className="font-semibold text-[#C5A46D]">Top:</span> {product.scentNotes.top}{' '}
            <span className="text-[#C5A46D]">·</span>{' '}
            <span className="font-semibold text-[#C5A46D]">Heart:</span> {product.scentNotes.heart}{' '}
            <span className="text-[#C5A46D]">·</span>{' '}
            <span className="font-semibold text-[#C5A46D]">Base:</span> {product.scentNotes.base}
          </p>
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#765B4D]">
            <span>{product.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{product.olfactoryFamily}</span>
            {!product.inStock && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#A33232]">Out of Stock</span>
              </>
            )}
            {product.inStock && product.isSignature && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#65432F]">Signature Edition</span>
              </>
            )}
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#38271F]">
            <Link
              to={`/product/${product.slug}`}
              className="transition-colors hover:text-[#65432F]"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5B4236]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 space-y-3 border-t border-[#C5A46D]/30 pt-4">
          <div className="flex items-end justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              {product.originalPrice && product.originalPrice > product.price && (
                <Price
                  amount={product.originalPrice}
                  className="text-xs text-[#8C7466] line-through"
                />
              )}
              {nyActive && (
                <Price
                  amount={product.price}
                  className="text-xs text-[#65432F]/75 line-through"
                />
              )}
              <Price
                amount={displayPrice}
                className="text-[17px] font-bold text-[#38271F]"
              />
            </div>
            <Link
              to={`/product/${product.slug}`}
              className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap shrink-0"
            >
              Details →
            </Link>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            disabled={!product.inStock}
            onClick={handleAddToCart}
            data-testid={`add-to-cart-${product.slug}`}
            className={`inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              justAdded
                ? 'border border-[#65432F] bg-[#E8D8C3] text-[#38271F]'
                : 'btn-espresso'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#65432F]" aria-hidden="true" />
                <span>Added · View Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                <span>{product.inStock ? 'Add to Cart' : 'Unavailable'}</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
