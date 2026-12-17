import { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { BUSINESS, SERVICE_OPTIONS, TESTIMONIALS, buildWhatsAppUrl } from '../data/siteData';

export function TestimonialsSection() {
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerLocation, setReviewerLocation] = useState('');
  const [reviewerService, setReviewerService] = useState(SERVICE_OPTIONS[1]);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  const reviewMessage = [
    'Hello SilverHope,',
    '',
    'I would like to share a genuine customer review for your website:',
    '',
    `Name: ${reviewerName.trim() || '[Not provided]'}`,
    `Location: ${reviewerLocation.trim() || '[Not provided]'}`,
    `Service: ${reviewerService}`,
    '',
    'Review:',
    reviewText.trim() || '[Not provided]',
  ].join('\n');

  const waReviewHref = buildWhatsAppUrl(reviewMessage);

  const handleReviewClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!reviewerName.trim() || reviewText.trim().length < 10) {
      e.preventDefault();
      setError('Please enter your name and at least a short sentence about your project.');
      setPrepared(false);
      return;
    }
    setError('');
    setPrepared(true);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-20 text-[#111316] sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#B24009]">Customer Testimonials</p>
          <h2
            id="testimonials-heading"
            className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold uppercase leading-[1.02] tracking-[0.01em] text-[#0D0F12]"
          >
            Verified Client Feedback
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4B535D]">
            {BUSINESS.name} publishes only genuine reviews from real customers. We do not use
            fabricated quotes or invented ratings.
          </p>
        </div>

        {TESTIMONIALS.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between border border-[#E1E5EA] bg-[#F4F6F8] p-7 rounded-sm"
              >
                <blockquote className="text-[15px] leading-relaxed text-[#111316]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-[#D6DCE2] pt-4 text-xs text-[#4B535D]">
                  <span className="block text-sm font-semibold text-[#0D0F12]">
                    {item.clientName}
                  </span>
                  <span className="mt-0.5 block">
                    {item.service} · {item.location}
                    {item.date ? ` · ${item.date}` : ''}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-10 border border-[#E1E5EA] bg-[#F4F6F8] p-6 sm:p-10 rounded-sm lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#0D0F12]">
                Genuine Reviews Coming Soon
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3B424B]">
                This space is reserved strictly for verified feedback from customers who have worked
                with {BUSINESS.name} in Ijede, Ikorodu, and surrounding areas of Lagos State.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4B535D]">
                Have we recently built or repaired your gate, security door, railings, or metal
                structure? Send your honest review via WhatsApp and, with your permission, we will
                publish it here.
              </p>
              <div className="mt-6 border-t border-[#D6DCE2] pt-4 text-xs text-[#66707C]">
                Direct review check · Reviewed before appearing on this page
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-[#D6DCE2] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm font-semibold text-[#0D0F12]">Share Your Experience</p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-medium text-[#3B424B]"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={reviewerName}
                    onChange={(e) => {
                      setReviewerName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. Adebayo Ogunleye"
                    className="mt-1.5 w-full min-h-[46px] rounded-sm border border-[#C4CBD3] bg-white px-3.5 py-2 text-base sm:text-sm text-[#0D0F12] placeholder:text-[#66707C]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="review-location"
                    className="block text-xs font-medium text-[#3B424B]"
                  >
                    Area (optional)
                  </label>
                  <input
                    id="review-location"
                    type="text"
                    value={reviewerLocation}
                    onChange={(e) => setReviewerLocation(e.target.value)}
                    placeholder="e.g. Ijede, Ikorodu"
                    className="mt-1.5 w-full min-h-[46px] rounded-sm border border-[#C4CBD3] bg-white px-3.5 py-2 text-base sm:text-sm text-[#0D0F12] placeholder:text-[#66707C]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="review-service"
                  className="block text-xs font-medium text-[#3B424B]"
                >
                  Work Completed
                </label>
                <select
                  id="review-service"
                  value={reviewerService}
                  onChange={(e) => setReviewerService(e.target.value)}
                  className="mt-1.5 w-full min-h-[46px] rounded-sm border border-[#C4CBD3] bg-white px-3.5 py-2 text-base sm:text-sm text-[#0D0F12]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="review-text"
                  className="block text-xs font-medium text-[#3B424B]"
                >
                  Your Review
                </label>
                <textarea
                  id="review-text"
                  rows={3}
                  value={reviewText}
                  onChange={(e) => {
                    setReviewText(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Share what we built or repaired and how the experience went."
                  className="mt-1.5 w-full rounded-sm border border-[#C4CBD3] bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#0D0F12] placeholder:text-[#66707C]"
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 flex items-center gap-2 text-xs font-medium text-[#9F1239]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}

              {prepared && (
                <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#166534]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp draft opened. Your review is not automatically published here.</span>
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={waReviewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleReviewClick}
                  className="btn-orange inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold"
                >
                  Send Review via WhatsApp
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <span className="text-xs text-[#66707C]">
                  Opens WhatsApp directly to {BUSINESS.name}.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
