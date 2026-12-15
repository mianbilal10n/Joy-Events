import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  BusinessConfig,
  formatAustralianDate,
  getSydneyTodayIso,
} from '../config/BusinessConfig';

interface EnquiryFormProps {
  onOpenPrivacy: () => void;
}

const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Engagement',
  'Birthday',
  'Baby Shower',
  'Bridal Shower',
  'Anniversary',
  'Corporate Event',
  'Private Party',
  'Other',
];

const STYLE_OPTIONS = [
  'Timeless Elegance',
  'Modern Minimalism',
  'Romantic Florals',
  'Contemporary Celebration',
  'Custom / Undecided',
];

interface FormValues {
  fullName: string;
  email: string;
  contactNumber: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  preferredStyle: string;
  requirements: string;
  marketingConsent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ onOpenPrivacy }) => {
  const todaySydneyIso = useMemo(() => getSydneyTodayIso(), []);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    contactNumber: '',
    eventType: '',
    eventDate: '',
    location: '',
    guestCount: '',
    preferredStyle: '',
    requirements: '',
    marketingConsent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const phoneCleaned = form.contactNumber.replace(/[\s()-]/g, '');
    if (!phoneCleaned) {
      nextErrors.contactNumber = 'Please enter a contact phone number.';
    } else if (!/^\+?[0-9]{8,15}$/.test(phoneCleaned)) {
      nextErrors.contactNumber = 'Please enter a valid Australian or international phone number.';
    }

    if (!form.eventType) {
      nextErrors.eventType = 'Please select an event type.';
    }

    if (!form.eventDate) {
      nextErrors.eventDate = 'Please select your preferred event date.';
    }

    if (!form.location.trim()) {
      nextErrors.location = 'Please enter your event location or Sydney suburb.';
    }

    if (!form.requirements.trim()) {
      nextErrors.requirements = 'Please tell us briefly about your decoration ideas or requirements.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    const nextVal = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setValues((prev) => ({
      ...prev,
      [name]: nextVal,
    }));

    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    const payload = {
      customerName: values.fullName.trim(),
      email: values.email.trim(),
      contactNumber: values.contactNumber.trim(),
      eventType: values.eventType,
      eventDateIso: values.eventDate,
      location: values.location.trim(),
      guestCount: values.guestCount.trim() || undefined,
      preferredStyle: values.preferredStyle || undefined,
      requirements: values.requirements.trim(),
    };

    const whatsappUrl = buildWhatsAppUrl(payload);
    const previewText = buildWhatsAppMessage(payload);

    setSubmittedUrl(whatsappUrl);
    setSubmittedPreview(previewText);
    setCopiedMessage(false);
  };

  const handleCopySummary = async () => {
    if (!submittedPreview) return;
    try {
      await navigator.clipboard.writeText(submittedPreview);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard fallback ignored quietly
    }
  };

  const formattedDatePreview = values.eventDate ? formatAustralianDate(values.eventDate) : '';

  return (
    <section id="enquire" className="py-20 lg:py-28 bg-[#F3EEE5] border-b border-[#E8E1D6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
            EVENT ENQUIRY
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance mb-4">
            Tell Us About <span className="italic text-[#A77B36]">Your Celebration.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#827667] max-w-2xl mx-auto">
            Complete the details below to prepare a formatted WhatsApp enquiry for Joy Events.
            Enquiries are reviewed directly with you—submitting this form does not automatically
            confirm a booking.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-[#FFFFFF] border border-[#E8E1D6] p-6 sm:p-10 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#24211D] mb-2">
                Full name <span className="text-[#A77B36]" aria-hidden="true">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={values.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                placeholder="e.g. Sarah Mitchell"
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm"
              />
              {errors.fullName && (
                <p id="fullName-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-medium text-[#24211D] mb-2">
                Contact number <span className="text-[#A77B36]" aria-hidden="true">*</span>
              </label>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                required
                autoComplete="tel"
                value={values.contactNumber}
                onChange={handleChange}
                aria-invalid={Boolean(errors.contactNumber)}
                aria-describedby={errors.contactNumber ? 'contactNumber-error' : undefined}
                placeholder="e.g. 0412 345 678 or +61 412 345 678"
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm"
              />
              {errors.contactNumber && (
                <p id="contactNumber-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.contactNumber}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#24211D] mb-2">
                Email address <span className="text-[#A77B36]" aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="e.g. name@example.com.au"
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm"
              />
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Event Type */}
            <div>
              <label htmlFor="eventType" className="block text-sm font-medium text-[#24211D] mb-2">
                Event type <span className="text-[#A77B36]" aria-hidden="true">*</span>
              </label>
              <select
                id="eventType"
                name="eventType"
                required
                value={values.eventType}
                onChange={handleChange}
                aria-invalid={Boolean(errors.eventType)}
                aria-describedby={errors.eventType ? 'eventType-error' : undefined}
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] rounded-sm"
              >
                <option value="">Select an event type</option>
                {EVENT_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.eventType && (
                <p id="eventType-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.eventType}
                </p>
              )}
            </div>

            {/* Event Date */}
            <div>
              <label htmlFor="eventDate" className="block text-sm font-medium text-[#24211D] mb-2">
                Event date <span className="text-[#A77B36]" aria-hidden="true">*</span>
                {formattedDatePreview && (
                  <span className="ml-2 text-xs font-normal text-[#A77B36] tabular-nums">
                    ({formattedDatePreview})
                  </span>
                )}
              </label>
              <input
                id="eventDate"
                name="eventDate"
                type="date"
                required
                min={todaySydneyIso}
                value={values.eventDate}
                onChange={handleChange}
                aria-invalid={Boolean(errors.eventDate)}
                aria-describedby={errors.eventDate ? 'eventDate-error' : undefined}
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] rounded-sm tabular-nums"
              />
              {errors.eventDate && (
                <p id="eventDate-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.eventDate}
                </p>
              )}
            </div>

            {/* Event Location / Suburb */}
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-[#24211D] mb-2">
                Event location or suburb <span className="text-[#A77B36]" aria-hidden="true">*</span>
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={values.location}
                onChange={handleChange}
                aria-invalid={Boolean(errors.location)}
                aria-describedby={errors.location ? 'location-error' : undefined}
                placeholder="e.g. Parramatta, Sydney CBD, Bondi"
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm"
              />
              {errors.location && (
                <p id="location-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                  {errors.location}
                </p>
              )}
            </div>

            {/* Estimated Guest Count (Optional) */}
            <div>
              <label htmlFor="guestCount" className="block text-sm font-medium text-[#24211D] mb-2">
                Estimated guest count <span className="text-xs font-normal text-[#827667]">(Optional)</span>
              </label>
              <input
                id="guestCount"
                name="guestCount"
                type="number"
                min={1}
                value={values.guestCount}
                onChange={handleChange}
                placeholder="e.g. 60"
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm tabular-nums"
              />
            </div>

            {/* Preferred Decoration Style (Optional) */}
            <div>
              <label htmlFor="preferredStyle" className="block text-sm font-medium text-[#24211D] mb-2">
                Preferred decoration style <span className="text-xs font-normal text-[#827667]">(Optional)</span>
              </label>
              <select
                id="preferredStyle"
                name="preferredStyle"
                value={values.preferredStyle}
                onChange={handleChange}
                className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] rounded-sm"
              >
                <option value="">Select a style inspiration (optional)</option>
                {STYLE_OPTIONS.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Requirements */}
          <div>
            <label htmlFor="requirements" className="block text-sm font-medium text-[#24211D] mb-2">
              Additional requirements &amp; decoration ideas{' '}
              <span className="text-[#A77B36]" aria-hidden="true">*</span>
            </label>
            <textarea
              id="requirements"
              name="requirements"
              rows={4}
              required
              value={values.requirements}
              onChange={handleChange}
              aria-invalid={Boolean(errors.requirements)}
              aria-describedby={errors.requirements ? 'requirements-error' : undefined}
              placeholder="Share your preferred colour palette, theme, backdrop or floral ideas, and any venue details."
              className="w-full px-4 py-3 text-sm bg-[#FAF8F3] border border-[#E8E1D6] focus:border-[#A77B36] focus:outline-none text-[#24211D] placeholder:text-[#827667]/70 rounded-sm resize-y"
            />
            {errors.requirements && (
              <p id="requirements-error" className="mt-1.5 text-xs text-[#9E2A2B]">
                {errors.requirements}
              </p>
            )}
          </div>

          {/* Optional Marketing Consent */}
          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="marketingConsent"
                checked={values.marketingConsent}
                onChange={handleChange}
                className="mt-1 w-4 h-4 accent-[#A77B36] border border-[#E8E1D6] rounded-sm shrink-0"
              />
              <span className="text-xs leading-relaxed text-[#827667]">
                Optional: I consent to Joy Events keeping my contact details for occasional seasonal
                styling updates. You do not need to tick this box to submit your event enquiry.
              </span>
            </label>
          </div>

          {/* Privacy Notice & Submit Action */}
          <div className="pt-4 border-t border-[#E8E1D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs leading-relaxed text-[#827667] max-w-md">
              Your enquiry details are formatted directly in your browser to start a WhatsApp
              conversation with Joy Events ({BusinessConfig.phoneDisplay}) and are not stored on an
              external server.{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="text-[#A77B36] underline underline-offset-2 hover:text-[#3A3025] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
              >
                Read Privacy Policy
              </button>
              .
            </p>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFFFFF] bg-[#C6A15B] hover:bg-[#A77B36] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </button>
          </div>

          {/* Prepared WhatsApp Confirmation Panel */}
          {submittedUrl && submittedPreview && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 bg-[#FAF8F3] border border-[#C6A15B] p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#A77B36] mb-1">
                    WHATSAPP ENQUIRY READY
                  </p>
                  <p className="text-sm text-[#24211D]">
                    Your enquiry summary has been formatted for Joy Events. Click below to open
                    WhatsApp with your pre-filled message, or copy the summary. Submitting an
                    enquiry does not confirm a booking until arrangements are agreed directly.
                  </p>
                </div>
              </div>

              <pre className="text-xs leading-relaxed text-[#3A3025] bg-[#FFFFFF] border border-[#E8E1D6] p-4 whitespace-pre-wrap font-sans">
                {submittedPreview}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFFFF] bg-[#3A3025] hover:bg-[#24211D] rounded-sm transition-colors min-h-[42px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#3A3025] bg-[#FFFFFF] border border-[#E8E1D6] hover:border-[#C6A15B] rounded-sm transition-colors min-h-[42px]"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A77B36]" aria-hidden="true" />
                      <span>Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Enquiry Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
