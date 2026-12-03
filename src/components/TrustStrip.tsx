import { siteConfig } from '../config/siteConfig';

export function TrustStrip() {
  return (
    <section
      aria-label="Brand assurances"
      className="border-y border-[#D4AF6A]/20 bg-[#101014]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.trustBadges.map((badge, index) => (
            <div
              key={badge.id}
              className="flex flex-col border-b border-[#D4AF6A]/15 pb-4 last:border-b-0 sm:border-b-0 sm:pb-0"
            >
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#D4AF6A] tabular-nums">
                0{index + 1}
              </span>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#E8D09B]">
                {badge.label}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-[#B8B4AA]">
                {badge.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
