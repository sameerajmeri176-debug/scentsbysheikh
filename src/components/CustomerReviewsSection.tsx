import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { APPROVED_REVIEWS } from '../data/reviews';
import { validateReviewForm } from '../utils/storeLogic';

export function CustomerReviewsSection() {
  const [customerName, setCustomerName] = useState('');
  const [productName, setProductName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'customerName' | 'rating' | 'comment', string>>>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNotice(null);

    const validation = validateReviewForm({ customerName, rating, comment, productName });
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const formBody = new URLSearchParams({
        'form-name': 'customer-reviews',
        customerName: customerName.trim(),
        productName: productName.trim(),
        rating: String(rating),
        comment: comment.trim(),
      });

      const isLocalHost =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

      if (!isLocalHost) {
        await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formBody.toString(),
        }).catch(() => undefined);
      }

      setSubmittedNotice(
        'Thank you for submitting your review. For quality assurance, all customer reviews are reviewed before being manually published to the website.'
      );
      setCustomerName('');
      setProductName('');
      setRating(5);
      setComment('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="border-y border-[#D4AF6A]/20 bg-[#101014]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Approved Reviews Display */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
              Client Impressions
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#E8D09B] sm:text-4xl">
              Customer Reviews
            </h2>
            <p className="mt-2 text-sm text-[#B8B4AA]">
              Showing approved impressions shared by customers across Pakistan.
            </p>

            <div className="mt-8 space-y-5">
              {APPROVED_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="border border-[#D4AF6A]/20 bg-[#141418] p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-[#D4AF6A]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${idx < review.rating ? 'fill-[#D4AF6A] text-[#D4AF6A]' : 'text-[#3F3A30]'}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#A8A49B]">{review.dateLabel}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]">
                    “{review.comment}”
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 text-xs text-[#A8A49B]">
                    <span className="font-semibold text-[#D4AF6A]">{review.customerName}</span>
                    {review.city && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{review.city}</span>
                      </>
                    )}
                    {review.productName && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{review.productName}</span>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Review Submission Form (Netlify Forms compatible — never auto-publishes) */}
          <div className="lg:col-span-5">
            <div className="border border-[#D4AF6A]/25 bg-[#141418] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#D4AF6A]">
                Share Your Experience
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B8B4AA]">
                Submit your rating and thoughts below. Reviews are moderated prior to publication.
              </p>

              <form
                name="customer-reviews"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <input type="hidden" name="form-name" value="customer-reviews" />

                <div>
                  <label htmlFor="review-name" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    name="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#E07A7A]">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="review-product" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Perfume Purchased (Optional)
                  </label>
                  <input
                    id="review-product"
                    name="productName"
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="e.g., Sheikh Signature or Royal Ambergris"
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Star Rating
                  </span>
                  <div className="mt-2 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        aria-pressed={rating >= starValue}
                        className="flex h-10 w-10 items-center justify-center border border-[#D4AF6A]/30 bg-[#0A0A0C] transition-colors hover:border-[#D4AF6A]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starValue <= rating ? 'fill-[#D4AF6A] text-[#D4AF6A]' : 'text-[#3F3A30]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs text-[#B8B4AA] tabular-nums">{rating} / 5</span>
                  </div>
                  {errors.rating && <p className="mt-1 text-xs text-[#E07A7A]">{errors.rating}</p>}
                </div>

                <div>
                  <label htmlFor="review-comment" className="block text-xs font-medium uppercase tracking-wider text-[#E8D09B]">
                    Your Review
                  </label>
                  <textarea
                    id="review-comment"
                    name="comment"
                    rows={4}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write about the scent experience, bottle presentation, or delivery..."
                    className="mt-1.5 w-full border border-[#D4AF6A]/30 bg-[#0A0A0C] px-3.5 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#78746B] focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.comment && <p className="mt-1 text-xs text-[#E07A7A]">{errors.comment}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-royal-gold w-full px-6 py-3 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review for Approval'}
                </button>

                {submittedNotice && (
                  <div
                    role="status"
                    className="border border-[#D4AF6A]/45 bg-[#1A1710] p-4 text-xs leading-relaxed text-[#E8D09B]"
                  >
                    {submittedNotice}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
