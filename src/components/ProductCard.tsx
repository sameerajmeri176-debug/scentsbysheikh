import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/storeLogic';
import { AssetImage } from './AssetImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col border border-[#C5A46D]/40 bg-[#FFFDF8] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#65432F] hover:shadow-[0_14px_34px_-14px_rgba(101,67,47,0.22)]">
      <div className="relative border-b border-[#C5A46D]/30">
        <Link
          to={`/product/${product.slug}`}
          className="block focus-visible:outline-none"
          aria-label={`View ${product.name}`}
        >
          <AssetImage
            src={product.image}
            alt={`${product.name} ${product.size} perfume bottle`}
            title={product.name}
            subtitle={`${product.size} · ${product.collection}`}
            aspectClass="aspect-[4/5]"
            className="group-hover:[&_img]:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center border border-[#C5A46D]/50 bg-[#FFFDF8]/90 text-[#65432F] backdrop-blur-xs transition-colors duration-150 hover:border-[#65432F] hover:text-[#38271F]"
        >
          <Heart
            className={`h-4 w-4 ${saved ? 'fill-[#C5A46D] text-[#65432F]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#765B4D]">
            <span>{product.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{product.size}</span>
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

        <div className="mt-5 flex items-center justify-between border-t border-[#C5A46D]/30 pt-4">
          <span className="tabular-nums text-[15px] font-semibold text-[#38271F]">
            {formatPKR(product.price)}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F] whitespace-nowrap shrink-0"
          >
            View Scent →
          </Link>
        </div>
      </div>
    </article>
  );
}
