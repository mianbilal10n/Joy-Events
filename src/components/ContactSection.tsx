import React, { useState } from 'react';
import { Check, Copy, MapPin, Phone } from 'lucide-react';
import { BusinessConfig } from '../config/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BusinessConfig.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
          CONTACT JOY EVENTS
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] leading-[1.14] font-normal text-[#24211D] text-balance mb-5">
          Let&apos;s Make Your Next{' '}
          <span className="italic text-[#A77B36]">Celebration Special.</span>
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-[#827667] max-w-xl mx-auto mb-10">
          Planning a celebration in Sydney? Reach out directly by WhatsApp or phone to share
          your date, venue suburb and decoration ideas.
        </p>

        {/* Confirmed Contact Details Card */}
        <div className="bg-[#FFFFFF] border border-[#E8E1D6] p-8 sm:p-12 max-w-2xl mx-auto">
          <p className="font-serif text-2xl font-medium text-[#24211D] mb-2">
            {BusinessConfig.businessName}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-[#827667] mb-8">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              <span>{BusinessConfig.locationDisplay}</span>
            </span>
            <span className="hidden sm:inline text-[#E8E1D6]" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-2 tabular-nums text-[#24211D] font-medium">
              <Phone className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              <a
                href={BusinessConfig.phoneHref}
                className="hover:text-[#A77B36] transition-colors"
              >
                {BusinessConfig.phoneDisplay}
              </a>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <WhatsAppButton
              label="Inquire on WhatsApp"
              variant="primary"
              className="w-full sm:w-auto"
            />

            <a
              href={BusinessConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide text-[#3A3025] border border-[#A77B36] hover:bg-[#3A3025] hover:text-[#FAF8F3] hover:border-[#3A3025] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 w-full sm:w-auto min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium tracking-wide text-[#3A3025] bg-[#FAF8F3] border border-[#E8E1D6] hover:border-[#C6A15B] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 w-full sm:w-auto min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#A77B36] shrink-0" aria-hidden="true" />
                  <span>Number Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copy Phone Number</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-6 text-xs text-[#827667]">
            Initial service area: Sydney, NSW, Australia (exact service suburbs subject to confirmation).
          </p>
        </div>
      </div>
    </section>
  );
};
