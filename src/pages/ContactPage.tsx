import React, { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  buildWhatsAppContactUrl,
  buildWhatsAppInquiryUrl,
  validateContactForm,
  type ContactFormValues,
} from '../utils/storeLogic';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const directWhatsAppUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I would like to get in touch regarding an order or inquiry."
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setPreparedWhatsAppUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppContactUrl(siteConfig.whatsappNumber, values);
    setPreparedWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact SCENT'S BY SHEIKH via WhatsApp, phone, or our inquiry form. Learn about nationwide Pakistan delivery and payment methods."
      />

      <section className="border-b border-[#D4AF6A]/20 bg-[#101014]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
            Personal Support
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#E8D09B] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C8C3B8]">
            Have a question about a fragrance, gift packaging, or delivery to your city in Pakistan? Reach out directly via WhatsApp, phone, or use the inquiry form below.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Form (Opens WhatsApp with pre-filled details) */}
          <div className="lg:col-span-7">
            <div className="border border-[#D4AF6A]/25 bg-[#121215] p-6 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-[#D4AF6A] sm:text-3xl">
                Send an Inquiry via WhatsApp
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B8B4AA]">
                Submitting this form validates your details and opens WhatsApp with your inquiry pre-filled so you can review and press Send directly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
                    placeholder="Your full name"
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#E07A7A]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#E07A7A]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                    placeholder="Order inquiry, fragrance recommendation, gift request..."
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-[#E07A7A]">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder="Write your message, city, or perfume names here..."
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#E07A7A]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-royal-gold inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Submit &amp; Open WhatsApp</span>
                </button>
              </form>

              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-5 border border-[#D4AF6A]/45 bg-[#1A1710] p-4 text-xs leading-relaxed text-[#F5F2EB]"
                >
                  <p className="font-semibold text-[#D4AF6A]">
                    Your inquiry message is ready in WhatsApp.
                  </p>
                  <p className="mt-1 text-[#C8C3B8]">
                    Please review the pre-filled message in WhatsApp and press Send. If WhatsApp did not open automatically, click below:
                  </p>
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#E8D09B] underline underline-offset-4 hover:text-white"
                  >
                    Open Pre-Filled WhatsApp Message →
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Direct Contact, Delivery & Payment Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-[#D4AF6A]/25 bg-[#121215] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#D4AF6A]">
                Direct Channels
              </h2>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal-gold inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Contact ({siteConfig.whatsappDisplayNumber})</span>
                </a>
                <a
                  href={`tel:${siteConfig.callNumber}`}
                  className="btn-royal-outline inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                >
                  <Phone className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Call Now ({siteConfig.callDisplayNumber})</span>
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#B8B4AA]">
                <Mail className="h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
                <span>{siteConfig.businessEmail}</span>
              </div>
            </div>

            <div className="border border-[#D4AF6A]/25 bg-[#121215] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#D4AF6A]">
                Delivery &amp; Payment Methods
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B8B4AA]">
                Expected delivery: {siteConfig.deliveryInfo.estimatedTime}. {siteConfig.deliveryInfo.chargesPolicy}
              </p>

              <div className="mt-5 space-y-4 divide-y divide-[#D4AF6A]/15">
                {siteConfig.paymentMethods.map((pm) => (
                  <div key={pm.id} className="pt-4 first:pt-0">
                    <h3 className="text-sm font-semibold text-[#E8D09B]">{pm.method}</h3>
                    <p className="mt-1 text-xs text-[#B8B4AA]">{pm.description}</p>
                    {pm.bankOrProvider && (
                      <p className="mt-1.5 text-xs text-[#F5F2EB]">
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
      </section>
    </>
  );
}
