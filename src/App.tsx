import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { EventStyles } from './components/EventStyles';
import { EventPlanner } from './components/EventPlanner';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { PackagesSection } from './components/PackagesSection';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [selectedStyle, setSelectedStyle] = useState<string | undefined>(undefined);

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A]">
        {/* Section 01: Sticky Navigation */}
        <Navbar />

        <main className="flex-1">
          {/* Section 02: Cinematic Centered Hero */}
          <HeroSection />

          {/* Section 03: Infinite Occasion Marquee */}
          <MarqueeSection />

          {/* Section 04: About Eventics */}
          <AboutSection />

          {/* Section 05: Event Services */}
          <ServicesSection />

          {/* Section 06: Signature Event Styles */}
          <EventStyles onSelectStyle={(style) => setSelectedStyle(style)} />

          {/* Section 07: Plan Your Event (5-Step Interactive Planner) */}
          <EventPlanner preselectedStyle={selectedStyle} />

          {/* Section 08: Event Portfolio */}
          <PortfolioGallery />

          {/* Section 09: Before & After Transformation */}
          <BeforeAfterSlider />

          {/* Section 10: Why Choose Eventics */}
          <WhyChooseUs />

          {/* Section 11: How It Works */}
          <HowItWorks />

          {/* Section 12: Event Packages (Hidden until confirmed by owner) */}
          <PackagesSection />

          {/* Section 13: Client Testimonials (Hidden until supplied) */}
          <Testimonials />

          {/* Section 14: FAQ */}
          <FAQSection />

          {/* Section 15: Instagram Showcase (Hidden until configured) */}
          <InstagramSection />

          {/* Section 16: Contact & Location */}
          <ContactSection />
        </main>

        {/* Rich Black Premium Footer */}
        <Footer />

        {/* Floating WhatsApp Conversion Button + 3s Greeting */}
        <FloatingWhatsAppButton />
      </div>
    </LanguageProvider>
  );
}
