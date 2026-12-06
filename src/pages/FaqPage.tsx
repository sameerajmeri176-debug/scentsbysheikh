import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FAQ_ITEMS } from '../data/faq';
import { buildWhatsAppInquiryUrl } from '../utils/storeLogic';
import { RichPriceText } from '../components/Price';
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

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Client Guidance
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5B4236]">
            Everything you need to know about ordering from {siteConfig.brandName}, bottle sizes, delivery timelines, and gift presentation.
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="divide-y divide-[#C5A46D]/30 border-y border-[#C5A46D]/30">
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
                  <span className="font-serif text-xl font-semibold text-[#38271F] sm:text-2xl">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#65432F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-6 pr-8 text-sm leading-relaxed text-[#5B4236]">
                    <RichPriceText text={item.answer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 border border-[#C5A46D]/45 bg-[#FFFDF8] p-8 text-center">
          <h2 className="font-heading text-2xl font-semibold text-[#38271F]">
            Still have a question?
          </h2>
          <p className="mt-2 text-sm text-[#5B4236]">
            Message our team directly on WhatsApp for prompt personal assistance.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-espresso mt-5 inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
        </div>
      </section>
    </>
  );
}
