import React from 'react';
import { ShieldCheck, Heart, Zap, MapPin, Smartphone, Users, Check, Sparkles } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const WhyYourEraSection: React.FC = () => {
  return (
    <AnimatedSection id="services" className="py-20 md:py-28 bg-[#F5F2EC]/60 border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="why-us-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Your Support, Your Way
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            You deserve complete peace of mind. <br />
            <span className="italic font-serif text-[#C5A059]">And Mum or Dad deserves to thrive at home.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            Discover how tailored nursing and compassionate support keep your family connected, confident, and secure in the place you love most.
          </p>
        </div>

        {/* Side-by-Side Comparison Glassmorphic Box */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm mb-16 border border-white/80" id="comparison-card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E8E4DC]">
            
            {/* Traditional Aged Care */}
            <div className="pr-0 md:pr-8 space-y-4">
              <div className="inline-block bg-[#FAF9F6]/80 text-[#6B6255] text-xs font-semibold px-3 py-1 rounded-full border border-[#E8E4DC]">
                Traditional Home Care
              </div>
              <h3 className="font-serif text-xl font-normal text-[#6B6255]">
                Bureaucratic & Task-Focused
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#6B6255]">
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>Send whoever is available (revolving carers every week)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>Complex administrative surcharges & hidden package fees</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>Rushed visits, case mangers not laying eyes on clients, regularly cancelled appointments</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-500 font-bold shrink-0">✕</span>
                  <span>Constant anxiety and lack of updates for busy adult children</span>
                </li>
              </ul>
            </div>

            {/* Your Era Approach */}
            <div className="pt-8 md:pt-0 pl-0 md:pl-8 space-y-4">
              <div className="inline-block bg-[#F5F2ED] text-[#C5A059] text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-[#E5E2D9]">
                The Your Era Standard
              </div>
              <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">
                Relationships, Dignity & Peace of Mind
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-[#1A1A1A] font-medium">
                <li className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>Carefully matched personalities and dedicated, consistent carers</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>100% transparent budgeting</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>Unrushed, genuine support that builds real human relationships</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>24/7 on call support, technology to make updates and changes at your finger tip</span>
                </li>
              </ul>
            </div>

          </div>
        </div>



        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="why-us-pillars">
          
          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Approved. Trusted. Clinically Led.
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              As an approved Support at Home provider, we deliver clinically informed, person-centred care that meets Australia’s highest standards for quality, safety, and service excellence
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Led by Registered Nurses Built Around Better Care.
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              With extensive experience across hospitals, emergency departments, and mental health services, our clinical leaders ensure every aspect of your care is safe, evidence-based, and person-centred.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Responsive Care, Without the Wait
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              When circumstances change, our experienced team can coordinate clinically informed care within 24–48 hours, supporting hospital discharges and urgent care requirements
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Proudly South Australian
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              Based in Adelaide, we’re deeply connected to our local communities, healthcare networks, and the people we proudly support across South Australia.
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Technology That Enhances Care.
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              Smart technology and AI help keep families informed, simplify funding questions, and improve communication. While every decision and every interaction remains human
            </p>
          </div>

          <div className="glass-card glass-card-hover p-6 rounded-3xl space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#1A1A1A]">
              Family Peace of Mind
            </h4>
            <p className="text-xs text-[#555] leading-relaxed">
              Transparent, proactive communication keeping adult children informed whether they live locally or interstate.
            </p>
          </div>

        </div>

      </div>
    </AnimatedSection>
  );
};

