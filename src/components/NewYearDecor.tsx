import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FIRST_10_ALT_PROMO_CODE, FIRST_10_PROMO_CODE } from '../data/products';
import { useNewYearOfferStatus, useOfferCountdown } from '../hooks/useNewYearOffer';

interface SparkleParticle {
  id: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  kind: 'star' | 'dot' | 'diamond';
}

const PARTICLES: readonly SparkleParticle[] = [
  { id: 'p1', left: '4%', size: 8, duration: '15s', delay: '-2s', sway: '16px', opacity: 0.58, kind: 'star' },
  { id: 'p2', left: '11%', size: 4, duration: '18s', delay: '-9s', sway: '-14px', opacity: 0.48, kind: 'dot' },
  { id: 'p3', left: '18%', size: 10, duration: '20s', delay: '-5s', sway: '22px', opacity: 0.42, kind: 'diamond' },
  { id: 'p4', left: '26%', size: 6, duration: '16s', delay: '-11s', sway: '-12px', opacity: 0.55, kind: 'star' },
  { id: 'p5', left: '34%', size: 4, duration: '22s', delay: '-3s', sway: '14px', opacity: 0.42, kind: 'dot' },
  { id: 'p6', left: '43%', size: 9, duration: '17s', delay: '-7s', sway: '-20px', opacity: 0.5, kind: 'star' },
  { id: 'p7', left: '52%', size: 5, duration: '19s', delay: '-14s', sway: '18px', opacity: 0.44, kind: 'diamond' },
  { id: 'p8', left: '61%', size: 8, duration: '16s', delay: '-4s', sway: '-16px', opacity: 0.55, kind: 'star' },
  { id: 'p9', left: '69%', size: 4, duration: '21s', delay: '-12s', sway: '12px', opacity: 0.45, kind: 'dot' },
  { id: 'p10', left: '77%', size: 9, duration: '17s', delay: '-6s', sway: '-18px', opacity: 0.5, kind: 'diamond' },
  { id: 'p11', left: '84%', size: 7, duration: '15s', delay: '-10s', sway: '14px', opacity: 0.58, kind: 'star' },
  { id: 'p12', left: '91%', size: 4, duration: '19s', delay: '-1s', sway: '-12px', opacity: 0.46, kind: 'dot' },
  { id: 'p13', left: '96%', size: 8, duration: '23s', delay: '-8s', sway: '-16px', opacity: 0.42, kind: 'star' },
  { id: 'p14', left: '22%', size: 5, duration: '17s', delay: '-15s', sway: '10px', opacity: 0.48, kind: 'dot' },
  { id: 'p15', left: '57%', size: 6, duration: '21s', delay: '-1s', sway: '-14px', opacity: 0.46, kind: 'star' },
  { id: 'p16', left: '73%', size: 5, duration: '18s', delay: '-13s', sway: '16px', opacity: 0.48, kind: 'dot' },
];

export function NewYearDecor() {
  const { active } = useNewYearOfferStatus();
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="new-year-decor"
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden"
    >
      {PARTICLES.map((p) => {
        const style = {
          left: p.left,
          top: '-12px',
          width: `${p.size}px`,
          height: `${p.size}px`,
          animationDuration: p.duration,
          animationDelay: p.delay,
          '--ny-sway': p.sway,
          '--ny-opacity': String(p.opacity),
        } as CSSProperties;

        if (p.kind === 'star') {
          return (
            <svg
              key={p.id}
              viewBox="0 0 24 24"
              style={style}
              className="ny-drift-particle absolute text-[#DFC18A] drop-shadow-[0_0_4px_rgba(197,164,109,0.5)]"
              fill="currentColor"
            >
              <path d="M12 1.5l2.3 7.6 7.7 2.4-7.7 2.4L12 21.5l-2.3-7.6L2 11.5l7.7-2.4z" />
            </svg>
          );
        }

        if (p.kind === 'diamond') {
          return (
            <span
              key={p.id}
              style={style}
              className="ny-drift-particle absolute rotate-45 rounded-[1px] bg-gradient-to-br from-[#FFF1CC] via-[#C5A46D] to-[#9E7840] shadow-[0_0_6px_rgba(197,164,109,0.45)]"
            />
          );
        }

        return (
          <span
            key={p.id}
            style={style}
            className="ny-drift-particle absolute rounded-full bg-[#DFC18A] shadow-[0_0_6px_rgba(223,193,138,0.55)]"
          />
        );
      })}
    </div>
  );
}

