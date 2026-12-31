import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  getOfferCountdown,
  isNewYearOfferActive,
  type OfferCountdown,
} from '../utils/storeLogic';

const MAX_TIMEOUT_MS = 2_147_483_647;

/**
 * Lightweight hook returning whether the 1-week New Year 2027 offer is active.
 * Schedules a single timeout for the exact expiration timestamp so product cards
 * never re-render every second while still turning off automatically on expiry.
 */
export function useNewYearOfferStatus(): { active: boolean; discountPercent: number } {
  const { enabled, endsAt, discountPercent } = siteConfig.newYearOffer;
  const [active, setActive] = useState(() => isNewYearOfferActive(enabled, endsAt));

  useEffect(() => {
    const currentlyActive = isNewYearOfferActive(enabled, endsAt);
    setActive(currentlyActive);
    if (!currentlyActive) return;

    const remaining = Date.parse(endsAt) - Date.now();
    if (!Number.isFinite(remaining) || remaining <= 0) {
      setActive(false);
      return;
    }

    const timer = window.setTimeout(
      () => {
        setActive(isNewYearOfferActive(enabled, endsAt));
      },
      Math.min(remaining + 250, MAX_TIMEOUT_MS)
    );
    return () => window.clearTimeout(timer);
  }, [enabled, endsAt]);

  return {
    active,
    discountPercent: active ? discountPercent : 0,
  };
}

/**
 * Per-second live countdown hook for the opening New Year modal.
 */
export function useOfferCountdown(endsAtIso: string, enabled: boolean): OfferCountdown {
  const [countdown, setCountdown] = useState<OfferCountdown>(() =>
    enabled
      ? getOfferCountdown(endsAtIso)
      : { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 }
  );

  useEffect(() => {
    if (!enabled) {
      setCountdown({ expired: true, days: 0, hours: 0, minutes: 0, seconds: 0, totalMs: 0 });
      return;
    }

    const tick = () => setCountdown(getOfferCountdown(endsAtIso));
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [endsAtIso, enabled]);

  return countdown;
}
