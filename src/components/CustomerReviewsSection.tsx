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
    <section id="reviews" className="border-y border-[#C5A46D]/35 bg-[#E8D8C3]/90 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Approved Reviews Display */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
              Client Impressions
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[#38271F] sm:text-4xl">
              Customer Reviews
            </h2>
            <p className="mt-2 text-sm text-[#5B4236]">
              Showing approved impressions shared by customers across Pakistan.
            </p>

            <div className="mt-8 space-y-5">
              {APPROVED_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="border border-[#C5A46D]/35 bg-[#FFFDF8] p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1 text-[#C5A46D]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${idx < review.rating ? 'fill-[#C5A46D] text-[#C5A46D]' : 'text-[#D5C5AE]'}`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#765B4D]">{review.dateLabel}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#38271F]">
                    “{review.comment}”
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-2 text-xs text-[#765B4D]">
                    <span className="font-semibold text-[#65432F]">{review.customerName}</span>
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
            <div className="border border-[#C5A46D]/45 bg-[#FFFDF8] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#38271F]">
                Share Your Experience
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5B4236]">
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
                  <label htmlFor="review-name" className="block text-xs font-medium uppercase tracking-wider text-[#65432F]">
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
                    className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-3.5 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-[#A33232]">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="review-product" className="block text-xs font-medium uppercase tracking-wider text-[#65432F]">
                    Perfume Purchased (Optional)
                  </label>
                  <input
                    id="review-product"
                    name="productName"
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="e.g., Sheikh Signature or Ameer Ul Oud"
                    className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-3.5 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#65432F]">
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
                        className="flex h-10 w-10 items-center justify-center border border-[#C5A46D]/45 bg-[#F5EFE5] transition-colors hover:border-[#65432F]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            starValue <= rating ? 'fill-[#C5A46D] text-[#C5A46D]' : 'text-[#D5C5AE]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs text-[#5B4236] tabular-nums">{rating} / 5</span>
                  </div>
                  {errors.rating && <p className="mt-1 text-xs text-[#A33232]">{errors.rating}</p>}
                </div>

                <div>
                  <label htmlFor="review-comment" className="block text-xs font-medium uppercase tracking-wider text-[#65432F]">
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
                    className="mt-1.5 w-full border border-[#C5A46D]/45 bg-[#F5EFE5] px-3.5 py-2.5 text-base text-[#38271F] placeholder:text-[#765B4D] focus:border-[#65432F] focus:outline-none sm:text-sm"
                  />
                  {errors.comment && <p className="mt-1 text-xs text-[#A33232]">{errors.comment}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-espresso w-full px-6 py-3 text-xs font-semibold tracking-wider uppercase disabled:opacity-60"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review for Approval'}
                </button>

                {submittedNotice && (
                  <div
                    role="status"
                    className="border border-[#C5A46D]/60 bg-[#F5EFE5] p-4 text-xs leading-relaxed text-[#38271F]"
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
