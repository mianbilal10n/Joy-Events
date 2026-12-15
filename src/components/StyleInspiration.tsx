import React, { useState } from 'react';
import { BusinessConfig } from '../config/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';
import { JoyEventsLogo } from './JoyEventsLogo';

export const StyleInspiration: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="styles" className="py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
              VISUAL DIRECTION
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance">
              Find Your <span className="italic text-[#A77B36]">Celebration Style.</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#827667] max-w-md">
            These visual directions illustrate mood, colour harmony and floral texture for
            inspiration—we adapt every concept to suit your venue and personal vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {BusinessConfig.inspirationStyles.map((style, index) => (
            <article key={style.id} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEE5] border border-[#E8E1D6] mb-5">
                {!failedImages[style.id] ? (
                  <img
                    src={style.image}
                    alt={style.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [style.id]: true }))
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <JoyEventsLogo variant="monogram" theme="light" className="w-20 h-20 mb-3" />
                    <span className="font-serif text-xl text-[#24211D]">{style.title}</span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-4 border-b border-[#E8E1D6] pb-3 mb-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#24211D]">
                  {style.title}
                </h3>
                <span className="text-xs font-medium tracking-[0.16em] text-[#A77B36] tabular-nums shrink-0">
                  0{index + 1}
                </span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#827667] mb-4">
                {style.description}
              </p>

              <div>
                <WhatsAppButton
                  label="Inquire on WhatsApp"
                  variant="ghost"
                  payload={{ serviceTopic: style.whatsappTopic }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