/**
 * Slim champagne-gold New Year 2027 fairy-light garland with delicate hanging
 * droplets positioned neatly below the sticky navbar.
 */
export function NewYearGarland() {
  const { active } = useNewYearOfferStatus();
  if (!active) return null;

  const nodes = [75, 225, 375, 525, 675, 825, 975, 1125];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 30"
        preserveAspectRatio="none"
        className="block h-5 w-full opacity-95 sm:h-6"
        fill="none"
      >
        <path
          d="M0 1 Q75 16 150 1 Q225 16 300 1 Q375 16 450 1 Q525 16 600 1 Q675 16 750 1 Q825 16 900 1 Q975 16 1050 1 Q1125 16 1200 1"
          stroke="url(#nyGarlandStroke)"
          strokeWidth="1.2"
        />
        {nodes.map((cx, idx) => {
          const dropLen = idx % 2 === 0 ? 11 : 7;
          return (
            <g
              key={cx}
              transform={`translate(${cx}, 8.5)`}
              className="ny-sway-drop"
              style={{
                animationDuration: `${4.2 + (idx % 3) * 0.7}s`,
                animationDelay: `${idx * 0.35}s`,
              }}
            >
              {/* Soft warm halo */}
              <circle
                r={idx % 2 === 0 ? '4.8' : '3.6'}
                fill="#DFC18A"
                fillOpacity="0.16"
                className="ny-twinkle-star"
                style={{
                  animationDuration: `${2.6 + (idx % 3) * 0.55}s`,
                  animationDelay: `${idx * 0.25}s`,
                  transformOrigin: 'center',
                }}
              />
              {/* Top warm bulb */}
              <circle
                r={idx % 2 === 0 ? '2.1' : '1.7'}
                fill={idx % 2 === 0 ? '#FFF1CC' : '#DFC18A'}
                className="ny-twinkle-star"
                style={{
                  animationDuration: `${2.2 + (idx % 3) * 0.55}s`,
                  animationDelay: `${idx * 0.2}s`,
                  transformOrigin: 'center',
                }}
              />
              {/* Delicate hanging thread + tiny star/pearl */}
              <line
                x1="0"
                y1="2"
                x2="0"
                y2={dropLen}
                stroke="#DFC18A"
                strokeOpacity="0.45"
                strokeWidth="0.7"
              />
              {idx % 2 === 0 ? (
                <path
                  d={`M0 ${dropLen} l1.2 2.4 2.4 1.1 -2.4 1.1 -1.2 2.4 -1.2 -2.4 -2.4 -1.1 2.4 -1.1 z`}
                  fill="#FFF1CC"
                  fillOpacity="0.88"
                />
              ) : (
                <circle
                  cx="0"
                  cy={dropLen + 2}
                  r="1.7"
                  fill="#DFC18A"
                  fillOpacity="0.85"
                />
              )}
            </g>
          );
        })}
        <defs>
          <linearGradient id="nyGarlandStroke" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8C6735" stopOpacity="0.22" />
            <stop offset="0.25" stopColor="#DFC18A" stopOpacity="0.82" />
            <stop offset="0.5" stopColor="#FFF1CC" stopOpacity="0.95" />
            <stop offset="0.75" stopColor="#DFC18A" stopOpacity="0.82" />
            <stop offset="1" stopColor="#8C6735" stopOpacity="0.22" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/**
 * Whisper-soft luxury corner flourishes and slow champagne-gold starbursts
 * for the HomePage hero banner. Auto-hides when the 1-week offer expires.
 */
export function NewYearHeroOrnaments() {
  const { active } = useNewYearOfferStatus();
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="new-year-hero-ornaments"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      {/* Subtle champagne-gold corner hairline frames */}
      <span className="absolute left-3 top-3 h-7 w-7 border-l border-t border-[#DFC18A]/45 sm:left-5 sm:top-5 sm:h-10 sm:w-10" />
      <span className="absolute bottom-3 left-3 h-7 w-7 border-b border-l border-[#DFC18A]/35 sm:bottom-5 sm:left-5 sm:h-10 sm:w-10" />

      {/* Slow radial golden burst — top-left edge */}
      <svg
        viewBox="0 0 120 120"
        className="ny-soft-burst absolute -left-8 top-4 h-28 w-28 text-[#DFC18A]/55 sm:h-36 sm:w-36"
        style={{ animationDuration: '6.8s' }}
        fill="none"
      >
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 60 + Math.cos(angle) * 14;
          const y1 = 60 + Math.sin(angle) * 14;
          const x2 = 60 + Math.cos(angle) * (i % 2 === 0 ? 48 : 34);
          const y2 = 60 + Math.sin(angle) * (i % 2 === 0 ? 48 : 34);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth={i % 2 === 0 ? '1.2' : '0.8'}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="60" cy="60" r="2.2" fill="#FFF1CC" />
      </svg>

      {/* Secondary staggered burst — bottom-center-left */}
      <svg
        viewBox="0 0 120 120"
        className="ny-soft-burst absolute bottom-2 left-[42%] hidden h-24 w-24 text-[#FFF1CC]/45 lg:block"
        style={{ animationDuration: '7.6s', animationDelay: '-3.1s' }}
        fill="none"
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180;
          const x1 = 60 + Math.cos(angle) * 12;
          const y1 = 60 + Math.sin(angle) * 12;
          const x2 = 60 + Math.cos(angle) * (i % 2 === 0 ? 42 : 28);
          const y2 = 60 + Math.sin(angle) * (i % 2 === 0 ? 42 : 28);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="60" cy="60" r="2" fill="#DFC18A" />
      </svg>
    </div>
  );
}

