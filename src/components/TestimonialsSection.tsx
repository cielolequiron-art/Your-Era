import React from 'react';
import { Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { AnimatedSection } from './AnimatedSection';

export const TestimonialsSection: React.FC = () => {
  return (
    <AnimatedSection id="testimonials" className="py-20 md:py-32 bg-[#F8F6F2] border-t border-[#E8E4DC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16" id="testimonials-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Real Stories
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Lives transformed. Independence preserved.
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            Real experiences from older South Australians and their families who found complete peace of mind with Your Era.
          </p>
        </div>

        {/* Stacked Editorial Story Vignettes with Alternating Layouts */}
        <div className="space-y-16 md:space-y-24" id="testimonials-stack">
          {TESTIMONIALS.map((t, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={t.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center"
              >
                {/* Image Column */}
                <div className={`lg:col-span-6 ${isEven ? 'order-1 lg:order-1' : 'order-1 lg:order-2'}`}>
                  <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-xl border border-[#E8E4DC] group">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 text-white text-xs font-semibold tracking-wider uppercase bg-black/50 backdrop-blur-md px-4 py-2 rounded-xl inline-block">
                      {t.suburb} • Verified Story
                    </div>
                  </div>
                </div>

                {/* Narrative Column */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'order-2 lg:order-2' : 'order-2 lg:order-1'}`}>
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                      {t.role}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal">
                      {t.name}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-[#555] leading-relaxed">
                    {t.story}
                  </p>

                  <div className="pt-4 border-t border-[#E8E4DC]">
                    <p className="font-serif italic text-xl sm:text-2xl text-[#C5A059] leading-snug">
                      "{t.quote}"
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </AnimatedSection>
  );
};


