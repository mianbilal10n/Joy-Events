import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BusinessConfig, PortfolioCategory, PortfolioItem } from '../config/BusinessConfig';
import { JoyEventsLogo } from './JoyEventsLogo';
import { WhatsAppButton } from './WhatsAppButton';

const ASPECT_CLASSES: Record<PortfolioItem['aspect'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

export const PortfolioGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return BusinessConfig.portfolioItems;
    }
    return BusinessConfig.portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const hasGenuinePhotos = filteredItems.some((item) => Boolean(item.imageUrl));

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="our-work" className="py-20 lg:py-28 bg-[#F3EEE5] border-b border-[#E8E1D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-3">
            PORTFOLIO
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] font-normal text-[#24211D] text-balance mb-4">
            Our Work
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#827667]">
            {hasGenuinePhotos
              ? 'A curated showcase of celebrations styled by Joy Events across Sydney.'
              : 'Dedicated portfolio frames ready for genuine Joy Events project photography. No stock images or invented project details are shown as completed work.'}
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {BusinessConfig.portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm min-h-[40px] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36] ${
                  isActive
                    ? 'bg-[#3A3025] text-[#FAF8F3] border-[#3A3025]'
                    : 'bg-[#FFFFFF] text-[#3A3025] border-[#E8E1D6] hover:border-[#C6A15B] hover:text-[#A77B36]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-Inspired Portfolio Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => {
            const hasImage = Boolean(item.imageUrl) && !failedImages[item.id];
            return (
              <div key={item.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={
                    hasImage
                      ? `Open ${item.category} photograph in full screen`
                      : `Preview ${item.category} portfolio placeholder slot`
                  }
                  className="group w-full text-left bg-[#FFFFFF] border border-[#E8E1D6] hover:border-[#C6A15B] transition-colors duration-200 overflow-hidden block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
                >
                  {hasImage && item.imageUrl ? (
                    <div className={`relative w-full ${ASPECT_CLASSES[item.aspect]} overflow-hidden bg-[#FAF8F3]`}>
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div
                      className={`relative w-full ${ASPECT_CLASSES[item.aspect]} bg-[#FAF8F3] flex flex-col items-center justify-center p-6 text-center`}
                    >
                      {/* Fine Gold Inner Ornamental Frame */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 border border-[#E8E1D6] group-hover:border-[#C6A15B]/70 transition-colors pointer-events-none"
                      />
                      <JoyEventsLogo
                        variant="monogram"
                        theme="light"
                        className="w-16 h-16 mb-4 opacity-85"
                      />
                      <p className="text-xs font-medium tracking-[0.18em] text-[#A77B36] mb-1.5">
                        {item.category.toUpperCase()}
                      </p>
                      <p className="font-serif text-xl text-[#24211D] mb-2">
                        Genuine Project Photo Slot
                      </p>
                      <p className="text-xs text-[#827667] max-w-[220px] leading-relaxed inline-flex items-center justify-center gap-1.5">
                        <ImagePlus className="w-3.5 h-3.5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                        <span>Placeholder ready for owner photography</span>
                      </p>
                    </div>
                  )}

                  <div className="px-5 py-4 border-t border-[#E8E1D6] flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#24211D]">{item.category}</span>
                    <span className="text-xs text-[#827667]">
                      {hasImage ? 'View Photo' : 'Slot Ready'}
                    </span>
                  </div>
                  {item.description && (
                    <p className="px-5 pb-4 text-xs text-[#827667] leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-[#827667] mb-5">
            Would you like to see recent styling examples or discuss ideas for your upcoming celebration?
          </p>
          <WhatsAppButton
            label="Inquire on WhatsApp"
            variant="outline"
            payload={{ serviceTopic: 'viewing recent decoration work' }}
          />
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.category} portfolio preview`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#24211D]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <div
              className="relative w-full max-w-4xl bg-[#FAF8F3] border border-[#C6A15B]/50 p-5 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E8E1D6]">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#827667]">
                  <span className="font-medium text-[#24211D]">{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="inline-flex items-center justify-center w-11 h-11 text-[#24211D] hover:text-[#A77B36] border border-[#E8E1D6] bg-[#FFFFFF] rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Media Frame */}
              <div className="my-6 flex items-center justify-center bg-[#F3EEE5] border border-[#E8E1D6] min-h-[300px] sm:min-h-[420px] max-h-[65vh] overflow-hidden">
                {activeItem.imageUrl && !failedImages[activeItem.id] ? (
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.imageAlt}
                    referrerPolicy="no-referrer"
                    className="max-h-[62vh] w-auto object-contain"
                  />
                ) : (
                  <div className="p-8 sm:p-12 text-center max-w-md mx-auto">
                    <JoyEventsLogo variant="primary" theme="light" className="w-32 h-32 mx-auto mb-5" />
                    <p className="text-xs font-medium tracking-[0.2em] text-[#A77B36] mb-2">
                      {activeItem.category.toUpperCase()}
                    </p>
                    <h3 className="font-serif text-2xl text-[#24211D] mb-3">
                      Owner Photograph Placeholder
                    </h3>
                    <p className="text-sm leading-relaxed text-[#827667]">
                      This slot is reserved exclusively for genuine Joy Events decoration work. Add
                      a verified image path in <code className="text-[#3A3025]">BusinessConfig.portfolioItems</code>{' '}
                      to display it here.
                    </p>
                  </div>
                )}
              </div>

              {activeItem.description && (
                <p className="text-sm text-[#3A3025] mb-4">{activeItem.description}</p>
              )}

              {/* Previous / Next Controls */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#24211D] bg-[#FFFFFF] border border-[#E8E1D6] hover:border-[#C6A15B] rounded-sm transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <WhatsAppButton
                  label="Inquire on WhatsApp"
                  variant="primary"
                  payload={{ serviceTopic: `${activeItem.category} styling` }}
                />

                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#24211D] bg-[#FFFFFF] border border-[#E8E1D6] hover:border-[#C6A15B] rounded-sm transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A77B36]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
