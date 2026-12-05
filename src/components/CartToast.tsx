import { Check, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CartToast() {
  const { cartToastMessage, dismissCartToast, openCart } = useStore();

  if (!cartToastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="cart-toast"
      className="fixed bottom-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 border border-[#C5A46D] bg-[#38271F] px-4 py-3 text-[#FFFDF8] shadow-xl sm:bottom-6"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#65432F] text-[#C5A46D]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <p className="truncate text-xs font-medium tracking-wide text-[#FFFDF8]">
          {cartToastMessage}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => {
            dismissCartToast();
            openCart();
          }}
          className="inline-flex items-center gap-1 border border-[#C5A46D]/70 bg-[#65432F] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FFFDF8] transition-colors hover:bg-[#C5A46D] hover:text-[#2B1D16]"
        >
          <ShoppingBag className="h-3 w-3" aria-hidden="true" />
          <span>Bag</span>
        </button>
        <button
          type="button"
          onClick={dismissCartToast}
          aria-label="Dismiss notification"
          className="p-1 text-[#E8D8C3] hover:text-[#FFFDF8]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
