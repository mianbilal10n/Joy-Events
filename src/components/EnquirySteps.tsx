import React from 'react';
import { BusinessConfig } from '../config/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export const EnquirySteps: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#3A3025] text-[#FAF8F3] border-b border-[#24211D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D9C28E] mb-3">
            HOW TO ENQUIRE
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#FFFFFF] text-balance mb-4">
            A Simple Path from <span className="italic text-[#D9C28E]">Vision to Celebration.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F3]/80">
            Starting an enquiry opens a direct conversation about your occasion—submitting details
            does not automatically confirm a booking.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {BusinessConfig.enquirySteps.map((item) => (
            <div
              key={item.step}
              className="border border-[#C6A15B]/35 bg-[#24211D]/35 p-7 flex flex-col"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-[#D9C28E] tabular-nums mb-4">
                {item.step}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#FFFFFF] tracking-wide mb-3">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#FAF8F3]/80">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppButton label="Inquire on WhatsApp" variant="primary" />
          <a
            href="#enquire"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide text-[#FAF8F3] border border-[#D9C28E]/60 hover:bg-[#FAF8F3]/10 rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C28E]"
          >
            Complete Enquiry Form
          </a>
        </div>
      </div>
    </section>
  );
};
