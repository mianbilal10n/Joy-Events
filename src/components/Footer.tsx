import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, BusinessConfig, getSydneyYear } from '../config/BusinessConfig';
import { JoyEventsLogo } from './JoyEventsLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const currentYear = getSydneyYear();
  const featuredServices = BusinessConfig.services.filter((s) => s.published).slice(0, 6);

  return (
    <footer className="bg-[#3A3025] text-[#FAF8F3] border-t border-[#C6A15B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#FAF8F3]/15">
          {/* Brand Intro */}
          <div className="lg:col-span-4 space-y-5">
            <JoyEventsLogo variant="horizontal" theme="dark" />
            <p className="text-sm leading-relaxed text-[#FAF8F3]/80 max-w-sm">
              Event decoration and styling in Sydney, Australia—bringing thoughtful details,
              creative styling and elegant presentation to life&apos;s special celebrations.
            </p>
            <p className="font-serif italic text-lg text-[#D9C28E]">
              &ldquo;Every Celebration Deserves a Beautiful Setting.&rdquo;
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D9C28E] mb-4">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <a href="#home" className="hover:text-[#D9C28E] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D9C28E] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D9C28E] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#D9C28E] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-[#D9C28E] transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D9C28E] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D9C28E] mb-4">
              STYLING SERVICES
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="hover:text-[#D9C28E] transition-colors">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] text-[#D9C28E] mb-4">
              GET IN TOUCH
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/85">
              <p>{BusinessConfig.locationDisplay}</p>
              <p>
                <a
                  href={BusinessConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#D9C28E] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>{BusinessConfig.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D9C28E] hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/70">
          <p className="tabular-nums">
            &copy; {currentYear} {BusinessConfig.businessName}. Sydney, Australia.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#D9C28E] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C28E]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-[#D9C28E] transition-colors underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9C28E]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
