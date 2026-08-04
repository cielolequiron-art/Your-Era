import React from 'react';
import { X, CheckCircle2, HelpCircle, ChevronRight, Phone } from 'lucide-react';
import { Service } from '../types';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10 animate-in fade-in duration-200"
      id="service-modal-backdrop"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF9F6] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#E8E4DB] overflow-hidden max-h-[90vh] flex flex-col my-auto"
        id="service-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E4DB] bg-[#FAF9F6] shrink-0">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#F5F2ED] px-3 py-1 rounded-full border border-[#E5E2D9]">
              {service.category}
            </span>
            <span className="text-xs text-[#8C8275]">• Your Era Service Guide</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#666] hover:text-[#1A1A1A] hover:bg-[#F5F2ED] transition-colors"
            id="close-service-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8">
          
          {/* Top Hero Banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <h2 className="font-serif text-3xl md:text-4xl font-normal text-[#1A1A1A]">
                {service.title}
              </h2>
              <p className="text-[#555] text-base leading-relaxed">
                {service.fullDesc}
              </p>
            </div>
            <div className="md:col-span-5 rounded-2xl overflow-hidden aspect-[4/3] border border-[#E8E4DB] shadow-sm">
              <img
                src={service.heroImage}
                alt={service.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Key Benefits Grid */}
          <div className="bg-[#F5F2ED] p-6 rounded-2xl border border-[#E5E2D9] space-y-4">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">
              Key Benefits & Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#1A1A1A] leading-snug">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Who It's For */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">
              Who This Is For
            </h3>
            <ul className="space-y-2">
              {service.whoItsFor.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm text-[#555]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-[#E8E4DB]">
              <h3 className="font-serif text-xl font-normal text-[#1A1A1A] flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-[#C5A059]" />
                <span>Frequently Asked Questions</span>
              </h3>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 bg-white rounded-xl border border-[#E8E4DB]">
                    <h4 className="text-sm font-semibold text-[#1A1A1A] mb-1">{faq.question}</h4>
                    <p className="text-xs text-[#555] leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer CTA */}
        <div className="px-6 py-4 border-t border-[#E8E4DB] bg-[#FAF9F6] flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div className="flex items-center space-x-2 text-xs text-[#555]">
            <Phone className="w-4 h-4 text-[#C5A059]" />
            <span>Need advice? Speak with an RN on <strong>+61 421 906 041</strong></span>
          </div>
          <button
            onClick={() => {
              onClose();
              onBookService(service.title);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
            id="book-service-modal-btn"
          >
            <span>Inquire About {service.title}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#C5A059]" />
          </button>
        </div>

      </div>
    </div>
  );
};
