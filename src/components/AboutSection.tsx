import React from 'react';
import { Heart, ShieldCheck, Sparkles, Compass } from 'lucide-react';
import { IMAGES } from '../data/images';
import { AnimatedSection } from './AnimatedSection';

export const AboutSection: React.FC = () => {
  return (
    <AnimatedSection id="about" className="py-20 md:py-28 bg-[#F5F2EC]/60 border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Story */}
          <div className="lg:col-span-7 space-y-6" id="about-story-text">
            
            <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full shadow-sm">
              <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                Why Your Era Exists
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
              We built Your Era because families deserved complete peace of mind.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#555] leading-relaxed">
              <p>
                When we looked at traditional home care, we saw busy adult children overwhelmed by administrative complexity, impersonal call centers, and revolving support workers. Most providers treated support as a series of isolated tasks to tick off on a government schedule.
              </p>
              <p>
                We believed growing older at home should never mean surrendering independence or dignity—and supporting your parents should never cause constant anxiety or family burnout.
              </p>
              <p className="font-serif italic text-lg text-[#1A1A1A] border-l-2 border-[#C5A059] pl-4 py-1">
                Your Era was founded by Registered Nurses to give families complete confidence, proactive updates, and absolute reassurance—allowing adult children to be sons and daughters again.
              </p>
            </div>

            {/* Values Pill Badges */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 glass-card glass-card-hover rounded-2xl space-y-1">
                <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-wider">Partner with Families</h4>
                <p className="text-xs text-[#555]">Supporting both participants and adult children with total transparency.</p>
              </div>
              <div className="p-4 glass-card glass-card-hover rounded-2xl space-y-1">
                <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-wider">Empower Independence</h4>
                <p className="text-xs text-[#555]">Encouraging confidence and freedom to remain in your own home.</p>
              </div>
              <div className="p-4 glass-card glass-card-hover rounded-2xl space-y-1">
                <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-wider">Clinical Integrity</h4>
                <p className="text-xs text-[#555]">Hospital-grade nursing governance delivered with genuine warmth.</p>
              </div>
            </div>

          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5 flex items-center justify-center" id="about-visual-frame">
            <div className="w-full max-w-[380px] h-[460px] sm:h-[500px] bg-[#E8E4DB] rounded-[60px] sm:rounded-[100px] overflow-hidden shadow-xl relative border border-white/40">
              <img
                src={IMAGES.familyConnection}
                alt="Older adult sharing laughter with daughter over tea in a modern sunny kitchen"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Quote Stamp */}
              <div className="absolute bottom-6 left-6 right-6 glass-card p-5 rounded-3xl border border-white/60 shadow-xl">
                <p className="font-serif italic text-xs text-[#1A1A1A] leading-relaxed">
                  "It’s not just about adding years to life—it’s about adding life to years."
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] mt-2">
                  — The Your Era Founding Philosophy
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AnimatedSection>
  );
};

