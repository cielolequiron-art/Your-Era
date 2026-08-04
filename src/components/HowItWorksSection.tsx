import React, { useState } from 'react';
import { Sparkles, PhoneCall, FileText, HeartHandshake, ShieldCheck, UserCheck, ArrowRight, CheckCircle2, Sliders } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [careType, setCareType] = useState<'home' | 'hospital' | 'dementia'>('home');
  const [familyLocation, setFamilyLocation] = useState<'local' | 'interstate'>('local');

  const steps = [
    {
      number: '01',
      title: 'Consultation & Story Listening',
      subtitle: 'Understanding Mum or Dad’s unique routine & preferences',
      icon: PhoneCall,
      summary: 'We sit down with you (in person or over the phone) to hear your family’s story, understand daily habits, favourite teas, mobility needs, and funding status.',
      customizationNote: careType === 'hospital' 
        ? '⚡ Fast-tracked 24-48h hospital discharge coordination initiated instantly.' 
        : careType === 'dementia'
        ? '🧠 Specialized memory-support RN lead assigned for gentle, reassuring onboarding.'
        : '🏡 Standard Support at Home assessment mapped to exact government subsidy levels.'
    },
    {
      number: '02',
      title: 'Bespoke Care Plan Design',
      subtitle: 'Crafting a schedule tailored to personal rhythms',
      icon: FileText,
      summary: 'Our Registered Nurse designs a customized care schedule. No rigid cookie-cutter rosters—whether Mum wants support at 7am for breakfast or evening companionship.',
      customizationNote: familyLocation === 'interstate'
        ? '🌐 Includes automated live family app sync for interstate adult children.'
        : '☕ Designed around local Adelaide community outings and preferred routines.'
    },
    {
      number: '03',
      title: 'Personalized Support Team Matching',
      subtitle: 'Matching personalities, languages, and shared interests',
      icon: UserCheck,
      summary: 'We handpick your support workers and nurses based not just on clinical qualifications, but on shared passions, hobbies, and mutual respect.',
      customizationNote: careType === 'dementia'
        ? '🤝 Dedicated companion matched with specialized dementia-certified training.'
        : '✨ Consistent caregiver matching so familiar faces greet your family every visit.'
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
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            How Your Care Journey Works
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            See how our process adapts uniquely to your family’s specific needs, situation, and location from day one.
          </p>
        </div>

        {/* Interactive Customizer Bar */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 mb-12 border border-[#E8E4DC] shadow-sm max-w-4xl mx-auto bg-white/80 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#F0EFEA]">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
              <Sliders className="w-4 h-4 text-[#C5A059]" />
              <span>Customize Your Family's Journey:</span>
            </div>
            <span className="text-xs text-[#8C8275]">Updates flowchart highlights in real time</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#555] block">Care Focus & Situation</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setCareType('home')}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    careType === 'home'
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#666] border-[#E5E2D9] hover:bg-[#F0ECE1]'
                  }`}
                >
                  Support at Home
                </button>
                <button
                  onClick={() => setCareType('hospital')}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    careType === 'hospital'
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#666] border-[#E5E2D9] hover:bg-[#F0ECE1]'
                  }`}
                >
                  Post-Hospital
                </button>
                <button
                  onClick={() => setCareType('dementia')}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    careType === 'dementia'
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#666] border-[#E5E2D9] hover:bg-[#F0ECE1]'
                  }`}
                >
                  Memory Care
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#555] block">Family Proximity</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setFamilyLocation('local')}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    familyLocation === 'local'
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#666] border-[#E5E2D9] hover:bg-[#F0ECE1]'
                  }`}
                >
                  Local in Adelaide
                </button>
                <button
                  onClick={() => setFamilyLocation('interstate')}
                  className={`py-2 px-3 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                    familyLocation === 'interstate'
                      ? 'bg-[#2D2D2D] text-white border-[#2D2D2D] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#666] border-[#E5E2D9] hover:bg-[#F0ECE1]'
                  }`}
                >
                  Interstate Children
                </button>
              </div>
            </div>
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

                  <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                    {step.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F0EFEA] space-y-2">
                  <div className="bg-[#FAF9F6] p-3 rounded-2xl border border-[#E8E4DC] text-[11px] text-[#333] font-medium">
                    <span className="text-[#C5A059] font-bold block mb-0.5 uppercase tracking-wider text-[9px]">
                      Customized For You:
                    </span>
                    {step.customizationNote}
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-[#2D2D2D] pt-1">
                    <span>{isActive ? 'Viewing Details' : 'Click to explore'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'translate-x-1 text-[#C5A059]' : 'text-[#8C8275]'}`} />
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
              <p className="text-sm sm:text-base text-[#555] font-light leading-relaxed">
                {steps[activeStep].summary}
              </p>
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

