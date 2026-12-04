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

  return (
    <div
      className={`relative overflow-hidden bg-[#E8D8C3]/45 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out"
          onError={() => setHasError(true)}
        />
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
