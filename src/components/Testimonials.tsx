import React from 'react';
import { BusinessConfig } from '../config/BusinessConfig';

/**
 * Customer Testimonials Section
 * Strictly hidden whenever no verified customer reviews have been added to BusinessConfig.
 */
export const Testimonials: React.FC = () => {
  const verifiedReviews = BusinessConfig.testimonials;

  if (!verifiedReviews || verifiedReviews.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
            CLIENT WORDS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance">
            Verified Reflections from <span className="italic text-[#A77B36]">Celebrations.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {verifiedReviews.map((review) => (
            <blockquote
              key={review.id}
              className="bg-[#FFFFFF] border border-[#E8E1D6] p-7 flex flex-col justify-between"
            >
              <p className="font-serif text-xl italic leading-relaxed text-[#24211D] mb-6">
                &ldquo;{review.quote}&rdquo;
              </p>
              <footer className="pt-4 border-t border-[#E8E1D6] text-xs text-[#827667] flex flex-wrap items-center gap-2">
                <span className="font-medium text-[#24211D]">{review.clientName}</span>
                <span aria-hidden="true">·</span>
                <span>{review.occasion}</span>
                {review.suburb && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{review.suburb}</span>
                  </>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
