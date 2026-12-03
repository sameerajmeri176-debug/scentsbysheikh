import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppInquiryUrl } from '../utils/storeLogic';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I would like assistance with choosing or ordering a fragrance."
  );

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/45 bg-[#121215] text-[#D4AF6A] shadow-lg transition-colors hover:border-[#D4AF6A] hover:text-[#E8D09B]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SCENT'S BY SHEIKH on WhatsApp"
        className="btn-royal-gold flex h-12 items-center gap-2 border border-[#E8D09B]/40 px-4 text-xs font-semibold tracking-wide shadow-[0_12px_28px_-6px_rgba(0,0,0,0.85)]"
      >
        <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
        <span className="hidden whitespace-nowrap sm:inline">WhatsApp Order</span>
      </a>
    </div>
  );
}
