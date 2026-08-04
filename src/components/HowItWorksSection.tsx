import React, { useState } from 'react';
import { Sparkles, PhoneCall, FileText, HeartHandshake, ShieldCheck, UserCheck, ArrowRight, CheckCircle2, Sliders } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Consultation & Story Listening',
      subtitle: 'Understanding Mum or Dad, Beyond Their Care Needs',
      icon: PhoneCall,
      summary: 'Every person has their own routines, preferences, and life story. We take the time to get to know what matters most, whether it’s how they like their morning tea, their daily routine, mobility needs, health goals, or the little things that help them feel comfortable and at home.',
      summarySecondary: 'We’ll meet with you in person or over the phone to understand your family’s circumstances, discuss available funding, and design care that reflects who they are, not just what they need.',
      customizationNote: '🧠 Where appropriate, a Registered Nurse with experience supporting people living with memory loss or cognitive changes will guide your family’s onboarding, ensuring a gentle, reassuring, and clinically informed transition into care.'
    },
    {
      number: '02',
      title: 'Care That Fits Their Life. Not the Other Way Around',
      subtitle: 'Crafting a schedule tailored to personal rhythms',
      icon: FileText,
      summary: 'Your care manger will work closely with you and your family to create a personalised care plan built around your loved one’s routines, preferences, goals, and changing needs. Whether they enjoy an early start to the day, need support with meals, or would benefit from companionship in the evening, we’ll tailor care to suit their lifestyle.',
      summarySecondary: 'Every care plan is flexible, regularly reviewed, and designed to evolve as needs change, ensuring the right support at the right time.',
      customizationNote: '🌐 Family members can stay connected through secure digital updates, helping loved ones, wherever they are. Stay informed and involved in care.'
    },
    {
      number: '03',
      title: 'Matching the Right People. Not Just the Right Skills',
      subtitle: 'Built for meaningful, consistent relationships',
      icon: UserCheck,
      summary: 'Exceptional care starts with the right relationship. We thoughtfully match your support workers and nurses based on clinical needs, personality, cultural background, language, interests, and personal preferences; helping build trust, familiarity, and genuine connection.',
      summarySecondary: 'Our goal is to provide consistency in your care team, so you can develop meaningful relationships with the people supporting you every day.',
      customizationNote: '🤝 Where appropriate, we’ll match you with carers who have experience supporting people living with dementia, memory loss, or other specialised care needs, ensuring compassionate, knowledgeable, and person-centred support.'
    },
    {
      number: '04',
      title: 'Thriving with Complete Peace of Mind',
      subtitle: 'Ongoing RN oversight & transparent live updates',
      icon: HeartHandshake,
      summary: 'Care begins seamlessly. Quiet technology updates family members in real-time, while our RNs provide proactive health monitoring and zero bureaucracy.',
      customizationNote: '📊 Proactive health trend analytics alert our nurses before minor issues escalate.'
    }
  ];

  return (
    <AnimatedSection id="how-it-works" className="py-20 md:py-32 bg-[#F8F6F2] border-t border-[#E8E4DC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Visual Care Journey & Flowchart
            </span>
          </div>
        </div>

        {/* Journey Timeline / Flowchart Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative mb-12">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            const isActive = activeStep === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`glass-card p-6 sm:p-7 rounded-3xl cursor-pointer transition-all duration-300 flex flex-col justify-between border ${
                  isActive
                    ? 'border-[#C5A059] bg-white shadow-xl scale-[1.02] ring-2 ring-[#C5A059]/20'
                    : 'border-[#E8E4DC] hover:border-[#C5A059]/50 bg-white/70 hover:bg-white'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-[#C5A059] text-white' : 'bg-[#F5F2ED] text-[#C5A059] border border-[#E5E2D9]'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-serif text-[#C5A059] font-semibold">{step.number}</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-normal text-[#1A1A1A] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#8C8275] font-medium leading-relaxed">
                      {step.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                      {step.summary}
                    </p>
                    {(step.number === '01' || step.number === '02' || step.number === '03') && (
                      <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                        {(step as any).summarySecondary}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F0EFEA] space-y-2">
                  <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-[#E8E4DC] text-[11px] text-[#333] font-medium">
                    <span className="text-[#C5A059] font-bold block mb-0.5 uppercase tracking-wider text-[9px]">
                      Tailored for You
                    </span>
                    {step.customizationNote}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Flowchart Interactive Spotlight Box */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-[#E8E4DC] bg-gradient-to-br from-white via-[#FAF8F5] to-white shadow-md max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#F5F2ED] px-3 py-1 rounded-full border border-[#E5E2D9]">
                Step {steps[activeStep].number} Spotlight
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A]">
                {steps[activeStep].title}
              </h3>
              <div className="space-y-4">
                <p className="text-sm sm:text-base text-[#555] font-light leading-relaxed">
                  {steps[activeStep].summary}
                </p>
                {(steps[activeStep].number === '01' || steps[activeStep].number === '02' || steps[activeStep].number === '03') && (
                  <p className="text-sm sm:text-base text-[#555] font-light leading-relaxed">
                    {(steps[activeStep] as any).summarySecondary}
                  </p>
                )}
              </div>
              <div className="pt-2 flex items-center space-x-2 text-xs font-semibold text-[#C5A059]">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>{steps[activeStep].customizationNote}</span>
              </div>
            </div>

            <button
              onClick={() => {
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-md shrink-0 hover:scale-[1.02]"
            >
              Start This Step Today
            </button>
          </div>
        </div>

      </div>
    </AnimatedSection>
  );
};

