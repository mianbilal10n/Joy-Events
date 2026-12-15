import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BusinessConfig } from '../config/BusinessConfig';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(BusinessConfig.faqs[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#E8E1D6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance mb-4">
            Helpful Details <span className="italic text-[#A77B36]">Before You Enquire.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#827667]">
            Answers below reflect confirmed Sydney business information and are easy to customise
            as your event plans take shape.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E8E1D6] divide-y divide-[#E8E1D6]">
          {BusinessConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F3]/60 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#A77B36]"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-normal text-[#24211D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A77B36] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="px-6 sm:px-8 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-[#827667]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
