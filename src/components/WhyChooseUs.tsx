import React from 'react';
import { BusinessConfig } from '../config/BusinessConfig';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-joy-events" className="py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Heading Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
              THE JOY EVENTS APPROACH
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.14] font-normal text-[#24211D] text-balance mb-5">
              Beautiful Details.{' '}
              <span className="italic text-[#A77B36]">Thoughtful Styling.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#827667]">
              Every celebration is shaped with care, clear communication and a quiet eye for
              proportion, colour and atmosphere.
            </p>
          </div>

          {/* Values Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BusinessConfig.values.map((value) => (
              <div
                key={value.number}
                className="bg-[#FFFFFF] border border-[#E8E1D6] p-7 transition-colors duration-200 hover:border-[#C6A15B]"
              >
                <span className="inline-block text-xs font-medium tracking-[0.2em] text-[#A77B36] tabular-nums mb-4">
                  {value.number}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#24211D] mb-2.5">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#827667]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
