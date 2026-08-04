import React, { useState } from 'react';
import {
  UserCheck,
  Stethoscope,
  Home,
  Car,
  Trees,
  HeartHandshake,
  ShieldCheck,
  Compass,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { SERVICES } from '../data/content';
import { Service } from '../types';
import { ServiceDetailModal } from './ServiceDetailModal';
import { AnimatedSection } from './AnimatedSection';

interface ServicesSectionProps {
  onOpenConsultationWithService: (serviceName: string) => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'UserCheck':
      return <UserCheck className="w-5 h-5" />;
    case 'Stethoscope':
      return <Stethoscope className="w-5 h-5" />;
    case 'Home':
      return <Home className="w-5 h-5" />;
    case 'Car':
      return <Car className="w-5 h-5" />;
    case 'Trees':
      return <Trees className="w-5 h-5" />;
    case 'HeartHandshake':
      return <HeartHandshake className="w-5 h-5" />;
    case 'ShieldHeart':
      return <ShieldCheck className="w-5 h-5" />;
    case 'Compass':
      return <Compass className="w-5 h-5" />;
    default:
      return <HeartHandshake className="w-5 h-5" />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenConsultationWithService,
}) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <AnimatedSection id="services" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16" id="services-header">
          <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Ways We Help
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight mb-4">
            Support designed around peace of mind, independence, and life.
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed">
            Every service we provide is outcome-led—tailored to help your loved one stay safe, dignified, and comfortable at home while giving family members complete reassurance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between cursor-pointer relative overflow-hidden"
            >
              {/* Top Row: Icon + Category */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] group-hover:bg-[#2D2D2D] text-[#C5A059] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C8275] bg-[#F5F2ED]/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-[#E5E2D9]">
                    {service.category}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-normal text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors mb-2">
                  {service.title}
                </h3>

                <p className="text-xs text-[#555] leading-relaxed mb-6 line-clamp-3">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Action */}
              <div className="pt-4 border-t border-[#F0EFEA] flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors">
                <span>View Details</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform text-[#C5A059]" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Glassmorphic Banner */}
        <div className="mt-12 p-6 md:p-8 rounded-3xl glass-card border border-white/80 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl font-semibold text-[#1A1A1A]">
              Need a tailored combination of support for Mum or Dad?
            </h4>
            <p className="text-xs sm:text-sm text-[#555]">
              Our Registered Nurses build personalized support schedules combining clinical oversight, domestic assistance, and daily companionship.
            </p>
          </div>
          <button
            onClick={() => onOpenConsultationWithService("Tailored Family Care Plan")}
            className="shrink-0 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-md transition-all duration-300 cursor-pointer hover:scale-[1.02]"
            id="tailored-package-btn"
          >
            Discover How We Help
          </button>
        </div>

      </div>

      {/* Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(title) => onOpenConsultationWithService(title)}
      />
    </AnimatedSection>
  );
};

