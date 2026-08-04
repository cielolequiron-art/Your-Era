import React, { useState } from 'react';
import { Smartphone, Shield, Calendar, Bell, MessageSquare, Heart, CheckCircle2, Sparkles, ChevronRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { AnimatedSection } from './AnimatedSection';

export const ClientPortalTeaser: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'clinical' | 'family'>('schedule');

  return (
    <AnimatedSection id="technology" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16" id="portal-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Smartphone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Technology & Family Peace of Mind
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Your Era Connect
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            Technology should quiet the anxiety around care, not replace human warmth. Your Era Connect gives participants and family members real-time visibility over visits, clinical updates, and budget transparency.
          </p>
        </div>

        {/* Interactive App Teaser Frame - Glassmorphic Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm border border-white/80" id="portal-frame">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Interactive Tabs */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-serif text-2xl font-normal text-[#1A1A1A]">
                Designed for both older Australians and adult children
              </h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => setActiveTab('schedule')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    activeTab === 'schedule'
                      ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                      : 'border-[#E8E4DB] bg-white/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-[#C5A059]" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">Visit Schedules & Carer Profiles</h4>
                      <p className="text-xs text-[#555]">Know exactly who is visiting and when, with bio and photo.</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('clinical')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    activeTab === 'clinical'
                      ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                      : 'border-[#E8E4DB] bg-white/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-[#C5A059]" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">Clinical Notes & Reminders</h4>
                      <p className="text-xs text-[#555]">Real-time RN visit summary notes and medication tracking.</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveTab('family')}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    activeTab === 'family'
                      ? 'border-[#2D2D2D] bg-[#F5F2ED] ring-1 ring-[#2D2D2D]'
                      : 'border-[#E8E4DB] bg-white/60 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="w-5 h-5 text-[#C5A059]" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1A1A]">Direct Messaging & Budget View</h4>
                      <p className="text-xs text-[#555]">Message your RN Care Manager & review itemized statements.</p>
                    </div>
                  </div>
                </button>
              </div>

              <div className="pt-2 text-xs text-[#8C8275] italic">
                * Available on iOS, Android, and web browser for participants and authorized family representatives.
              </div>
            </div>

            {/* Right UI Phone / Screen Preview */}
            <div className="lg:col-span-7 bg-[#F5F2EC]/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-[#E0D9CC]">
              
              {activeTab === 'schedule' && (
                <div className="glass-card rounded-2xl p-5 border border-white/80 space-y-4 shadow-sm animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
                    <span className="text-xs font-bold text-[#18181B]">Today's Scheduled Visit</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full">
                      Confirmed • 10:00 AM
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-[#F4EFEA] border border-[#E0D9CC] flex items-center justify-center font-serif text-lg font-bold text-[#18181B]">
                      SC
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-[#18181B]">Shannon Crawford RN</h5>
                      <p className="text-xs text-[#6B6255]">Registered Nurse & Care Director</p>
                    </div>
                  </div>

                  <div className="bg-[#FAF9F6]/80 p-3 rounded-xl text-xs space-y-1.5 text-[#524B42]">
                    <div className="font-semibold text-[#18181B]">Planned Activities:</div>
                    <ul className="space-y-1 pl-4 list-disc">
                      <li>Morning clinical wellness assessment & blood pressure review</li>
                      <li>Wound dressing change and mobility exercises</li>
                      <li>Escort transport to North Adelaide pharmacy</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'clinical' && (
                <div className="glass-card rounded-2xl p-5 border border-white/80 space-y-4 shadow-sm animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
                    <span className="text-xs font-bold text-[#18181B]">RN Clinical Visit Summary</span>
                    <span className="text-[10px] text-[#8C8275]">Yesterday, 3:30 PM</span>
                  </div>

                  <div className="space-y-2 text-xs text-[#524B42]">
                    <p>
                      <strong>Vitals:</strong> Blood pressure 122/78 mmHg, Heart Rate 72 bpm. All stable.
                    </p>
                    <p>
                      <strong>Summary:</strong> Margaret completed her 30-minute afternoon walk comfortably around the garden. Knee flexibility improving post-physio.
                    </p>
                  </div>

                  <div className="p-3 bg-[#F4EFEA]/80 rounded-xl text-xs text-[#C5A059] font-semibold flex items-center space-x-2 border border-[#E5E2D9]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Medication prompts updated & verified for evening</span>
                  </div>
                </div>
              )}

              {activeTab === 'family' && (
                <div className="glass-card rounded-2xl p-5 border border-white/80 space-y-4 shadow-sm animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-[#E8E4DC] pb-3">
                    <span className="text-xs font-bold text-[#18181B]">Support at Home Budget Balance</span>
                    <span className="text-[10px] bg-[#F4EFEA] text-[#C5A059] font-semibold px-2 py-0.5 rounded-full border border-[#E5E2D9]">
                      Zero Surcharges
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#FAF9F6]/80 rounded-xl text-center">
                      <span className="text-[10px] text-[#8C8275] uppercase">Monthly Allocation</span>
                      <div className="text-base font-bold text-[#18181B]">$2,333.00</div>
                    </div>
                    <div className="p-3 bg-[#FAF9F6]/80 rounded-xl text-center">
                      <span className="text-[10px] text-[#8C8275] uppercase">Available Balance</span>
                      <div className="text-base font-bold text-emerald-700">$1,840.50</div>
                    </div>
                  </div>

                  <div className="text-xs text-[#6B6255] text-center pt-2">
                    Message your Care Manager directly anytime with 1-click inside the portal.
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </AnimatedSection>
  );
};

