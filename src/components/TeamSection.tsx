import React from 'react';
import { Stethoscope, Award, Shield, Sparkles, Heart } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/content';
import { AnimatedSection } from './AnimatedSection';

export const TeamSection: React.FC = () => {
  return (
    <AnimatedSection id="about" className="py-20 md:py-32 bg-[#FAF9F6] border-t border-[#E8E4DC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full shadow-sm">
            <Stethoscope className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Your Dedicated RN Care Team
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight">
            Experienced nurses working for your family.
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-light">
            Founded by Registered Nurses who believe you deserve clinical excellence, absolute transparency, and compassionate support tailored entirely around Mum or Dad.
          </p>
        </div>

        {/* Founder Story Feature with requested Reference Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white/80 rounded-3xl p-8 sm:p-12 border border-[#E8E4DC] shadow-sm">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              Our Mission & Founders
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] leading-snug font-normal">
              "When you trust us with Mum or Dad, you aren’t getting a corporate provider. You are gaining a dedicated nursing team."
            </h3>
            <p className="text-sm sm:text-base text-[#555] leading-relaxed font-light">
              Quan and Shannon Crawford’s story began in clinical nursing across major hospitals and emergency response units. They witnessed firsthand how older Australians deserved more than rushed visits and clipboard checklists.
            </p>
            <p className="text-sm sm:text-base text-[#555] leading-relaxed font-light">
              By combining compassionate, highly-skilled nursing with smart technology that cuts paperwork, our nurses spend more time where it matters most: with your family.
            </p>
            <div className="pt-4 border-t border-[#EFECE6] flex items-center space-x-4">
              <div className="space-y-0.5">
                <h4 className="font-serif text-lg text-[#1A1A1A] font-medium">Quan & Shannon Crawford RN</h4>
                <p className="text-xs text-[#8C8275]">Founders & Clinical Directors • Adelaide, South Australia</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-[#E8E4DC]">
              <img
                src="https://www.nursingcareersaustralia.com/wp-content/uploads/2023/08/iStock-1457085689.jpg"
                alt="Clinical Leadership & Stethoscope"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-semibold tracking-wider uppercase bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl inline-block w-fit">
                Registered Nurse Clinical Governance
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Team Vignettes using the requested additional images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1 */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between border border-[#E8E4DC]">
            <div className="space-y-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-[#E5E2D9] shadow-sm">
                <img
                  src="https://i.imgur.com/lEH6wEX.jpeg"
                  alt="Quan - Founder"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                  Founder & Managing Director
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1A1A1A]">
                  Quan
                </h3>
                <p className="text-xs text-[#555] font-light leading-relaxed">
                  Emergency Nurse & Mental Health Specialist dedicated to ensuring every family receives transparent support, fast communication, and unwavering advocacy.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F0EFEA] text-xs font-serif italic text-[#C5A059]">
              "Treating every family member like our own parents."
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card glass-card-hover rounded-3xl p-8 flex flex-col justify-between border border-[#E8E4DC]">
            <div className="space-y-6">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border border-[#E5E2D9] shadow-sm">
                <img
                  src="https://i.imgur.com/9d3O2ms.jpeg"
                  alt="Shannon Crawford RN - Clinical Director"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                  Clinical Director & RN
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1A1A1A]">
                  Shannon Crawford RN
                </h3>
                <p className="text-xs text-[#555] font-light leading-relaxed">
                  Specializing in clinical governance, wound care management, and post-hospital recovery pathways across South Australia.
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F0EFEA] text-xs font-serif italic text-[#C5A059]">
              "Clinical excellence delivered with genuine human warmth."
            </div>
          </div>

        </div>

      </div>
    </AnimatedSection>
  );
};


