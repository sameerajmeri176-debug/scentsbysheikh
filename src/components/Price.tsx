import { Fragment } from 'react';
import { formatPKR } from '../utils/storeLogic';

interface PriceProps {
  amount: number;
  className?: string;
}

/**
 * Renders formatted PKR prices ("Rs. 1,799", "Rs. 1,999") in Noto Sans Mayan Numerals.
 */
export function Price({ amount, className = '' }: PriceProps) {
  return <span className={`font-price ${className}`.trim()}>{formatPKR(amount)}</span>;
}

/**
 * Wraps inline price strings (e.g. "Rs. 1,799", "Rs. 1,999", or "Rs.") inside prose copy
 * with Noto Sans Mayan Numerals so both "Rs." and numerals match consistently.
 */
export function RichPriceText({ text }: { text: string }) {
  const parts = text.split(/(Rs\.(?:\s?[\d,]+)?)/g);

  return (
    <>
      {parts.map((part, idx) =>
        /^Rs\.(?:\s?[\d,]+)?$/.test(part) ? (
          <span key={idx} className="font-price">
            {part}
          </span>
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        )
      )}
    </>
  );
}