/**
 * Refined dark-espresso & champagne-gold live countdown ribbon seated directly
 * under the Hero banner. Automatically disappears after the 1-week offer ends.
 */
export function NewYearCountdownRibbon() {
  const { active } = useNewYearOfferStatus();
  const countdown = useOfferCountdown(siteConfig.newYearOffer.endsAt, active);
  if (!active || countdown.expired) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      data-testid="new-year-countdown-ribbon"
      className="ny-badge-shimmer relative border-b border-[#C5A46D]/45 bg-[#231712] text-[#FFF1CC]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-2.5 text-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#DFC18A]" aria-hidden="true" />
          <span className="text-[#DFC18A]">New Year {siteConfig.newYearOffer.year}</span>
          <span className="text-[#C5A46D]/50" aria-hidden="true">·</span>
          <span className="text-[#E8D8C3]">
            Codes:{' '}
            <strong className="font-semibold text-[#FFF1CC]">{FIRST_10_PROMO_CODE}</strong>
            {' / '}
            <strong className="font-semibold text-[#FFF1CC]">{FIRST_10_ALT_PROMO_CODE}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <span
            data-testid="ribbon-countdown-value"
            className="tabular-nums text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFC18A]"
          >
            Ends in {pad(countdown.days)}d : {pad(countdown.hours)}h : {pad(countdown.minutes)}m : {pad(countdown.seconds)}s
          </span>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#FFF1CC] transition-colors hover:text-[#DFC18A]"
          >
            <span>Shop Sale</span>
            <ArrowRight className="h-3 w-3 text-[#DFC18A]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
