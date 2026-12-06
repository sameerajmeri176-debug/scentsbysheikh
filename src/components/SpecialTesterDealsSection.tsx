import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Sparkles, Tag } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  REGULAR_PRODUCTS,
  SHEIKH_SIGNATURE,
  SIGNATURE_PACK_4_PRICE,
  SIGNATURE_TESTER_PRICE,
  TESTER_PACK_3_PRICE,
  TESTER_PRICE,
} from '../data/products';
import { buildWhatsAppBundleOrderUrl } from '../utils/storeLogic';
import { AssetImage } from './AssetImage';
import { Price } from './Price';

export function SpecialTesterDealsSection() {
  const bestDefaults = useMemo(
    () => REGULAR_PRODUCTS.filter((p) => p.bestSeller).slice(0, 3),
    []
  );

  const [packNames, setPackNames] = useState<[string, string, string]>([
    bestDefaults[0]?.name || 'Ameer Ul Oud',
    bestDefaults[1]?.name || 'Jasmine des Anges',
    bestDefaults[2]?.name || 'Hawas Ice',
  ]);

  const packOf3RegularTotal = TESTER_PRICE * 3;
  const packOf3Savings = packOf3RegularTotal - TESTER_PACK_3_PRICE;

  const signaturePack4RegularTotal = SIGNATURE_TESTER_PRICE * 4;
  const signaturePack4Savings = signaturePack4RegularTotal - SIGNATURE_PACK_4_PRICE;

  const packOf3WhatsappUrl = buildWhatsAppBundleOrderUrl(siteConfig.whatsappNumber, {
    dealTitle: 'Special Discount — 10 ML Tester Pack of 3',
    bundlePrice: TESTER_PACK_3_PRICE,
    regularPriceTotal: packOf3RegularTotal,
    selectedNames: packNames,
  });

  const signaturePack4WhatsappUrl = buildWhatsAppBundleOrderUrl(siteConfig.whatsappNumber, {
    dealTitle: 'Special Discount — Sheikh Signature Pack of 4 (10 ML)',
    bundlePrice: SIGNATURE_PACK_4_PRICE,
    regularPriceTotal: signaturePack4RegularTotal,
    selectedNames: ['4 × Sheikh Signature (10 ML Tester)'],
  });

  return (
    <section
      id="tester-packs"
      data-testid="tester-packs-section"
      className="border-y border-[#C5A46D]/40 bg-[#E8D8C3]/90 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#C5A46D]/40 pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#65432F]">
              <Tag className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
              <span>Special Discount Deals · 10 ML Tester Packs</span>
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              Tester Bundle Offers
            </h2>
          </div>
          <p className="text-xs text-[#5B4236]">
            Curated multi-pack savings on 10 ML pocket sprays across Pakistan.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Deal 1: Pack of 3 Regular 10 ML Testers for Rs. 1,000 */}
          <article
            data-testid="deal-card-pack-3"
            className="flex flex-col justify-between border border-[#C5A46D]/60 bg-[#FFFDF8] p-6 shadow-[0_12px_28px_-16px_rgba(56,39,31,0.18)] sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 border border-[#C5A46D] bg-[#F5EFE5] px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#65432F]">
                  <Sparkles className="h-3 w-3 text-[#C5A46D]" aria-hidden="true" />
                  <span>Special Discount</span>
                </span>
                <span className="text-xs font-semibold text-[#65432F]">
                  Save <Price amount={packOf3Savings} />
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#38271F] sm:text-3xl">
                10 ML Tester Pack of 3
              </h3>
              <div className="mt-2 flex items-baseline gap-3">
                <Price
                  amount={TESTER_PACK_3_PRICE}
                  className="text-3xl font-semibold text-[#65432F]"
                />
                <span className="text-sm text-[#765B4D] line-through">
                  <Price amount={packOf3RegularTotal} />
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                Choose any 3 fragrances from our 47 signature scents in 10 ML travel testers for a flat Rs. 1,000.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[0, 1, 2].map((slotIdx) => (
                  <label key={slotIdx} className="block">
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[#765B4D]">
                      Tester #{slotIdx + 1}
                    </span>
                    <select
                      aria-label={`Select tester scent ${slotIdx + 1} for pack of 3`}
                      value={packNames[slotIdx]}
                      onChange={(e) => {
                        const updated: [string, string, string] = [...packNames] as [
                          string,
                          string,
                          string,
                        ];
                        updated[slotIdx] = e.target.value;
                        setPackNames(updated);
                      }}
                      className="w-full border border-[#C5A46D]/50 bg-[#F5EFE5] px-2.5 py-2 text-xs text-[#38271F] focus:border-[#65432F] focus:outline-none"
                    >
                      {REGULAR_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#C5A46D]/30 pt-5">
              <a
                href={packOf3WhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="claim-pack-3-btn"
                className="btn-espresso inline-flex flex-1 items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Order Pack of 3 · <Price amount={TESTER_PACK_3_PRICE} /></span>
              </a>
            </div>
          </article>

          {/* Deal 2: Sheikh Signature Pack of 4 (10 ML) for Rs. 1,500 */}
          <article
            id="signature-pack"
            data-testid="deal-card-sig-4"
            className="grid grid-cols-1 border border-[#C5A46D]/60 bg-gradient-to-br from-[#2B1D16] via-[#38271F] to-[#4F3527] text-[#FFFDF8] shadow-[0_14px_34px_-16px_rgba(43,29,22,0.4)] sm:grid-cols-12"
          >
            <div className="border-b border-[#C5A46D]/30 sm:col-span-5 sm:border-b-0 sm:border-r">
              <AssetImage
                src={SHEIKH_SIGNATURE.image}
                alt="Sheikh Signature Pack of 4 Exclusive Deal"
                title="Sheikh Signature"
                subtitle="Pack of 4 · 10 ML"
                aspectClass="aspect-[4/3] sm:h-full sm:aspect-auto"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 border border-[#C5A46D]/70 bg-[#2B1D16]/70 px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#C5A46D]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>Signature Deal</span>
                  </span>
                  <span className="text-xs font-semibold text-[#C5A46D]">
                    Save <Price amount={signaturePack4Savings} />
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FFFDF8]">
                  Sheikh Signature Pack of 4
                </h3>
                <div className="mt-2 flex items-baseline gap-3">
                  <Price
                    amount={SIGNATURE_PACK_4_PRICE}
                    className="text-3xl font-semibold text-[#C5A46D]"
                  />
                  <span className="text-sm text-[#E8D8C3]/75 line-through">
                    <Price amount={signaturePack4RegularTotal} />
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#E8D8C3]">
                  4 × 10 ML Testers of our flagship Sheikh Signature (long lasting oud &amp; amber depth) for Rs. 1,500—ideal for travel or gifting.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#C5A46D]/30 pt-5">
                <a
                  href={signaturePack4WhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="claim-sig-4-btn"
                  className="btn-hero-gold inline-flex flex-1 items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order Pack of 4 · <Price amount={SIGNATURE_PACK_4_PRICE} /></span>
                </a>
                <Link
                  to={`/product/${SHEIKH_SIGNATURE.slug}`}
                  className="btn-hero-outline inline-flex items-center justify-center px-4 py-3 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
                >
                  Details
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
