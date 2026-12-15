import React, { useState } from 'react';
import { BusinessConfig, ServiceItem } from '../config/BusinessConfig';
import { WhatsAppButton } from './WhatsAppButton';
import { JoyEventsLogo } from './JoyEventsLogo';

const ServiceCard: React.FC<{ service: ServiceItem }> = ({ service }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#E8E1D6] overflow-hidden transition-colors duration-200 hover:border-[#C6A15B]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEE5] border-b border-[#E8E1D6]">
        {service.image && !imgError ? (
          <img
            src={service.image}
            alt={service.imageAlt || service.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <JoyEventsLogo variant="monogram" theme="light" className="w-16 h-16 mb-2" />
            <span className="text-xs text-[#827667]">{service.name}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <h3 className="font-serif text-2xl font-medium text-[#24211D] mb-2.5">
          {service.name}
        </h3>
        <p className="text-sm leading-relaxed text-[#827667] flex-1 mb-6">
          {service.description}
        </p>

        <div className="pt-4 border-t border-[#E8E1D6]">
          <WhatsAppButton
            label="Inquire on WhatsApp"
            variant="ghost"
            payload={{ serviceTopic: service.whatsappTopic }}
          />
        </div>
      </div>
    </article>
  );
};

export const ServicesSection: React.FC = () => {
  const publishedServices = BusinessConfig.services.filter((s) => s.published);
  const featuredCards = publishedServices.filter((s) => s.featuredCard);
  const additionalServices = publishedServices.filter((s) => !s.featuredCard);

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F3EEE5] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
            EVENT DECORATION SERVICES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance mb-4">
            Thoughtful Styling for{' '}
            <span className="italic text-[#A77B36]">Every Occasion.</span>
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#827667]">
            Explore our proposed decoration and styling categories below. Every celebration is
            customised following a direct consultation—get in touch to discuss inclusions and
            availability for your Sydney event.
          </p>
        </div>

        {/* Primary Visual Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredCards.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Additional Proposed Styling Occasions & Elements */}
        {additionalServices.length > 0 && (
          <div className="mt-12 bg-[#FFFFFF] border border-[#E8E1D6] p-6 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E8E1D6]">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#A77B36] mb-2">
                  ADDITIONAL OCCASIONS &amp; STYLING ELEMENTS
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#24211D]">
                  Tailored Elements &amp; Bespoke Celebrations
                </h3>
              </div>
              <p className="text-xs text-[#827667] max-w-md">
                Images above represent styling inspiration. Availability and scope for each
                decoration element are confirmed upon enquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 divide-[#E8E1D6] pt-6">
              {additionalServices.map((service) => (
                <div
                  key={service.id}
                  className="py-4 border-b border-[#E8E1D6] last:border-b-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h4 className="font-serif text-xl font-medium text-[#24211D]">
                      {service.name}
                    </h4>
                    <p className="text-sm text-[#827667] mt-1">{service.description}</p>
                  </div>
                  <div className="shrink-0">
                    <WhatsAppButton
                      label="Inquire on WhatsApp"
                      variant="ghost"
                      payload={{ serviceTopic: service.whatsappTopic }}
                      showIcon={false}
                      className="text-xs sm:text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
