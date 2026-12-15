import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WhatsAppEnquiryPayload } from '../config/BusinessConfig';

interface WhatsAppButtonProps {
  label?: string;
  payload?: WhatsAppEnquiryPayload;
  variant?: 'primary' | 'outline' | 'ghost' | 'dark';
  className?: string;
  showIcon?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label = 'Inquire on WhatsApp',
  payload,
  variant = 'primary',
  className = '',
  showIcon = true,
}) => {
  const href = buildWhatsAppUrl(payload);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    primary:
      'bg-[#C6A15B] text-[#FFFFFF] hover:bg-[#A77B36] border border-[#C6A15B] hover:border-[#A77B36]',
    outline:
      'bg-transparent text-[#3A3025] border border-[#A77B36] hover:bg-[#3A3025] hover:text-[#FAF8F3] hover:border-[#3A3025]',
    ghost:
      'bg-transparent text-[#A77B36] hover:text-[#3A3025] underline-offset-4 hover:underline px-0 py-1 border-0',
    dark:
      'bg-[#3A3025] text-[#FAF8F3] hover:bg-[#24211D] border border-[#3A3025]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36] ${
        variant === 'ghost' ? '' : 'px-6 py-3 rounded-sm min-h-[44px]'
      } ${variantClasses[variant]} ${className}`}
    >
      {showIcon && <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
};
