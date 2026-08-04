import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { FAQS } from '../data/content';
import { AnimatedSection } from './AnimatedSection';

interface FaqSectionProps {
  onOpenAiAssistant: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenAiAssistant }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <AnimatedSection id="faq" className="py-20 md:py-28 bg-[#F5F2EC]/60 border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="faq-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <HelpCircle className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Common Questions
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Everything you need to know.
          </h2>
          <p className="text-sm sm:text-base text-[#555]">
            Transparent answers about Support at Home funding, switching providers, and clinical care.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4" id="faq-accordion">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between font-serif text-lg font-normal text-[#1A1A1A] hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#8C8275] shrink-0 transition-transform duration-200 ${
                    openIndex === idx ? 'transform rotate-180 text-[#C5A059]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-[#555] leading-relaxed border-t border-[#F5F2ED]/60 pt-4 animate-in fade-in duration-150">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Assistant Banner Callout */}
        <div className="mt-12 p-6 sm:p-8 glass-card rounded-3xl text-center space-y-3 shadow-sm border border-white/80">
          <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center mx-auto">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-[#1A1A1A]">
            Have a specific question not answered here?
          </h3>
          <p className="text-xs text-[#555] max-w-md mx-auto">
            Our AI Care & Funding Advisor can answer tailored questions about your specific suburb, package level, or medical needs instantly.
          </p>
          <button
            onClick={onOpenAiAssistant}
            className="inline-flex items-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold px-6 py-3 rounded-full transition-all duration-300 cursor-pointer shadow-sm hover:scale-[1.02]"
            id="faq-ask-ai-btn"
          >
            <span>Ask Your Era Advisor</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>
        </div>

      </div>
    </AnimatedSection>
  );
};

