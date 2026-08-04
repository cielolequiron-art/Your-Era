import React, { useState } from 'react';
import { HelpCircle, ArrowRight, CheckCircle2, ChevronRight, Calculator, RefreshCw } from 'lucide-react';
import { SUPPORT_AT_HOME_LEVELS } from '../data/content';
import { AnimatedSection } from './AnimatedSection';

interface SupportAtHomeSectionProps {
  onOpenConsultation: () => void;
}

export const SupportAtHomeSection: React.FC<SupportAtHomeSectionProps> = ({
  onOpenConsultation,
}) => {
  // Interactive Eligibility Calculator State
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [answers, setAnswers] = useState({
    livingStatus: 'home-alone',
    primaryNeed: 'domestic-gardening',
    hasExistingPackage: 'no',
  });
  const [calculatedResult, setCalculatedResult] = useState<string | null>(null);

  const calculateEligibility = () => {
    if (answers.primaryNeed === 'nursing-hospital') {
      setCalculatedResult('Class 8-10 (High Care & Post-Hospital Recovery)');
    } else if (answers.primaryNeed === 'showering-mobility') {
      setCalculatedResult('Class 4-7 (Moderate to Intermediate Personal & Clinical Care)');
    } else {
      setCalculatedResult('Class 1-3 (Low Care & Independence Support)');
    }
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateEligibility();
    }
  };

  const resetCalculator = () => {
    setCurrentStep(1);
    setCalculatedResult(null);
  };

  return (
    <AnimatedSection id="support-at-home" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12" id="funding-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Support at Home Funding & Family Peace of Mind
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Government funding, simplified for families.
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            The Australian Government provides Support at Home funding to help older Australians live independently in the home they love. We cut through the bureaucratic jargon so your family understands every option with total clarity.
          </p>
        </div>

        {/* Adult Children Emotional Reassurance Callout */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl mb-12 border border-[#C5A059]/30 bg-[#F5F2ED]/60 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-serif text-xl sm:text-2xl text-[#1A1A1A]">
                To the sons and daughters reading this:
              </h3>
              <p className="text-sm sm:text-base text-[#444] leading-relaxed italic">
                “You’ve spent months worrying. Maybe years. You don’t need to carry it alone anymore. We’ll help your family navigate every assessment, form, and funding step—so you can go back to being a son or daughter.”
              </p>
            </div>
            <button
              onClick={onOpenConsultation}
              className="shrink-0 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-md transition-all duration-300 cursor-pointer"
            >
              Let’s Talk Together
            </button>
          </div>
        </div>

        {/* Interactive Eligibility Estimator Tool - Glassmorphic Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm mb-16 border border-white/80" id="eligibility-calculator-card">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between pb-6 border-b border-[#E8E4DB] mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                  Interactive Quick Assessment
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mt-1">
                  Check Your Funding Classification
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#8C8275] bg-[#F5F2ED]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#E5E2D9]">
                {calculatedResult ? 'Result Ready' : `Step ${currentStep} of 3`}
              </span>
            </div>

            {!calculatedResult ? (
              <div className="space-y-6">
                {/* Step 1: Primary Need */}
                {currentStep === 1 && (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <label className="block text-sm font-semibold text-[#18181B]">
                      1. What is the primary area you or your loved one needs support with?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'domestic-gardening', title: 'Home & Garden', desc: 'Lawn mowing, cleaning, meal prep, transport' },
                        { id: 'showering-mobility', title: 'Personal & Mobility', desc: 'Showering, dressing, medication assistance' },
                        { id: 'nursing-hospital', title: 'Clinical Nursing', desc: 'Wound care, post-hospital stay, high clinical care' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setAnswers({ ...answers, primaryNeed: opt.id })}
                          className={`p-4 text-left rounded-2xl border text-xs transition-all cursor-pointer ${
                            answers.primaryNeed === opt.id
                              ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                              : 'border-[#E8E4DC] bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="font-bold text-[#18181B] mb-1">{opt.title}</div>
                          <div className="text-[#6B6255]">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Living Situation */}
                {currentStep === 2 && (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <label className="block text-sm font-semibold text-[#18181B]">
                      2. What is your current living arrangement?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'home-alone', title: 'Living Independently', desc: 'Living at home on my own' },
                        { id: 'home-spouse', title: 'Living with Partner/Family', desc: 'Spouse or family member provides informal care' },
                        { id: 'hospital-discharge', title: 'Transitioning from Hospital', desc: 'Currently in hospital preparing for discharge home' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setAnswers({ ...answers, livingStatus: opt.id })}
                          className={`p-4 text-left rounded-2xl border text-xs transition-all cursor-pointer ${
                            answers.livingStatus === opt.id
                              ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                              : 'border-[#E8E4DC] bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="font-bold text-[#18181B] mb-1">{opt.title}</div>
                          <div className="text-[#6B6255]">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Current Package Status */}
                {currentStep === 3 && (
                  <div className="space-y-4 animate-in fade-in duration-200">
                    <label className="block text-sm font-semibold text-[#18181B]">
                      3. Do you currently have an approved Home Care Package or My Aged Care registration?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'no', title: 'New to Aged Care', desc: 'Have not applied yet or unsure where to start' },
                        { id: 'approved-waiting', title: 'Approved & Assigned', desc: 'Holding a package or waiting for funding assignment' },
                        { id: 'switching', title: 'Currently with Another Provider', desc: 'Unhappy with current provider and looking to switch' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setAnswers({ ...answers, hasExistingPackage: opt.id })}
                          className={`p-4 text-left rounded-2xl border text-xs transition-all cursor-pointer ${
                            answers.hasExistingPackage === opt.id
                              ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                              : 'border-[#E8E4DC] bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="font-bold text-[#18181B] mb-1">{opt.title}</div>
                          <div className="text-[#6B6255]">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Next Button */}
                <div className="pt-4 flex items-center justify-between">
                  {currentStep > 1 && (
                    <button
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="text-xs font-semibold text-[#555] hover:text-[#1A1A1A] px-4 py-2 cursor-pointer"
                    >
                      ← Back
                    </button>
                  )}
                  <button
                    onClick={handleNextStep}
                    className="ml-auto inline-flex items-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  >
                    <span>{currentStep === 3 ? 'Calculate Estimated Funding' : 'Next Step'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </button>
                </div>
              </div>
            ) : (
              /* Calculated Result Card */
              <div className="space-y-6 text-center py-4 animate-in zoom-in-95 duration-300">
                <div className="w-12 h-12 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-[0.2em]">
                    Recommended Funding Tier
                  </span>
                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
                    {calculatedResult}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#555] max-w-lg mx-auto">
                    Based on your selections, you may be eligible for comprehensive Support at Home funding covering personal care, domestic assistance, and nursing oversight.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full transition-all cursor-pointer hover:scale-[1.02]"
                  >
                    <span>Start Your New Era</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
                  </button>
                  <button
                    onClick={resetCalculator}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 text-xs font-semibold text-[#555] hover:text-[#1A1A1A] px-5 py-3 border border-[#E8E4DB] rounded-full cursor-pointer bg-white/80"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Recalculate</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Support at Home Package Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16" id="package-tiers-grid">
          {SUPPORT_AT_HOME_LEVELS.map((lvl, idx) => (
            <div key={idx} className="glass-card glass-card-hover rounded-3xl p-6 space-y-4 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#F5F2ED]/80 backdrop-blur-sm px-3 py-1 rounded-full border border-[#E5E2D9] w-fit mb-3">
                  {lvl.level}
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#1A1A1A] mb-1">
                  {lvl.title}
                </h3>
                <div className="text-xs font-bold text-[#1A1A1A] mb-3">
                  {lvl.estFunding}
                </div>
                <p className="text-xs text-[#555] leading-relaxed mb-4">
                  {lvl.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0EFEA] space-y-2">
                <span className="text-[10px] font-bold text-[#8C8275] uppercase tracking-wider">Common Services:</span>
                <ul className="space-y-1.5 text-xs text-[#555]">
                  {lvl.suitableFor.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* How Transitioning Works Timeline */}
        <div className="glass-card rounded-3xl border border-white/80 p-8 md:p-10 shadow-sm" id="transition-timeline">
          <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mb-8 text-center md:text-left">
            How Starting or Switching to Your Era Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            <div className="space-y-3 relative">
              <div className="w-8 h-8 rounded-full bg-[#2D2D2D] text-[#C5A059] font-bold text-sm flex items-center justify-center shadow-sm">
                1
              </div>
              <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Let’s Talk
              </h4>
              <p className="text-xs text-[#555] leading-relaxed">
                Call or request a callback. We listen to your family’s needs, routines, and funding questions with zero pressure.
              </p>
            </div>

            <div className="space-y-3 relative">
              <div className="w-8 h-8 rounded-full bg-[#2D2D2D] text-[#C5A059] font-bold text-sm flex items-center justify-center shadow-sm">
                2
              </div>
              <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Getting to Know You
              </h4>
              <p className="text-xs text-[#555] leading-relaxed">
                A Registered Nurse visits Mum or Dad at home to design a tailored support schedule built around their life.
              </p>
            </div>

            <div className="space-y-3 relative">
              <div className="w-8 h-8 rounded-full bg-[#2D2D2D] text-[#C5A059] font-bold text-sm flex items-center justify-center shadow-sm">
                3
              </div>
              <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Zero-Stress Paperwork
              </h4>
              <p className="text-xs text-[#555] leading-relaxed">
                If switching from another provider, we manage all provider notifications and My Aged Care transfers seamlessly.
              </p>
            </div>

            <div className="space-y-3 relative">
              <div className="w-8 h-8 rounded-full bg-[#2D2D2D] text-[#C5A059] font-bold text-sm flex items-center justify-center shadow-sm">
                4
              </div>
              <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Support Begins & Peace of Mind
              </h4>
              <p className="text-xs text-[#555] leading-relaxed">
                Your support team arrives on time, with transparent updates for family members and ongoing clinical RN oversight.
              </p>
            </div>

          </div>
        </div>

      </div>
    </AnimatedSection>
  );
};

