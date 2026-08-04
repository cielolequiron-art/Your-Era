import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2D2D2D] text-[#D4D4D8] pt-16 pb-12 border-t border-[#3D3D3D]" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3D3D3D]">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C5A059]/50 shadow-sm bg-[#FAF9F6] p-0.5 flex items-center justify-center shrink-0">
                <img
                  src="https://i.imgur.com/ZZ2p2Nw.jpeg"
                  alt="Your Era Logo"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-serif text-2xl font-normal tracking-wide text-white">
                Your Era
              </span>
            </div>

            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-sm">
              Your Era is a registered Australian Support at Home provider. Clinically led by Registered Nurses, we help people stay in their own homes longer while continuing to live the life they choose.
            </p>

            <div className="flex items-center space-x-2 text-xs text-[#C5A059] font-semibold bg-[#3D3D3D] px-3.5 py-1.5 rounded-full w-fit border border-[#4A4A4A]">
              <ShieldCheck className="w-4 h-4" />
              <span>Registered Support at Home Provider</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059] font-serif">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              <li>
                <button onClick={() => scrollTo('hero')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('support-at-home')} className="hover:text-white transition-colors cursor-pointer">
                  Support at Home Funding
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Your Era
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('resources')} className="hover:text-white transition-colors cursor-pointer">
                  Resources & Handbooks
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059] font-serif">
              Care Services
            </h4>
            <ul className="space-y-2 text-xs text-[#A1A1AA]">
              <li>Personal Care & Mobility</li>
              <li>Clinical Nursing Care</li>
              <li>Domestic & Household Support</li>
              <li>Transport & Outings</li>
              <li>Gardening & Maintenance</li>
              <li>Care Management</li>
            </ul>
          </div>

          {/* Col 4: Contact & Phone */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059] font-serif">
              Get in Touch
            </h4>
            <div className="space-y-2 text-xs text-[#A1A1AA]">
              <a href="tel:+61421906041" className="flex items-center space-x-2 text-white hover:text-[#C5A059] font-bold text-sm transition-colors">
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>+61 421 906 041</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span>Adelaide & South Australia</span>
              </div>
            </div>
          </div>

        </div>

        {/* SEO Keywords bar */}
        <div className="py-6 border-b border-[#3D3D3D] text-[11px] text-[#888] flex flex-wrap gap-x-4 gap-y-2">
          <span>Support at Home Adelaide</span>
          <span>•</span>
          <span>Aged Care Adelaide</span>
          <span>•</span>
          <span>Home Care Packages South Australia</span>
          <span>•</span>
          <span>Community Nursing Adelaide</span>
          <span>•</span>
          <span>Post-Hospital Discharge Care</span>
        </div>

        {/* Bottom Legal & Medical Disclaimer */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#888] gap-4">
          <p>© {new Date().getFullYear()} Your Era Care Pty Ltd. All rights reserved.</p>
          <p className="text-center md:text-right">
            <strong>Emergency Disclaimer:</strong> If you or a loved one are experiencing a medical emergency, please dial 000 immediately.
          </p>
        </div>

      </div>
    </footer>
  );
};
