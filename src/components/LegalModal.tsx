import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BusinessConfig } from '../config/BusinessConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ activeDoc, onClose }) => {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isPrivacy = activeDoc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-[#24211D]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F3] border border-[#C6A15B]/50 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 bg-[#FFFFFF] border-b border-[#E8E1D6] flex items-center justify-between gap-4">
          <h2 id="legal-modal-title" className="font-serif text-2xl sm:text-3xl text-[#24211D]">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#E8E1D6] hover:border-[#C6A15B] text-[#24211D] rounded-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-5 text-sm leading-relaxed text-[#3A3025]">
          <p className="text-xs text-[#827667] bg-[#F3EEE5] border border-[#E8E1D6] p-3.5">
            Business Owner Note: This editable draft is provided as a starting template for{' '}
            {BusinessConfig.businessName} ({BusinessConfig.locationDetailed}). Please review and
            customise it with qualified Australian legal advice before relying on it for legal
            compliance.
          </p>

          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">1. Information We Collect</h3>
                <p>
                  When you choose to enquire with {BusinessConfig.businessName}, you may share
                  your name, contact number, email address, event date, suburb and styling
                  requirements. On this website, enquiry form details are formatted directly in your
                  browser to start a WhatsApp message with us rather than being stored in an
                  automated website database.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">2. How We Use Information</h3>
                <p>
                  Information you choose to send via phone or WhatsApp is used solely to respond to
                  your event styling enquiry, check date availability and discuss decoration
                  arrangements. Optional marketing updates are only sent if you explicitly provide
                  consent.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">3. Third-Party Messaging</h3>
                <p>
                  If you select &ldquo;Inquire on WhatsApp&rdquo;, your message is transmitted
                  through WhatsApp in accordance with WhatsApp&apos;s own privacy terms. This site
                  does not deploy marketing or tracking cookies without explicit consent controls.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">4. Contact &amp; Access</h3>
                <p>
                  To update or request deletion of information you have shared with{' '}
                  {BusinessConfig.businessName}, please contact us on {BusinessConfig.phoneDisplay}.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">1. Enquiries &amp; Availability</h3>
                <p>
                  Submitting an enquiry through this website, by phone or via WhatsApp opens a
                  discussion regarding your event decoration requirements and does not
                  automatically confirm a booking or hold an event date.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">2. Styling Inspiration Imagery</h3>
                <p>
                  Editorial inspiration images displayed on this website illustrate visual themes
                  and decoration directions. Final decorative inclusions, materials and arrangements
                  are discussed and confirmed individually for each event.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">3. Quotations &amp; Bookings</h3>
                <p>
                  Any pricing (in AUD), booking terms, setup schedules or cancellation conditions are
                  provided directly during consultation and confirmed in writing between{' '}
                  {BusinessConfig.businessName} and the client.
                </p>
              </section>
              <section className="space-y-2">
                <h3 className="font-serif text-xl text-[#24211D]">4. Governing Jurisdiction</h3>
                <p>
                  {BusinessConfig.businessName} operates in Sydney, New South Wales, Australia.
                  These editable terms may be updated by the business owner at any time.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="px-6 sm:px-8 py-4 bg-[#FFFFFF] border-t border-[#E8E1D6] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium bg-[#3A3025] text-[#FAF8F3] hover:bg-[#24211D] rounded-sm transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
