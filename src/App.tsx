import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { StyleInspiration } from './components/StyleInspiration';
import { PortfolioGallery } from './components/PortfolioGallery';
import { WhyChooseUs } from './components/WhyChooseUs';
import { EnquirySteps } from './components/EnquirySteps';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { EnquiryForm } from './components/EnquiryForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalDocType, LegalModal } from './components/LegalModal';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#24211D] overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <StyleInspiration />
        <PortfolioGallery />
        <WhyChooseUs />
        <EnquirySteps />
        <Testimonials />
        <FAQSection />
        <EnquiryForm onOpenPrivacy={() => setActiveLegalDoc('privacy')} />
        <ContactSection />
      </main>

      <Footer
        onOpenPrivacy={() => setActiveLegalDoc('privacy')}
        onOpenTerms={() => setActiveLegalDoc('terms')}
      />

      <LegalModal activeDoc={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
