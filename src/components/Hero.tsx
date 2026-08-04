import React, { useRef } from 'react';
import { ChevronRight, ShieldCheck, Sparkles, HeartHandshake, Award, Clock } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/images';

interface HeroProps {
  onOpenConsultation: () => void;
  onOpenEligibility: () => void;
  onOpenAiAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onOpenEligibility,
  onOpenAiAssistant,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);

  return (
    <section ref={containerRef} id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column with Motion Parallax */}
          <motion.div style={{ y: textY }} className="lg:col-span-7 flex flex-col justify-center pr-0 lg:pr-6" id="hero-text-content">
            
            {/* Pill Badge / Eyebrow */}
            <div className="inline-flex items-center space-x-2 glass-pill px-4 py-1.5 rounded-full mb-6 w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                Registered Support at Home Partner • Clinically Led
              </span>
            </div>

            {/* Editorial Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#1A1A1A] tracking-tight leading-[1.05] mb-6">
              A New Era of<br />
              <span className="italic font-serif font-light text-[#C5A059]">Growing Older.</span>
            </h1>

            {/* Subhead */}
            <p className="text-lg sm:text-xl text-[#555] font-normal leading-relaxed max-w-2xl mb-4">
              Helping older Australians remain independent, confident, and connected in the place they love most.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#1A1A1A] mb-8">
              <span className="text-[#C5A059]">More than care.</span>
              <span className="text-[#8C8275]">•</span>
              <span>A relationship.</span>
              <span className="text-[#8C8275]">•</span>
              <span>A team.</span>
              <span className="text-[#8C8275]">•</span>
              <span>A better life.</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8" id="hero-cta-group">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-sm font-medium px-8 py-4 rounded-full shadow-xl shadow-black/5 hover:shadow-black/10 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                id="hero-book-btn"
              >
                <span>Start Your New Era</span>
                <ChevronRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center text-sm font-semibold text-[#2D2D2D] border border-[#2D2D2D]/20 hover:border-[#2D2D2D] px-6 py-3.5 rounded-full hover:bg-white transition-all cursor-pointer text-center"
                id="hero-funding-btn"
              >
                Book a Complimentary Home Visit
              </button>

              <button
                onClick={onOpenEligibility}
                className="inline-flex items-center justify-center text-sm font-semibold text-[#6B6255] hover:text-[#1A1A1A] px-4 py-3.5 transition-all cursor-pointer text-center"
                id="hero-speak-nurse-btn"
              >
                Speak With A Nurse
              </button>
            </div>

            {/* AI Advisor Embedded Search Input */}
            <div className="pt-6 border-t border-[#E8E4DC] space-y-3">
              <div className="relative max-w-xl">
                <div
                  onClick={onOpenAiAssistant}
                  className="w-full bg-white border border-[#E0D9CC] hover:border-[#C5A059] rounded-full px-5 py-3.5 text-xs sm:text-sm text-[#8C8275] flex items-center justify-between cursor-pointer shadow-sm hover:shadow-md transition-all group"
                  id="hero-ai-search-bar"
                >
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-4 h-4 text-[#C5A059] group-hover:scale-110 transition-transform" />
                    <span>Ask us anything...</span>
                  </div>
                  <span className="text-xs font-semibold text-[#C5A059] group-hover:translate-x-0.5 transition-transform">
                    Search Assistant →
                  </span>
                </div>
              </div>

              {/* Sample Prompts */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6255]">
                <span className="font-semibold text-[#1A1A1A] shrink-0">Popular questions:</span>
                <button
                  onClick={onOpenAiAssistant}
                  className="bg-[#F5F2ED] hover:bg-[#E8E4DB] text-[#444] px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  "Can Mum stay at home?"
                </button>
                <button
                  onClick={onOpenAiAssistant}
                  className="bg-[#F5F2ED] hover:bg-[#E8E4DB] text-[#444] px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  "How does Support at Home work?"
                </button>
                <button
                  onClick={onOpenAiAssistant}
                  className="bg-[#F5F2ED] hover:bg-[#E8E4DB] text-[#444] px-3 py-1 rounded-full transition-colors cursor-pointer"
                >
                  "Can I change providers?"
                </button>
              </div>
            </div>

          </motion.div>

          {/* Right Visual Image Frame with Parallax Scroll */}
          <div className="lg:col-span-5 relative flex items-center justify-center" id="hero-image-container">
            <div className="w-full max-w-[420px] h-[480px] sm:h-[540px] bg-[#E8E4DB] rounded-[80px] sm:rounded-[120px] overflow-hidden shadow-2xl relative border border-white/60">
              <motion.img
                style={{ y: imageY, scale: 1.08 }}
                src={IMAGES.heroMorning}
                alt="Australian couple enjoying morning coffee together on a sunlit patio"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
                id="hero-main-image"
              />
              
              {/* Overlay Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Floating Glassmorphic Trust Card with Counter Parallax */}
            <motion.div
              style={{ y: floatingCardY }}
              className="absolute bottom-6 sm:bottom-12 -left-2 sm:-left-8 glass-card p-5 sm:p-6 rounded-3xl shadow-xl border border-white/80 w-60 sm:w-64 z-10 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 mb-2 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[#C5A059]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Clinical Leadership</span>
              </div>
              <p className="text-[11px] text-[#555] leading-relaxed font-medium">
                Led by Registered Nurses with decades of emergency and community care expertise.
              </p>
            </motion.div>
          </div>

        </div>

        {/* Bottom Trust Highlights Grid */}
        <div className="mt-16 pt-10 border-t border-[#E8E4DC] grid grid-cols-2 md:grid-cols-4 gap-6" id="hero-trust-bar">
          <div className="flex items-start space-x-3 p-3 rounded-2xl transition-colors hover:bg-white/50">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-[#18181B]">Registered Partner</h5>
              <p className="text-xs text-[#6B6255]">Approved Support at Home & Home Care Package partner</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-2xl transition-colors hover:bg-white/50">
            <HeartHandshake className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-[#18181B]">Family Peace of Mind</h5>
              <p className="text-xs text-[#6B6255]">Empowering independence, family reassurance, and dignity</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-2xl transition-colors hover:bg-white/50">
            <Clock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-[#18181B]">Rapid Response</h5>
              <p className="text-xs text-[#6B6255]">24–48 hour fast intake for urgent family needs or discharge</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 rounded-2xl transition-colors hover:bg-white/50">
            <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-[#18181B]">Zero Hidden Fees</h5>
              <p className="text-xs text-[#6B6255]">No administrative surcharges, no exit fees, complete transparency</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

