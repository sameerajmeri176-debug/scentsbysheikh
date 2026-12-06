import { siteConfig } from '../config/siteConfig';

export function TrustStrip() {
  return (
    <section
      aria-label="Brand assurances"
      className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.trustBadges.map((badge, index) => (
            <div
              key={badge.id}
              className="flex flex-col border-b border-[#C5A46D]/30 pb-4 last:border-b-0 sm:border-b-0 sm:pb-0"
            >
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#65432F] tabular-nums">
                0{index + 1}
              </span>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#38271F]">
                {badge.label}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5B4236]">
                {badge.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
