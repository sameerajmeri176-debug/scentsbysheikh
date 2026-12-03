import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FAQ_ITEMS } from '../data/faq';
import { buildWhatsAppInquiryUrl } from '../utils/storeLogic';
import { SeoHead } from '../components/SeoHead';

export function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const whatsappUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I have a question that isn't covered in the FAQ."
  );

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description="Answers to common questions about ordering on WhatsApp, 5–6 working days delivery in Pakistan, COD/Bank/Easypaisa/JazzCash payments, and gift packaging."
      />

      <section className="border-b border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
            Client Guidance
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#E8D09B] sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#C8C3B8]">
            Everything you need to know about ordering from {siteConfig.brandName}, bottle sizes, delivery timelines, and gift presentation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="divide-y divide-[#D4AF6A]/20 border-y border-[#D4AF6A]/20">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-serif text-xl font-semibold text-[#E8D09B] sm:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#D4AF6A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-sm leading-relaxed text-[#C8C3B8]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 border border-[#D4AF6A]/25 bg-[#121215] p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#D4AF6A]">
            Still have a question?
          </h2>
          <p className="mt-2 text-sm text-[#B8B4AA]">
            Message our team directly on WhatsApp for prompt personal assistance.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-gold mt-5 inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </section>
    </>
  );
}
