/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhyYourEraSection } from './components/WhyYourEraSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TeamSection } from './components/TeamSection';
import { ResourcesSection } from './components/ResourcesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AiAdvisorWidget } from './components/AiAdvisorWidget';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [selectedServiceForConsultation, setSelectedServiceForConsultation] = useState<string | undefined>(undefined);

  const scrollToContact = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForConsultation(serviceName);
    }
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] font-sans antialiased selection:bg-[#F4EFEA] selection:text-[#B8860B]">
      
      {/* Navigation Bar */}
      <Navbar
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        onOpenConsultation={() => scrollToContact()}
      />

      <main id="main-content">
        {/* Section 1: Hero */}
        <Hero
          onOpenConsultation={() => scrollToContact()}
          onOpenEligibility={() => scrollToSection('how-it-works')}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        />

        {/* Section 2: Ways We Help / Why Your Era */}
        <WhyYourEraSection />

        {/* Section 3: How It Works */}
        <HowItWorksSection />

        {/* Section 4: About Us & Clinical Leadership */}
        <TeamSection />

        {/* Section 5: Real Stories */}
        <TestimonialsSection />

        {/* Section 6: Funding & Resources */}
        <ResourcesSection />

        {/* Section 7: Let's Talk & Enquiry */}
        <ContactSection
          initialService={selectedServiceForConsultation}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive AI Care Advisor Slide-Over Widget */}
      <AiAdvisorWidget
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onOpenConsultation={() => scrollToContact()}
      />

      {/* Sticky Floating Action Button for AI Assistant */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAiAssistantOpen(true)}
          className="group flex items-center space-x-2 bg-[#18181B] hover:bg-[#27272A] text-white px-4 py-3 rounded-full shadow-2xl border border-[#D4AF37]/30 transition-all duration-300 hover:scale-105 cursor-pointer"
          id="floating-ai-advisor-btn"
        >
          <div className="w-7 h-7 rounded-full bg-[#F4EFEA] text-[#B8860B] flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold pr-1 hidden sm:inline">Ask AI Advisor</span>
        </button>
      </div>

    </div>
  );
}

