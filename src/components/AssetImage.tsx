import { useState } from 'react';

interface AssetImageProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  variant?: 'product' | 'banner' | 'logo' | 'gallery';
}

/**
 * Renders original brand imagery (product photos, logo, banners) without distortion.
 * When a user-supplied asset has not yet been placed in `public/images/...`,
 * falls back cleanly to a matte black & champagne gold editorial frame instead of
 * showing a broken image icon or inventing fake bottle photographs.
 */
export function AssetImage({
  src,
  alt,
  title,
  subtitle,
  className = '',
  aspectClass = 'aspect-[4/5]',
  priority = false,
  variant = 'product',
}: AssetImageProps) {
  const [hasError, setHasError] = useState(false);

  if (variant === 'logo') {
    if (hasError) {
      return null;
    }
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  const isFramedProduct = variant === 'product';
  const isGallery = variant === 'gallery';

  return (
    <div
      className={`relative overflow-hidden ${
        isFramedProduct
          ? 'bg-gradient-to-b from-[#F3E9DA] via-[#ECE0CE] to-[#E4D2B9] p-2.5 sm:p-3'
          : 'bg-[#2B1D16]'
      } ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <div
          className={`relative h-full w-full overflow-hidden ${
            isFramedProduct ? 'border border-[#C5A46D]/45 bg-[#2B1D16] shadow-[inset_0_0_0_1px_rgba(255,253,248,0.18)]' : ''
          }`}
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out ${
              isFramedProduct || isGallery
                ? 'sepia-[0.09] saturate-[0.92] contrast-[1.04] brightness-[0.98]'
                : 'sepia-[0.06] saturate-[0.95] contrast-[1.03]'
            }`}
            onError={() => setHasError(true)}
          />
          {/* Subtle warm champagne glaze + perimeter espresso vignette so outdoor backgrounds blend seamlessly into the beige-brown house aesthetic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#65432F]/[0.05] mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isFramedProduct || isGallery
                ? 'bg-[radial-gradient(ellipse_at_50%_46%,transparent_44%,rgba(56,39,31,0.22)_78%,rgba(43,29,22,0.50)_100%)]'
                : 'bg-[radial-gradient(ellipse_at_50%_48%,transparent_46%,rgba(43,29,22,0.44)_100%)]'
            }`}
          />
        </div>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#FFFDF8_0%,#F5EFE5_58%,#E8D8C3_100%)] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          {/* Minimalist editorial flacon line mark (not a replacement photo) */}
          <svg
            viewBox="0 0 64 80"
            className="mb-3 h-12 w-10 text-[#65432F]/75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            <rect x="24" y="8" width="16" height="10" rx="1.5" />
            <path d="M27 18v5h10v-5" />
            <rect x="14" y="23" width="36" height="47" rx="3" />
            <rect x="20" y="34" width="24" height="22" rx="1" stroke="#C5A46D" strokeOpacity="0.85" />
          </svg>
          {title && (
            <p className="font-serif text-lg font-medium leading-snug text-[#38271F]">
              {title}
            </p>
          )}
          <p className="mt-1 text-[11px] tracking-[0.14em] uppercase text-[#65432F]">
            {subtitle || (variant === 'banner' ? 'Original Campaign Visual' : '50 ML · Original Bottle Photo')}
          </p>
        </div>
      )}
    </div>
  );
}
