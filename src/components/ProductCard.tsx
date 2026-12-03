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
    <article className="group flex flex-col border border-[#D4AF6A]/20 bg-[#121215] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#D4AF6A]/65 hover:shadow-[0_14px_34px_-14px_rgba(212,175,106,0.28)]">
      <div className="relative border-b border-[#D4AF6A]/15">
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
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center border border-[#D4AF6A]/35 bg-[#0A0A0C]/85 text-[#D4AF6A] backdrop-blur-xs transition-colors duration-150 hover:border-[#D4AF6A] hover:text-[#E8D09B]"
        >
          <Heart
            className={`h-4 w-4 ${saved ? 'fill-[#D4AF6A] text-[#D4AF6A]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A8A49B]">
            <span>{product.collection}</span>
            <span aria-hidden="true">·</span>
            <span>{product.size}</span>
            {!product.inStock && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#E07A7A]">Out of Stock</span>
              </>
            )}
            {product.inStock && product.isSignature && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#D4AF6A]">Signature Edition</span>
              </>
            )}
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#D4AF6A]">
            <Link
              to={`/product/${product.slug}`}
              className="transition-colors hover:text-[#E8D09B]"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#C8C3B8]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#D4AF6A]/15 pt-4">
          <span className="tabular-nums text-[15px] font-semibold text-[#F5F2EB]">
            {formatPKR(product.price)}
          </span>
          <Link
            to={`/product/${product.slug}`}
            className="text-xs font-medium tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            View Scent →
          </Link>
        </div>
      </div>
    </article>
  );
}
