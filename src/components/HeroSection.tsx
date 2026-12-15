import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BusinessConfig } from '../config/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';

export const HeroSection: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative w-full min-h-[82vh] lg:min-h-[86vh] flex items-center justify-center overflow-hidden bg-[#24211D]"
    >
      {/* Background Event Decoration Image with Measured Contrast Scrim */}
      {!imageError ? (
        <img
          src={BusinessConfig.images.hero}
          alt="Luxury event reception styling inspiration with ivory drapery, floral arrangements and candlelight"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#3A3025] via-[#24211D] to-[#3A3025]"
        />
      )}

      {/* Contrast Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#24211D]/70 via-[#24211D]/55 to-[#24211D]/80"
      />

      {/* Centered Editorial Content (desktop, tablet and mobile) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 py-20 lg:py-28 text-center flex flex-col items-center"
      >
        <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#D9C28E] mb-6">
          JOY EVENTS · SYDNEY, AUSTRALIA
        </p>

        {/* Ornamental Gold Hairline */}
        <div className="flex items-center justify-center gap-3 mb-7" aria-hidden="true">
          <span className="w-10 h-px bg-[#C6A15B]" />
          <span className="w-1.5 h-1.5 rotate-45 border border-[#D9C28E]" />
          <span className="w-10 h-px bg-[#C6A15B]" />
        </div>

        <h1 className="font-serif text-[clamp(2.35rem,4.8vw,4.35rem)] leading-[1.08] font-normal text-[#FFFFFF] tracking-tight text-balance mb-6">
          Beautifully Styled Events.{' '}
          <span className="italic text-[#D9C28E] font-normal">Unforgettable Moments.</span>
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#FAF8F3]/90 max-w-2xl mx-auto mb-10">
          From intimate celebrations to beautifully styled special occasions, Joy Events brings
          your vision to life with thoughtful details, creative styling and elegant decoration.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <WhatsAppButton
            label="Inquire on WhatsApp"
            variant="primary"
            className="w-full sm:w-auto min-w-[210px]"
          />
          <a
            href="#our-work"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide text-[#FAF8F3] border border-[#D9C28E]/70 hover:bg-[#FAF8F3]/10 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 w-full sm:w-auto min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C28E]"
          >
            <span>Explore Our Work</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-10 text-xs tracking-[0.2em] text-[#D9C28E]/90">
          SYDNEY, AUSTRALIA
        </p>
        <p className="mt-2 text-xs text-[#FAF8F3]/65">
          Styling inspiration imagery shown · Genuine Joy Events project gallery below
        </p>
      </motion.div>
    </section>
  );
};
