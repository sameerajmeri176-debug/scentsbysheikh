import React, { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormValues,
} from '../utils/storeLogic';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [preparedWaUrl, setPreparedWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPreparedWaUrl(null);

    const validation = validateContactForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const message = buildContactWhatsAppMessage({
      brandName: siteConfig.brandName,
      values,
    });
    const url = buildWhatsAppUrl(siteConfig.whatsappNumber, message);
    setPreparedWaUrl(url);
  };

  const directWaUrl = buildWhatsAppUrl(
    siteConfig.whatsappNumber,
    `Assalam-o-Alaikum ${siteConfig.brandName}! I have a question about your fragrances.`
  );

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact SCENT'S BY SHEIKH on WhatsApp, phone, or email. Learn about nationwide Pakistan delivery and payment methods."
      />

      <section className="border-b border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
            Personal Support
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5B4236]">
            Have a question about a fragrance, gift packaging, or delivery to your city in Pakistan? Reach out directly on WhatsApp, by phone, or via email.
          </p>
        </div>
      </section>

      <section className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Contact Form -> Prepares pre-filled WhatsApp message */}
            <div className="lg:col-span-7">
              <div className="border border-[#C5A46D]/45 bg-[#FFFDF8] p-6 sm:p-10">
                <h2 className="font-heading text-2xl font-semibold text-[#38271F] sm:text-3xl">
                  Send Us an Inquiry
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5B4236]">
                  Complete your inquiry below and continue to WhatsApp with your message pre-filled for fast assistance.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium uppercase tracking-wider text-[#65432F]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
                      placeholder="Your full name"
                      className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-4 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#A33232]">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-wider text-[#65432F]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-4 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#A33232]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium uppercase tracking-wider text-[#65432F]"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone || ''}
                        onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                        placeholder="03XX-XXXXXXX"
                        className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-4 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#A33232]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium uppercase tracking-wider text-[#65432F]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={values.subject}
                      onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                      placeholder="Order inquiry, fragrance recommendation, gift request..."
                      className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-4 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#A33232]">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-wider text-[#65432F]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      placeholder="Write your message, city, or perfume names here..."
                      className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-4 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#A33232]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    data-testid="contact-submit-btn"
                    className="btn-espresso inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                  >
                    <Send className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Prepare WhatsApp Inquiry</span>
                  </button>
                </form>

                {preparedWaUrl && (
                  <div
                    role="status"
                    data-testid="contact-confirmation-banner"
                    className="mt-5 border border-[#C5A46D]/60 bg-[#F5EFE5] p-4 text-xs leading-relaxed text-[#38271F]"
                  >
                    <p className="inline-flex items-center gap-1.5 font-semibold text-[#65432F]">
                      <CheckCircle2 className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                      <span>Your WhatsApp inquiry message is ready!</span>
                    </p>
                    <a
                      href={preparedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-espresso mt-3 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                      <span>Send on WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Direct Contact, Delivery & Payment Details */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-[#C5A46D]/45 bg-[#FFFDF8] p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-semibold text-[#38271F]">
                  Direct Channels
                </h2>
                <div className="mt-5 flex flex-col gap-3">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-espresso inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Chat on WhatsApp ({siteConfig.whatsappDisplayNumber})</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.callNumber}`}
                    className="btn-beige-outline inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <Phone className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                    <span>Call Now ({siteConfig.callDisplayNumber})</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.businessEmail}`}
                    className="btn-beige-outline inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                  >
                    <Mail className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                    <span>Email Customer Support</span>
                  </a>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-[#5B4236]">
                  <Mail className="h-4 w-4 text-[#65432F]" aria-hidden="true" />
                  <span>{siteConfig.businessEmail}</span>
                </div>

                <div className="mt-5 border-t border-[#C5A46D]/30 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#65432F]">
                    Follow Our Official Channels
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#38271F]">
                    <a
                      href={siteConfig.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-[#65432F]"
                    >
                      Instagram
                    </a>
                    <a
                      href={siteConfig.socialLinks.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-[#65432F]"
                    >
                      TikTok
                    </a>
                    <a
                      href={siteConfig.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-[#65432F]"
                    >
                      Facebook
                    </a>
                    <a
                      href={siteConfig.socialLinks.whatsappChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors hover:text-[#65432F]"
                    >
                      WhatsApp Channel
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-[#C5A46D]/45 bg-[#FFFDF8] p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-semibold text-[#38271F]">
                  Delivery &amp; Payment Methods
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#5B4236]">
                  Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy}
                </p>

                <div className="mt-5 space-y-4 divide-y divide-[#C5A46D]/25">
                  {siteConfig.paymentMethods.map((pm) => (
                    <div key={pm.id} className="pt-4 first:pt-0">
                      <h3 className="text-sm font-semibold text-[#65432F]">{pm.method}</h3>
                      <p className="mt-1 text-xs text-[#5B4236]">{pm.description}</p>
                      {pm.bankOrProvider && (
                        <p className="mt-1.5 text-xs text-[#38271F]">
                          {pm.bankOrProvider} · {pm.accountTitle} · {pm.accountNumber}
                          {pm.iban ? ` · ${pm.iban}` : ''}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
