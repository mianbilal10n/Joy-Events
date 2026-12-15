import React, { useState } from 'react';
import { BusinessConfig } from '../config/BusinessConfig';
import { JoyEventsLogo } from './JoyEventsLogo';

const FOCUS_PILLARS = [
  'Creative event decoration',
  'Elegant styling tailored to your setting',
  'Thoughtful attention to visual detail',
  'Personalised decoration concepts',
  'Warm, welcoming celebration spaces',
  'Direct, attentive customer communication',
];

export const AboutSection: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F3] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[500px] overflow-hidden border border-[#E8E1D6] bg-[#F3EEE5]">
              {!imageError ? (
                <img
                  src={BusinessConfig.images.about}
                  alt="Editorial styling detail showing ivory linen, antique gold cutlery, taper candles and white roses"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center">
                  <JoyEventsLogo variant="primary" theme="light" className="w-36 h-36 mb-4" />
                  <p className="text-sm text-[#827667]">Joy Events · Sydney Styling</p>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-[#827667]">
              Styling inspiration · Table setting &amp; floral detail
            </p>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-4">
              ABOUT JOY EVENTS
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.14] font-normal text-[#24211D] text-balance mb-6">
              Creating Beautiful Spaces for{' '}
              <span className="italic text-[#A77B36]">Life&apos;s Special Moments.</span>
            </h2>

            <div className="space-y-4 text-base leading-[1.7] text-[#3A3025]/90 max-w-prose">
              <p>
                At Joy Events, we believe that the atmosphere of an event makes every celebration
                more memorable. We bring together thoughtful styling, beautiful decorative details
                and creative ideas to help transform special occasions into spaces worth
                remembering.
              </p>
              <p>
                Based in Sydney, Australia, we work closely with each client to shape celebration
                spaces that feel cohesive, welcoming and true to the occasion—whether you are
                planning an intimate milestone at home or a reception in a larger venue.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-[#E8E1D6]">
              <h3 className="font-serif text-xl font-medium text-[#24211D] mb-4">
                Our Styling Focus
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#3A3025]">
                {FOCUS_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <a
                href="#services"
                className="text-sm font-medium text-[#3A3025] hover:text-[#A77B36] border-b border-[#C6A15B] pb-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36]"
              >
                Explore Event Services
              </a>
              <a
                href="#enquire"
                className="text-sm font-medium text-[#827667] hover:text-[#24211D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36]"
              >
                Start an Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
